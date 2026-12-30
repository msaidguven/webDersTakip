'use client';

import React from 'react';
import { clamp01, cueProgress, hasReachedCue } from '../../timeline';
import {
  CueReveal,
  DampedOscillation,
  FormulaCard,
  OscillationGraph,
  PendulumOscillator,
  r2,
  ResonanceSimulation,
  SHM_COLORS,
  SHMStage,
  SpringOscillator,
  ThinkTimerPill,
  type SHMSceneProps,
} from './shared';

/** SAHNE 11 — Sönümlü Basit Harmonik Hareket */
export function Scene11SonumluHareket(props: SHMSceneProps) {
  const { progress, sceneTime, thumbnail } = props;
  const showHeat = hasReachedCue(props, 'ısı enerjisine', 0.28);
  const showConstT = hasReachedCue(props, 'büyük ölçüde sabit', 0.72);
  const heatLevel = clamp01(progress * 0.95);

  return (
    <SHMStage
      ariaLabel="Sönümlü basit harmonik hareket ve azalan genlik grafiği"
      title="Sönümlü Basit Harmonik Hareket"
      tag="Sahne 11"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Left: Damped oscillator + thermal loss meter */}
        <div className="col-span-5 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between p-4">
          <svg viewBox="0 0 360 320" className="w-full flex-1 min-h-0">
            <rect x="0" y="0" width="360" height="320" fill="#F8FAFC" rx="16" />
            <DampedOscillation cx={180} topY={30} sceneTime={sceneTime} decayRate={0.11} omega={3.0} />
          </svg>
          <CueReveal visible={showHeat} progress={cueProgress(props, 'ısı enerjisine', 0.22, 0.36, 0.6)}>
            <div className="mt-2 rounded-2xl bg-red-50 border-2 border-red-200 px-4 py-2">
              <div className="flex items-center justify-between text-[16px] font-black text-red-900 mb-1">
                <span>Mekanik → Isı Enerjisi Kaybı</span>
                <span>{Math.round(heatLevel * 100)}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-red-100 overflow-hidden">
                <div className="h-full rounded-full bg-red-500" style={{ width: `${Math.round(heatLevel * 100)}%` }} />
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Right: Live drawn x-t decay graph */}
        <div className="col-span-7 flex flex-col justify-between gap-4 min-h-0">
          <div className="flex-1 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden p-3">
            <svg viewBox="0 0 640 310" className="w-full h-full">
              <OscillationGraph
                x={20}
                y={16}
                width={600}
                height={278}
                progress={clamp01(0.08 + progress * 0.92)}
                damping={2.1}
                cycles={4.5}
                color={SHM_COLORS.mass}
                showEnvelope
                xLabel="t (zaman)"
                yLabel="r"
              />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 px-4 py-2.5 shadow-sm text-[18px] font-black text-orange-950 text-center">
              Azalan: Genlik (r) ve Enerji
            </div>
            <CueReveal visible={showConstT} progress={cueProgress(props, 'büyük ölçüde sabit', 0.66, 0.84, 0.6)}>
              <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-300 px-4 py-2.5 shadow-sm text-[18px] font-black text-indigo-950 text-center">
                Periyot (T) ≈ sabit kalır
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </SHMStage>
  );
}

