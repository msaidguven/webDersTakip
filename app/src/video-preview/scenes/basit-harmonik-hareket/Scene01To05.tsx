'use client';

import React from 'react';
import { CinematicCameraLayer } from '../../kit';
import { clamp01, cueProgress, hasReachedCue } from '../../timeline';
import {
  AmplitudeIndicator,
  CueReveal,
  DisplacementIndicator,
  EquilibriumMarker,
  FormulaCard,
  FrequencyCounter,
  OscillationAxis,
  OscillationTimer,
  PeriodCounter,
  r2,
  RestoringForceVector,
  SHM_COLORS,
  SHMStage,
  SpringOscillator,
  VelocityVector,
  type SHMSceneProps,
} from './shared';

/** SAHNE 01 — Bir Cisim Neden Sürekli Geri Dönüyor? (Merak kancası + laboratuvar girişi) */
export function Scene01NedenGeriDonuyor(props: SHMSceneProps) {
  const { progress, sceneTime, thumbnail } = props;
  const pullAndRelease = clamp01(sceneTime / 2.2);
  const amp = 175;
  const eqX = 640;
  // First 2.2 s: smooth pull to the right; afterwards continuous SHM oscillation
  const massX =
    sceneTime < 2.2
      ? eqX + amp * pullAndRelease
      : eqX + amp * Number(Math.cos((sceneTime - 2.2) * 2.4).toFixed(3));
  const speed = sceneTime < 2.2 ? 0 : -Number(Math.sin((sceneTime - 2.2) * 2.4).toFixed(3));

  const showQuestion = hasReachedCue(props, 'geri döndüren', 0.42);
  const showTitle = hasReachedCue(props, 'basit harmonik hareket', 0.78);
  const camP = clamp01(progress * 0.9);

  return (
    <SHMStage
      ariaLabel="Fizik laboratuvarında yatay yay düzeneği ve salınan kütle"
      eyebrow="12. Sınıf · Fizik · Keşif Laboratuvarı"
      title={thumbnail ? undefined : 'Laboratuvardan Bir Soru'}
      tag="Sahne 01"
      thumbnail={thumbnail}
    >
      <CinematicCameraLayer progress={camP} preset="zoom-in" zoomFrom={1.0} zoomTo={1.05}>
        <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between">
          {/* Modern bright lab bench SVG */}
          <div className="relative flex-1 min-h-0 rounded-3xl bg-white/85 border border-slate-200 shadow-sm overflow-hidden">
            <svg viewBox="0 0 1168 380" className="w-full h-full">
              {/* Subtle lab background measurement lines */}
              <rect x="0" y="0" width="1168" height="380" fill="#F8FAFC" />
              {[200, 320, 440, 560, 680, 800, 920].map((lx) => (
                <line key={lx} x1={lx} y1={40} x2={lx} y2={280} stroke="#E2E8F0" strokeWidth={1.5} strokeDasharray="5 5" />
              ))}
              {/* Lab bench surface */}
              <rect x="70" y="254" width="1028" height="22" rx="6" fill="#CBD5E1" />
              <rect x="70" y="276" width="1028" height="10" rx="3" fill="#94A3B8" />
              {/* Subtle lab track */}
              <rect x="260" y="246" width="760" height="8" rx="4" fill="#64748B" />
              <EquilibriumMarker x={eqX} topY={76} bottomY={260} label="O" labelY={294} />
              <OscillationAxis centerX={eqX} y={326} amplitudePx={amp} leftLabel="K" rightLabel="L" showCenterLabel={false} />

              <SpringOscillator
                anchorX={260}
                anchorY={210}
                massX={massX}
                massY={210}
                massWidth={76}
                massHeight={68}
                massLabel="m"
                coils={12}
                coilAmp={18}
                wallSize={140}
              />

              {/* Subtle dynamic velocity arrow once released */}
              {sceneTime >= 2.2 && Math.abs(speed) > 0.12 && (
                <VelocityVector
                  x1={massX}
                  y1={146}
                  x2={massX + speed * 92}
                  y2={146}
                  label="v"
                  labelDy={-24}
                  strokeWidth={4.5}
                />
              )}
              {sceneTime >= 2.2 && Math.abs(massX - eqX) > 25 && (
                <RestoringForceVector
                  x1={massX}
                  y1={116}
                  x2={massX - (massX - eqX) * 0.45}
                  y2={116}
                  label="F"
                  labelDy={-22}
                  strokeWidth={4}
                />
              )}

              {/* Label for pull action at opening */}
              {sceneTime < 2.2 && (
                <g transform="translate(860, 128)">
                  <rect x="-118" y="-22" width="236" height="44" rx="22" fill={SHM_COLORS.massSoft} stroke={SHM_COLORS.mass} strokeWidth={2.5} />
                  <text y="6" textAnchor="middle" fill={SHM_COLORS.mass} fontSize="19" fontWeight="900">
                    Çek → ve serbest bırak
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Bottom band: curiosity question & short title reveal */}
          <div className="h-[86px] mt-4 flex items-center justify-between gap-4 shrink-0">
            <CueReveal
              visible={showQuestion}
              progress={cueProgress(props, 'geri döndüren', 0.36, 0.52, 0.8)}
              className="flex-1"
            >
              <div className="rounded-2xl bg-white border-2 border-blue-200 px-6 py-3 shadow-sm flex items-center gap-3">
                <div className="w-3.5 h-3.5 rounded-full bg-blue-600 shrink-0" />
                <span className="text-[23px] font-extrabold text-slate-900">
                  Bir cisim neden sürekli geri döner?
                </span>
              </div>
            </CueReveal>
            <CueReveal
              visible={showTitle}
              progress={cueProgress(props, 'basit harmonik hareket', 0.72, 0.88, 0.8)}
              className="shrink-0"
            >
              <div
                className="rounded-2xl px-6 py-3 text-white font-black text-[22px] tracking-wide shadow-md whitespace-nowrap"
                style={{ backgroundColor: SHM_COLORS.time }}
              >
                BASİT HARMONİK HAREKET
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </SHMStage>
  );
}

/** SAHNE 02 — Salınım Hareketi ve Denge Noktası */
export function Scene02SalinimVeDenge(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const eqX = 640;
  const amp = 210;
  const massX = eqX + amp * Number(Math.cos(sceneTime * 2.1).toFixed(3));

  const showDenge = hasReachedCue(props, 'denge noktası', 0.35);
  const showNetZero = hasReachedCue(props, 'net kuvvet sıfırdır', 0.58);
  const showEnds = hasReachedCue(props, 'en uç konumlardır', 0.78);

  return (
    <SHMStage
      ariaLabel="Salınım hareketi ve O denge noktası"
      title="Salınım Hareketi ve Denge Noktası"
      tag="Sahne 02"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="relative flex-1 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <svg viewBox="0 0 1168 370" className="w-full h-full">
            <rect x="0" y="0" width="1168" height="370" fill="#F8FAFC" />
            {/* Full back-and-forth path highlight */}
            <path
              d={`M ${eqX - amp} 112 Q ${eqX} 68 ${eqX + amp} 112`}
              fill="none"
              stroke={SHM_COLORS.equilibrium}
              strokeWidth={3}
              strokeDasharray="8 6"
              opacity={0.55}
            />
            <polygon points={`${eqX + amp},112 ${eqX + amp - 13},103 ${eqX + amp - 10},118`} fill={SHM_COLORS.equilibrium} opacity={0.7} />

            {/* K-O-L axis */}
            <OscillationAxis centerX={eqX} y={292} amplitudePx={amp} leftLabel="K" rightLabel="L" showCenterLabel={false} />
            <EquilibriumMarker x={eqX} topY={70} bottomY={280} label="O" labelY={326} />

            {/* Track */}
            <rect x="200" y="230" width="840" height="8" rx="4" fill="#94A3B8" />

            <SpringOscillator
              anchorX={200}
              anchorY={194}
              massX={massX}
              massY={194}
              massWidth={76}
              massHeight={68}
              massLabel="m"
              coils={12}
              coilAmp={18}
              wallSize={124}
            />

            {/* Floating K & L tags */}
            {showEnds && (
              <>
                <g transform={`translate(${eqX - amp}, 92)`}>
                  <rect x="-66" y="-19" width="132" height="38" rx="19" fill={SHM_COLORS.massSoft} stroke={SHM_COLORS.mass} strokeWidth={2.5} />
                  <text y="6" textAnchor="middle" fill={SHM_COLORS.mass} fontSize="17" fontWeight="900">
                    Sol uç (K)
                  </text>
                </g>
                <g transform={`translate(${eqX + amp}, 92)`}>
                  <rect x="-66" y="-19" width="132" height="38" rx="19" fill={SHM_COLORS.massSoft} stroke={SHM_COLORS.mass} strokeWidth={2.5} />
                  <text y="6" textAnchor="middle" fill={SHM_COLORS.mass} fontSize="17" fontWeight="900">
                    Sağ uç (L)
                  </text>
                </g>
              </>
            )}

            {/* Net force zero badge at O */}
            {showNetZero && (
              <g transform={`translate(${eqX}, 56)`}>
                <rect x="-92" y="-19" width="184" height="38" rx="19" fill={SHM_COLORS.equilibriumSoft} stroke={SHM_COLORS.equilibrium} strokeWidth={2.5} />
                <text y="6" textAnchor="middle" fill={SHM_COLORS.equilibrium} fontSize="18" fontWeight="900">
                  O noktasında F_net = 0
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* 3 sequential concept chips */}
        <div className="grid grid-cols-3 gap-4 shrink-0">
          <div className="rounded-2xl bg-white border-2 border-slate-200 px-5 py-3 shadow-sm">
            <div className="text-[16px] font-bold text-slate-500">Tanım</div>
            <div className="text-[21px] font-black text-slate-900">Salınım hareketi</div>
          </div>
          <CueReveal visible={showDenge} progress={cueProgress(props, 'denge noktası', 0.30, 0.45, 0.7)}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-400 px-5 py-3 shadow-sm">
              <div className="text-[16px] font-bold text-blue-700">Denge noktası</div>
              <div className="text-[21px] font-black text-blue-950">O (F_net = 0)</div>
            </div>
          </CueReveal>
          <CueReveal visible={showEnds} progress={cueProgress(props, 'en uç konumlardır', 0.72, 0.88, 0.7)}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-400 px-5 py-3 shadow-sm">
              <div className="text-[16px] font-bold text-orange-700">Uç noktalar</div>
              <div className="text-[21px] font-black text-orange-950">K ve L konumları</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </SHMStage>
  );
}

/** SAHNE 03 — Genlik ve Uzanım Aynı Şey mi? */
export function Scene03GenlikVeUzanim(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const eqX = 620;
  const amp = 220;
  const xVal = Number(Math.cos(sceneTime * 1.9).toFixed(3));
  const massX = eqX + amp * xVal;

  const showAmp = hasReachedCue(props, 'r harfiyle', 0.25);
  const showDisp = hasReachedCue(props, 'uzanım', 0.45);
  const showSummary = hasReachedCue(props, 'sabit kalır', 0.75);

  return (
    <SHMStage
      ariaLabel="Genlik r ve uzanım x karşılaştırması"
      title="Genlik ve Uzanım Aynı Şey mi?"
      tag="Sahne 03"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="relative flex-1 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <svg viewBox="0 0 1168 360" className="w-full h-full">
            <rect x="0" y="0" width="1168" height="360" fill="#F8FAFC" />

            {/* Fixed amplitude bracket r */}
            <AmplitudeIndicator
              x1={eqX}
              x2={eqX + amp}
              y={74}
              label="Genlik: r (sabit)"
              opacity={showAmp ? 1 : 0.25}
            />
            <AmplitudeIndicator
              x1={eqX - amp}
              x2={eqX}
              y={74}
              label="Genlik: r"
              opacity={showAmp ? 0.85 : 0.2}
            />

            <EquilibriumMarker x={eqX} topY={56} bottomY={275} label="O" labelY={310} />
            <OscillationAxis centerX={eqX} y={272} amplitudePx={amp} leftLabel="K (−r)" rightLabel="L (+r)" showCenterLabel={false} />

            <SpringOscillator
              anchorX={170}
              anchorY={184}
              massX={massX}
              massY={184}
              massWidth={74}
              massHeight={64}
              massLabel="m"
              coils={12}
              coilAmp={17}
              wallSize={118}
            />

            {/* Dynamic displacement indicator x */}
            {showDisp && (
              <DisplacementIndicator
                originX={eqX}
                currentX={massX}
                y={236}
                label={`x = ${r2(xVal)}·r`}
              />
            )}

            {/* Instantaneous live readout */}
            <g transform="translate(970, 128)">
              <rect x="-126" y="-44" width="252" height="88" rx="16" fill="#FFFFFF" stroke={SHM_COLORS.border} strokeWidth={2} />
              <text x="0" y="-14" textAnchor="middle" fill={SHM_COLORS.time} fontSize="18" fontWeight="900">
                Genlik r = Sabit
              </text>
              <text x="0" y="20" textAnchor="middle" fill={SHM_COLORS.mass} fontSize="20" fontWeight="900">
                Uzanım |x| = {r2(Math.abs(xVal))}·r
              </text>
            </g>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-4 shrink-0">
          <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-300 px-5 py-3 flex items-center justify-between shadow-sm">
            <div>
              <div className="text-[16px] font-bold text-indigo-700">Genlik (r)</div>
              <div className="text-[20px] font-black text-slate-900">Maksimum uzaklık — değişmez</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-indigo-900 text-white font-black text-[26px] flex items-center justify-center">
              r
            </div>
          </div>
          <CueReveal visible={showDisp} progress={cueProgress(props, 'uzanım', 0.42, 0.56, 0.65)}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 px-5 py-3 flex items-center justify-between shadow-sm">
              <div>
                <div className="text-[16px] font-bold text-orange-700">Uzanım (x)</div>
                <div className="text-[20px] font-black text-slate-900">
                  {showSummary ? 'O’da 0, uçlarda |x| = r olur' : 'Anlık yönlü uzaklık — sürekli değişir'}
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-orange-600 text-white font-black text-[26px] flex items-center justify-center">
                x
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </SHMStage>
  );
}

/** SAHNE 04 — Periyot ve Frekans */
export function Scene04PeriyotVeFrekans(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const periodSec = 4.0;
  const phase01 = (sceneTime % periodSec) / periodSec;
  const eqX = 330;
  const amp = 140;
  const massX = eqX + amp * Number(Math.cos(phase01 * Math.PI * 2).toFixed(3));
  const completedCycles = Math.floor(sceneTime / periodSec);

  const showFreq = hasReachedCue(props, 'frekanstır', 0.28);
  const showInverse = hasReachedCue(props, 'periyot arttığında', 0.52);
  const showFormula = hasReachedCue(props, 'T çarpı f', 0.72);

  return (
    <SHMStage
      ariaLabel="Periyot T ve frekans f ilişkisi"
      title="Periyot ve Frekans"
      tag="Sahne 04"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 gap-5 items-stretch">
        {/* Left: Live Oscillator + Stopwatch */}
        <div className="col-span-7 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <svg viewBox="0 0 680 460" className="w-full h-full">
            <rect x="0" y="0" width="680" height="460" fill="#F8FAFC" />
            <OscillationAxis centerX={eqX} y={196} amplitudePx={amp} leftLabel="K" rightLabel="L" showCenterLabel={false} />
            <EquilibriumMarker x={eqX} topY={56} bottomY={190} label="O" labelY={228} />
            <SpringOscillator
              anchorX={80}
              anchorY={126}
              massX={massX}
              massY={126}
              massWidth={64}
              massHeight={56}
              massLabel="m"
              coils={10}
              coilAmp={15}
              wallSize={100}
            />
            <OscillationTimer
              cx={210}
              cy={332}
              radius={68}
              phase01={phase01}
              label="Kronometre (T)"
              readout={`${r2(phase01 * periodSec)} s`}
            />
            {/* Frequency pulse meter */}
            <g transform="translate(470, 332)">
              <rect x="-130" y="-76" width="260" height="152" rx="22" fill="#FFFFFF" stroke={showFreq ? SHM_COLORS.velocity : '#CBD5E1'} strokeWidth={4} />
              <text x="0" y="-36" textAnchor="middle" fill={SHM_COLORS.velocity} fontSize="19" fontWeight="900">
                Tam Salınım Sayacı
              </text>
              <text x="0" y="20" textAnchor="middle" fill={SHM_COLORS.text} fontSize="52" fontWeight="900">
                {completedCycles}
              </text>
              <text x="0" y="54" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">
                f = 1 / T = 0,25 Hz
              </text>
            </g>
          </svg>
        </div>

        {/* Right: Structured sequential explanation */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <PeriodCounter value="T = 4,0 s" active />
          <CueReveal visible={showFreq} progress={cueProgress(props, 'frekanstır', 0.25, 0.40, 0.6)}>
            <FrequencyCounter value="f = 0,25 Hz" active />
          </CueReveal>
          <CueReveal visible={showInverse} progress={cueProgress(props, 'periyot arttığında', 0.48, 0.64, 0.6)}>
            <div className="rounded-2xl bg-white border-2 border-slate-200 px-5 py-3 shadow-sm">
              <div className="text-[19px] font-black text-slate-900 text-center">
                T ↑ → f ↓ &nbsp;&nbsp;|&nbsp;&nbsp; f ↑ → T ↓
              </div>
              <div className="text-[16px] font-semibold text-slate-600 text-center mt-1">
                Periyot ile frekans ters orantılıdır
              </div>
            </div>
          </CueReveal>
          <CueReveal visible={showFormula} progress={cueProgress(props, 'T çarpı f', 0.68, 0.85, 0.6)}>
            <FormulaCard
              formula="T · f = 1"
              label="Birim: T (s), f (Hz = 1/s)"
              accent={SHM_COLORS.time}
              bg={SHM_COLORS.timeSoft}
              border={SHM_COLORS.time}
              size="lg"
            />
          </CueReveal>
        </div>
      </div>
    </SHMStage>
  );
}

/** SAHNE 05 — Cisim Neden Her Yerde Aynı Sürede Hareket Etmiyor? (T/6 ve T/12) */
export function Scene05EsitOlmayanSureler(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const eqX = 584;
  const amp = 360;
  const phase = sceneTime * 1.35;
  const xNorm = -Number(Math.cos(phase).toFixed(3)); // starts at K (-1) moving right to L (+1)
  const massX = eqX + amp * xNorm;
  const speedNorm = Math.abs(Number(Math.sin(phase).toFixed(3))); // 0 at ends, 1 at center

  const showMid = hasReachedCue(props, 'denge noktasına yaklaştıkça', 0.28);
  const showT6 = hasReachedCue(props, 'T bölü 6', 0.56);
  const showT12 = hasReachedCue(props, 'T bölü 12', 0.72);

  return (
    <SHMStage
      ariaLabel="K-P-O-R-L aralıklarında T/6 ve T/12 zaman dağılımı"
      title="Cisim Neden Her Yerde Aynı Sürede Hareket Etmiyor?"
      tag="Sahne 05"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="relative flex-1 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <svg viewBox="0 0 1168 350" className="w-full h-full">
            <rect x="0" y="0" width="1168" height="350" fill="#F8FAFC" />

            {/* Equal-length segment shading */}
            {/* K-P */}
            <rect x={eqX - amp} y={134} width={amp / 2} height={96} rx={12} fill={showT6 ? '#FEF3C7' : '#F1F5F9'} stroke={showT6 ? '#D97706' : '#CBD5E1'} strokeWidth={2.5} />
            {/* P-O */}
            <rect x={eqX - amp / 2} y={134} width={amp / 2} height={96} rx={12} fill={showT12 ? '#D1FAE5' : '#F1F5F9'} stroke={showT12 ? '#059669' : '#CBD5E1'} strokeWidth={2.5} />
            {/* O-R */}
            <rect x={eqX} y={134} width={amp / 2} height={96} rx={12} fill={showT12 ? '#D1FAE5' : '#F1F5F9'} stroke={showT12 ? '#059669' : '#CBD5E1'} strokeWidth={2.5} />
            {/* R-L */}
            <rect x={eqX + amp / 2} y={134} width={amp / 2} height={96} rx={12} fill={showT6 ? '#FEF3C7' : '#F1F5F9'} stroke={showT6 ? '#D97706' : '#CBD5E1'} strokeWidth={2.5} />

            {/* Time labels above each segment */}
            <text x={eqX - amp * 0.75} y={114} textAnchor="middle" fill="#B45309" fontSize="24" fontWeight="900" opacity={showT6 ? 1 : 0.25}>
              T / 6
            </text>
            <text x={eqX - amp * 0.25} y={114} textAnchor="middle" fill="#047857" fontSize="24" fontWeight="900" opacity={showT12 ? 1 : 0.25}>
              T / 12
            </text>
            <text x={eqX + amp * 0.25} y={114} textAnchor="middle" fill="#047857" fontSize="24" fontWeight="900" opacity={showT12 ? 1 : 0.25}>
              T / 12
            </text>
            <text x={eqX + amp * 0.75} y={114} textAnchor="middle" fill="#B45309" fontSize="24" fontWeight="900" opacity={showT6 ? 1 : 0.25}>
              T / 6
            </text>

            {/* Equal length note */}
            <text x={eqX} y={56} textAnchor="middle" fill="#334155" fontSize="20" fontWeight="800">
              Eşit yollar: |KP| = |PO| = |OR| = |RL| = r / 2
            </text>

            <EquilibriumMarker x={eqX} topY={78} bottomY={248} label="O" labelY={294} />
            <OscillationAxis centerX={eqX} y={248} amplitudePx={amp} showMidPoints showCenterLabel={false} leftLabel="K" rightLabel="L" />

            {/* Moving mass ball */}
            <g transform={`translate(${r2(massX)}, 182)`}>
              <circle r={30} fill={SHM_COLORS.mass} opacity={0.14} />
              <circle r={24} fill={SHM_COLORS.mass} stroke="#FFFFFF" strokeWidth={3.5} />
              <text y={6} textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="900">m</text>
            </g>

            {/* Speed bar indicator inside SVG */}
            <g transform="translate(880, 30)">
              <rect x="0" y="0" width="236" height="44" rx="14" fill="#FFFFFF" stroke={SHM_COLORS.velocity} strokeWidth={2} />
              <text x="14" y="28" fill={SHM_COLORS.velocity} fontSize="16" fontWeight="900">
                Hız
              </text>
              <rect x="58" y="14" width="160" height="16" rx="8" fill="#E2E8F0" />
              <rect
                x="58"
                y="14"
                width={r2(Math.max(8, speedNorm * 160))}
                height="16"
                rx="8"
                fill={SHM_COLORS.velocity}
              />
            </g>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-4 shrink-0">
          <div className="rounded-2xl bg-white border-2 border-slate-200 px-5 py-3 shadow-sm">
            <div className="text-[16px] font-bold text-slate-500">Hız profili</div>
            <div className="text-[20px] font-black text-slate-900">Hız değişkendir</div>
          </div>
          <CueReveal visible={showMid} progress={cueProgress(props, 'T bölü 6', 0.50, 0.66, 0.6)}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 px-5 py-3 shadow-sm">
              <div className="text-[16px] font-bold text-amber-800">Uç aralıklar (K–P, R–L)</div>
              <div className="text-[21px] font-black text-amber-950">Yavaş → Süre: T / 6</div>
            </div>
          </CueReveal>
          <CueReveal visible={showT12} progress={cueProgress(props, 'T bölü 12', 0.66, 0.84, 0.6)}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 px-5 py-3 shadow-sm">
              <div className="text-[16px] font-bold text-emerald-800">Orta aralıklar (P–O, O–R)</div>
              <div className="text-[21px] font-black text-emerald-950">Hızlı → Süre: T / 12</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </SHMStage>
  );
}