/** SAHNE 12 — Rezonans */
export function Scene12Rezonans(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const matchedReached = hasReachedCue(props, 'rezonans meydana gelir', 0.45);
  const growthP = cueProgress(props, 'rezonans meydana gelir', 0.42, 0.92, 5.5);
  const showExamples = hasReachedCue(props, 'müzik aletlerinde', 0.72);

  return (
    <SHMStage
      ariaLabel="Doğal frekans eşleşmesi ve rezonans simülasyonu"
      title="Rezonans: Küçük Etki, Büyük Salınım"
      tag="Sahne 12"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="grid grid-cols-2 gap-5 flex-1 min-h-0">
          {/* Non-resonant swing */}
          <div className="rounded-3xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
              <span className="text-[20px] font-black text-slate-900">Uyumsuz Frekans (f_dış ≠ f_doğal)</span>
              <span className="text-[16px] font-bold text-slate-600">Küçük genlik</span>
            </div>
            <svg viewBox="0 0 540 280" className="w-full flex-1 min-h-0">
              <ResonanceSimulation
                pivotX={270}
                pivotY={24}
                lengthPx={195}
                matched={false}
                sceneTime={sceneTime}
                growthProgress={0}
              />
            </svg>
          </div>

          {/* Resonant swing */}
          <CueReveal visible={matchedReached} progress={cueProgress(props, 'rezonans meydana gelir', 0.40, 0.56, 0.7)} previewOpacity={0.35} className="h-full">
            <div className="rounded-3xl bg-white border-2 border-red-400 shadow-sm overflow-hidden flex flex-col h-full">
              <div className="px-5 py-2.5 bg-red-50 border-b border-red-200 flex items-center justify-between shrink-0">
                <span className="text-[20px] font-black text-red-950">REZONANS (f_dış = f_doğal)</span>
                <span className="text-[16px] font-bold text-red-700">Genlik hızla büyür!</span>
              </div>
              <svg viewBox="0 0 540 280" className="w-full flex-1 min-h-0">
                <ResonanceSimulation
                  pivotX={270}
                  pivotY={24}
                  lengthPx={195}
                  matched
                  sceneTime={sceneTime}
                  growthProgress={growthP}
                />
              </svg>
            </div>
          </CueReveal>
        </div>

        {/* Bottom row: equation + representative examples */}
        <div className="grid grid-cols-12 gap-4 shrink-0">
          <div className="col-span-5">
            <FormulaCard
              formula="f_dış = f_doğal"
              label="Rezonans koşulu"
              accent={SHM_COLORS.force}
              bg={SHM_COLORS.forceSoft}
              border={SHM_COLORS.force}
            />
          </div>
          <CueReveal visible={showExamples} progress={cueProgress(props, 'müzik aletlerinde', 0.68, 0.85, 0.6)} className="col-span-7">
            <div className="h-full rounded-2xl bg-indigo-50 border-2 border-indigo-300 px-5 py-2.5 flex items-center justify-between gap-3">
              <div className="text-[18px] font-black text-indigo-950">
                Müzik aletlerinde sesi güçlendirir · Köprü ve yapılarda kontrol gerekir
              </div>
              <span className="px-3 py-1 rounded-full bg-white border border-indigo-300 text-[14px] font-extrabold text-indigo-800 shrink-0">
                Temsilî
              </span>
            </div>
          </CueReveal>
        </div>
      </div>
    </SHMStage>
  );
}

/** SAHNE 13 — Bütün Sistemleri Karşılaştıralım */
export function Scene13SistemKarsilastirma(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const rows = [
    { name: 'Kütle (m)', spring: 'Etkiler', pendulum: 'Etkilemez', cue: 'yay sarkacının periyodu', fb: 0.2 },
    { name: 'Yay sabiti (k)', spring: 'Etkiler', pendulum: 'Yok', cue: 'yay sabitine bağlıdır', fb: 0.32 },
    { name: 'İp uzunluğu (L)', spring: 'Yok', pendulum: 'Etkiler', cue: 'basit sarkacın periyodu', fb: 0.45 },
    { name: 'Yer çekimi (g)', spring: 'Etkilemez', pendulum: 'Etkiler', cue: 'yer çekimi periyodu değiştirmezken', fb: 0.64 },
    { name: 'Genlik (r)', spring: 'Etkilemez', pendulum: 'Küçük açıda etkilemez', cue: 'küçük açılarda', fb: 0.8 },
  ];

  return (
    <SHMStage
      ariaLabel="Yay sarkacı ve basit sarkaç karşılaştırma tablosu"
      title="Bütün Sistemleri Karşılaştıralım"
      tag="Sahne 13"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 gap-4 items-stretch">
        {/* Left: Live Spring Oscillator */}
        <div className="col-span-3 min-h-0 rounded-3xl bg-white border-2 border-orange-300 shadow-sm overflow-hidden flex flex-col">
          <div className="py-2 bg-orange-50 text-center text-[19px] font-black text-orange-950 border-b border-orange-200">
            Yay Sarkacı
          </div>
          <svg viewBox="0 0 220 280" className="w-full flex-1 min-h-0">
            <SpringOscillator
              anchorX={110}
              anchorY={22}
              massX={110}
              massY={155 + 48 * Number(Math.cos(sceneTime * 2.5).toFixed(3))}
              orientation="vertical"
              coils={8}
              coilAmp={14}
              wallSize={100}
            />
          </svg>
          <div className="p-2.5">
            <FormulaCard formula="T = 2π√(m/k)" accent={SHM_COLORS.mass} border={SHM_COLORS.mass} size="sm" />
          </div>
        </div>

        {/* Center: Clean Matrix */}
        <div className="col-span-6 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="grid grid-cols-3 bg-slate-100 px-4 py-2.5 text-[17px] font-black text-slate-900 border-b border-slate-200">
            <div>Değişken</div>
            <div className="text-center text-orange-800">Yay Sarkacı</div>
            <div className="text-center text-blue-800">Basit Sarkaç</div>
          </div>
          <div className="flex-1 flex flex-col justify-evenly px-3 py-2">
            {rows.map((row) => {
              const vis = hasReachedCue(props, row.cue, row.fb);
              return (
                <CueReveal key={row.name} visible={vis} offsetY={6}>
                  <div className="grid grid-cols-3 items-center rounded-xl bg-slate-50 px-3 py-2.5 border border-slate-200 text-[18px] font-bold">
                    <div className="text-slate-900 font-black">{row.name}</div>
                    <div className="text-center text-orange-900">{row.spring}</div>
                    <div className="text-center text-blue-900">{row.pendulum}</div>
                  </div>
                </CueReveal>
              );
            })}
          </div>
        </div>

        {/* Right: Live Simple Pendulum */}
        <div className="col-span-3 min-h-0 rounded-3xl bg-white border-2 border-blue-300 shadow-sm overflow-hidden flex flex-col">
          <div className="py-2 bg-blue-50 text-center text-[19px] font-black text-blue-950 border-b border-blue-200">
            Basit Sarkaç
          </div>
          <svg viewBox="0 0 220 280" className="w-full flex-1 min-h-0">
            <PendulumOscillator
              pivotX={110}
              pivotY={24}
              lengthPx={175}
              angleRad={0.28 * Number(Math.sin(sceneTime * 2.1).toFixed(3))}
              bobRadius={18}
              bobColor={SHM_COLORS.equilibrium}
              ceilingWidth={96}
            />
          </svg>
          <div className="p-2.5">
            <FormulaCard formula="T = 2π√(L/g)" accent={SHM_COLORS.equilibrium} border={SHM_COLORS.equilibrium} size="sm" />
          </div>
        </div>
      </div>
    </SHMStage>
  );
}

/** SAHNE 14 — Öğrendiklerimizi Test Edelim (3 ardışık soru, pauseAfterSec korumalı) */
export function Scene14KontrolSorulari(props: SHMSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;

  // Fallback ratios computed cleanly from narrationSegments + pauseAfterSec (guaranteed after pause ends)
  const q1Answer = hasReachedCue(props, 'Doğru cevap C şıkkıdır', 0.36);
  const q2Start = hasReachedCue(props, 'İkinci soru', 0.49);
  const q2Answer = hasReachedCue(props, 'İkinci sorunun cevabı', 0.67);
  const q3Start = hasReachedCue(props, 'Son soru', 0.78);
  const q3Answer = hasReachedCue(props, 'Üçüncü sorunun cevabı', 0.91);

  const qIndex = q3Start ? 3 : q2Start ? 2 : 1;
  const answerShown = qIndex === 1 ? q1Answer : qIndex === 2 ? q2Answer : q3Answer;

  const q1TimerShow = !q1Answer && hasReachedCue(props, 'Düşünmek için', 0.27);
  const q2TimerShow = qIndex === 2 && !q2Answer && hasReachedCue(props, 'Formülü hatırla', 0.57);
  const q3TimerShow = qIndex === 3 && !q3Answer && hasReachedCue(props, 'Kısa bir düşünme', 0.83);
  const showTimer = q1TimerShow || q2TimerShow || q3TimerShow;

  const timerProgress = q1TimerShow
    ? clamp01((props.progress - 0.27) / 0.09)
    : q2TimerShow
      ? clamp01((props.progress - 0.57) / 0.10)
      : clamp01((props.progress - 0.83) / 0.08);
  const secondsLeft = Math.max(1, Math.ceil((1 - timerProgress) * (qIndex === 1 ? 4 : 3.5)));

  const q1Options = [
    { key: 'A', text: 'Hız sıfırdır.' },
    { key: 'B', text: 'İvme maksimumdur.' },
    { key: 'C', text: 'Geri çağırıcı kuvvet sıfırdır.' },
    { key: 'D', text: 'Genlik sıfırdır.' },
  ];

  return (
    <SHMStage
      ariaLabel="Basit harmonik hareket kontrol soruları"
      title={`Öğrendiklerimizi Test Edelim — Soru ${qIndex}/3`}
      tag="Kontrol"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Left: Live supporting physics visual */}
        <div className="col-span-5 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden flex items-center justify-center p-2">
          {qIndex === 3 ? (
            <svg viewBox="0 0 380 380" className="w-full h-full">
              <PendulumOscillator
                pivotX={190}
                pivotY={30}
                lengthPx={q3Answer ? 270 : 210}
                angleRad={0.26 * Number(Math.sin(sceneTime * (q3Answer ? 1.8 : 2.5)).toFixed(3))}
                bobRadius={22}
                bobColor={SHM_COLORS.equilibrium}
                stringLabel={q3Answer ? 'L ↑' : 'L'}
                ceilingWidth={120}
              />
            </svg>
          ) : (
            <svg viewBox="0 0 380 380" className="w-full h-full">
              <SpringOscillator
                anchorX={190}
                anchorY={28}
                massX={190}
                massY={200 + 62 * Number(Math.cos(sceneTime * (q2Answer ? 1.55 : 2.3)).toFixed(3))}
                massWidth={q2Answer ? 92 : 68}
                massHeight={q2Answer ? 70 : 56}
                massLabel={q2Answer ? 'm ↑' : 'm'}
                orientation="vertical"
                coils={9}
                coilAmp={16}
                wallSize={130}
              />
            </svg>
          )}
        </div>

        {/* Right: Question, Options/Answer, Timer */}
        <div className="col-span-7 flex flex-col justify-between gap-3 min-h-0">
          <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 shadow-sm">
            <div className="text-[16px] font-black uppercase tracking-wider text-indigo-700 mb-1">
              Soru {qIndex} / 3
            </div>
            <div className="text-[24px] font-black text-slate-900 leading-snug">
              {qIndex === 1 && 'Basit harmonik hareket yapan cisim denge noktasından geçerken hangisi doğrudur?'}
              {qIndex === 2 && 'Bir yay sarkacının kütlesi (m) artırılırsa periyodu (T) nasıl değişir?'}
              {qIndex === 3 && 'Bir basit sarkacın ip uzunluğu (L) artırılırsa periyodu (T) nasıl değişir?'}
            </div>
          </div>

          {qIndex === 1 ? (
            <div className="grid grid-cols-2 gap-3">
              {q1Options.map((opt) => {
                const isCorrect = opt.key === 'C';
                return (
                  <div
                    key={opt.key}
                    className={`rounded-2xl px-4 py-3 border-2 shadow-sm flex items-center gap-3 ${
                      answerShown && isCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl font-black text-[19px] flex items-center justify-center shrink-0 ${
                        answerShown && isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      {opt.key}
                    </div>
                    <span className="text-[19px] font-bold">{opt.text}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm flex items-center justify-center">
              <FormulaCard
                formula={qIndex === 2 ? 'T = 2π√(m / k)' : 'T = 2π√(L / g)'}
                accent={SHM_COLORS.time}
                border={SHM_COLORS.time}
                size="lg"
              />
            </div>
          )}

          {/* Answer explanation or Thinking timer (never overlapped) */}
          <div className="min-h-[82px] flex items-center justify-center">
            {showTimer && (
              <ThinkTimerPill
                label="Düşünme Süresi"
                secondsLeft={secondsLeft}
                progress={timerProgress}
              />
            )}
            {answerShown && (
              <div className="w-full rounded-2xl bg-emerald-50 border-2 border-emerald-500 px-5 py-3 shadow-sm">
                <div className="text-[19px] font-black text-emerald-950">
                  {qIndex === 1 && 'Cevap: C — Denge noktasında F_net = 0 ve a = 0; hız maksimumdur.'}
                  {qIndex === 2 && 'Cevap: Artar — Kütle pay kısmında olduğu için m büyürse T büyür.'}
                  {qIndex === 3 && 'Cevap: Artar — İp uzunluğu pay kısmında olduğu için L büyürse T büyür.'}
                </div>
              </div>
            )}
            {!showTimer && !answerShown && durationSec > 0 && (
              <div className="text-[18px] font-bold text-slate-500">
                Soruyu dikkatle incele ve cevabını tahmin et.
              </div>
            )}
          </div>
        </div>
      </div>
    </SHMStage>
  );
}

/** SAHNE 15 — Büyük Resim: Rezonans ve Mühendislik + 9 maddelik özet */
export function Scene15BuyukResimOzet(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const sway = 8 * Number(Math.sin(sceneTime * 2.0).toFixed(3));
  const damperAngle = -0.28 * Number(Math.sin(sceneTime * 2.0 + 0.35).toFixed(3));

  const summaryItems = [
    { label: 'Denge noktası', desc: 'Net kuvvet = 0', cue: 'Denge noktası', fb: 0.34 },
    { label: 'Genlik (r)', desc: 'Maksimum uzaklık', cue: 'genlik maksimum', fb: 0.41 },
    { label: 'Uzanım (x)', desc: 'Anlık yönlü uzaklık', cue: 'uzanım ise', fb: 0.48 },
    { label: 'Periyot (T)', desc: '1 tam salınım süresi', cue: 'Periyot bir tam', fb: 0.55 },
    { label: 'Frekans (f)', desc: '1 saniyedeki salınım', cue: 'frekans birim', fb: 0.62 },
    { label: 'Yay sarkacı', desc: 'm ve k’ya bağlı', cue: 'Yay sarkacı', fb: 0.69 },
    { label: 'Basit sarkaç', desc: 'L ve g’ye bağlı', cue: 'basit sarkaç', fb: 0.76 },
    { label: 'Sönümlü hareket', desc: 'Genlik zamanla azalır', cue: 'Sönümlü harekette', fb: 0.83 },
    { label: 'Rezonans', desc: 'f_dış = f_doğal', cue: 'rezonansta ise', fb: 0.90 },
  ];

  const showClosing = hasReachedCue(props, 'Bir hareketi anlamak', 0.93);

  return (
    <SHMStage
      ariaLabel="Mühendislikte sarkaçlı sönümleyici ve konu özeti"
      title="Büyük Resim: Rezonans ve Mühendislik"
      tag="Özet"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Left: Representative skyscraper with Tuned Mass Damper (pendulum) */}
        <div className="col-span-5 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
            <span className="text-[17px] font-black text-slate-900">Sarkaçlı Sönümleyici (TMD)</span>
            <span className="text-[14px] font-bold text-slate-600">Temsilî</span>
          </div>
          <svg viewBox="0 0 380 390" className="w-full flex-1 min-h-0">
            <rect x="0" y="0" width="380" height="390" fill="#F8FAFC" />
            {/* Wind arrows */}
            {[95, 145, 195].map((wy) => (
              <g key={wy} opacity={0.55}>
                <line x1={26} y1={wy} x2={82} y2={wy} stroke="#0284C7" strokeWidth={3.5} strokeLinecap="round" />
                <polygon points={`88,${wy} 76,${wy - 6} 76,${wy + 6}`} fill="#0284C7" />
              </g>
            ))}
            <text x={56} y={76} textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="800">Rüzgâr</text>

            {/* Building swaying slightly */}
            <g transform={`translate(${r2(190 + sway)}, 350)`}>
              <rect x="-78" y="-290" width="156" height="290" rx="14" fill="#E2E8F0" stroke="#475569" strokeWidth={3.5} />
              {/* Internal damper chamber */}
              <rect x="-58" y="-268" width="116" height="122" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth={2} />
              {/* Counter-phase pendulum damper */}
              <PendulumOscillator
                pivotX={0}
                pivotY={-256}
                lengthPx={78}
                angleRad={damperAngle}
                bobRadius={18}
                bobLabel="M"
                bobColor={SHM_COLORS.mass}
                showCeiling={false}
                showEquilibrium
              />
              {/* Floor lines */}
              {[-110, -78, -46].map((fy) => (
                <line key={fy} x1="-60" y1={fy} x2="60" y2={fy} stroke="#94A3B8" strokeWidth={2} />
              ))}
              {/* Base shock absorber icon */}
              <rect x="-44" y="-28" width="88" height="22" rx="6" fill={SHM_COLORS.timeSoft} stroke={SHM_COLORS.time} strokeWidth={2} />
              <text y="-12" textAnchor="middle" fill={SHM_COLORS.time} fontSize="13" fontWeight="900">Amortisör</text>
            </g>

            {/* Ground line */}
            <line x1="20" y1="350" x2="360" y2="350" stroke="#334155" strokeWidth={4} strokeLinecap="round" />
            <text x="190" y="376" textAnchor="middle" fill="#334155" fontSize="16" fontWeight="800">
              Salınımı zıt fazda sönümler
            </text>
          </svg>
        </div>

        {/* Right: 9-point sequential summary */}
        <div className="col-span-7 flex flex-col justify-between gap-3 min-h-0">
          <div className="flex-1 min-h-0 rounded-3xl bg-white border border-slate-200 p-4 shadow-sm flex flex-col justify-between">
            <div className="text-[17px] font-black text-indigo-800 uppercase tracking-wider mb-1">
              Kısa Kavram Özeti
            </div>
            <div className="grid grid-cols-3 gap-2.5 flex-1 min-h-0">
              {summaryItems.map((item) => {
                const vis = hasReachedCue(props, item.cue, item.fb);
                return (
                  <CueReveal key={item.label} visible={vis} offsetY={6} previewOpacity={0.28} className="h-full">
                    <div className={`h-full rounded-xl px-3 py-2 flex flex-col justify-center border ${vis ? 'bg-indigo-50/70 border-indigo-300' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="text-[16px] font-black text-slate-900 leading-tight">{item.label}</div>
                      <div className="text-[14px] font-bold text-slate-600 mt-0.5 leading-tight">{item.desc}</div>
                    </div>
                  </CueReveal>
                );
              })}
            </div>
          </div>

          <CueReveal visible={showClosing} progress={cueProgress(props, 'Bir hareketi anlamak', 0.88, 0.98, 0.6)}>
            <div
              className="rounded-2xl px-6 py-3 text-center text-white text-[22px] font-black tracking-wide shadow-md"
              style={{ backgroundColor: SHM_COLORS.time }}
            >
              “Bir hareketi anlamak, doğayı anlamaktır.”
            </div>
          </CueReveal>
        </div>
      </div>
    </SHMStage>
  );
}
