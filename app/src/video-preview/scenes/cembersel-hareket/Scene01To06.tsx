'use client';

import React from 'react';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  FormulaBadge,
  OrbitBody,
  PHYS_COLORS,
  PhotoCard,
  PhysicsStage,
  ThinkTimerPill,
  TopDownCar,
  VectorArrow,
  arcPath,
  circlePoint,
} from './shared';

/** SAHNE 01: Sürpriz Soru – Hız Değişmeden Hız Nasıl Değişir? */
export function Scene01SurprizSoru(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 370;
  const cy = 365;
  const radius = 175;

  // Continuous smooth circular motion
  const angle = -Math.PI / 2 + sceneTime * 0.85;
  const carPos = circlePoint(cx, cy, radius, angle);
  const tangentAngle = angle + Math.PI / 2;
  const vLen = 88;
  const vTip = circlePoint(carPos.x, carPos.y, vLen, tangentAngle);
  const carDeg = (tangentAngle * 180) / Math.PI;

  const showCompare = hasReachedCue(props, 'Peki sürati aynı kalıyorsa', 0.34);
  const showAnswer = hasReachedCue(props, 'Aslında hayır', 0.62);
  const remainSec = Math.ceil(cueRemainingSec(props, 'Aslında hayır', 0.62));
  const showTimer = showCompare && !showAnswer && remainSec > 0;

  // Two reference positions for vector comparison
  const p1 = circlePoint(cx, cy, radius, -Math.PI / 4);
  const p1Tip = circlePoint(p1.x, p1.y, 72, Math.PI / 4);
  const p2 = circlePoint(cx, cy, radius, (3 * Math.PI) / 4);
  const p2Tip = circlePoint(p2.x, p2.y, 72, (5 * Math.PI) / 4);

  return (
    <PhysicsStage
      ariaLabel="Sürat aynı kalırken hızın yönünün değişmesi animasyonu"
      title="Sürat Aynı, Peki Hız?"
      tag="Merak Sorusu"
      caption="Sürat aynı, yön farklı!"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        {/* Left: Live circular track simulation (t=0 fully visible) */}
        <div className="col-span-7 h-full rounded-2xl bg-white/90 border border-slate-200 shadow-sm relative overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 740 440" className="w-full h-full">
            {/* Circular road track */}
            <circle cx={cx} cy={220} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={34} />
            <circle
              cx={cx}
              cy={220}
              r={radius}
              fill="none"
              stroke="#64748B"
              strokeWidth={2}
              strokeDasharray="12 10"
            />
            <circle cx={cx} cy={220} r={5} fill={PHYS_COLORS.text} />
            <text x={cx} y={242} textAnchor="middle" fill={PHYS_COLORS.muted} fontSize="15" fontWeight="700">
              Merkez
            </text>

            {/* Comparison frozen vectors at two points */}
            {showCompare && (
              <g opacity={0.9}>
                <circle cx={p1.x} cy={p1.y - 145} r={6} fill={PHYS_COLORS.velocity} />
                <VectorArrow
                  x1={p1.x}
                  y1={p1.y - 145}
                  x2={p1Tip.x}
                  y2={p1Tip.y - 145}
                  color={PHYS_COLORS.velocity}
                  strokeWidth={3.5}
                  label="v₁"
                  labelDx={22}
                  labelDy={-8}
                />
                <circle cx={p2.x} cy={p2.y - 145} r={6} fill={PHYS_COLORS.velocity} />
                <VectorArrow
                  x1={p2.x}
                  y1={p2.y - 145}
                  x2={p2Tip.x}
                  y2={p2Tip.y - 145}
                  color={PHYS_COLORS.velocity}
                  strokeWidth={3.5}
                  label="v₂"
                  labelDx={-24}
                  labelDy={10}
                />
              </g>
            )}

            {/* Moving car + live tangent velocity arrow */}
            <TopDownCar x={carPos.x} y={carPos.y - 145} angleDeg={carDeg} color="#0F172A" />
            <VectorArrow
              x1={carPos.x}
              y1={carPos.y - 145}
              x2={vTip.x}
              y2={vTip.y - 145}
              color={PHYS_COLORS.velocity}
              strokeWidth={4.5}
              label="v⃗"
              labelDx={16}
              labelDy={-16}
            />
          </svg>
        </div>

        {/* Right: Question -> ThinkTimer -> Answer */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-blue-700">
              Düşün ve Tahmin Et
            </div>
            <div className="text-[22px] font-extrabold text-slate-900 mt-1.5 leading-snug">
              Sürat sabit kalıyorsa aracın hızı da aynı mıdır?
            </div>
            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-[16px] font-bold text-blue-900">
              |v₁| = |v₂| = Sabit Sürat
            </div>
          </div>

          {showTimer && (
            <div className="flex justify-center">
              <ThinkTimerPill
                secondsLeft={remainSec}
                progress={1 - clamp01(remainSec / 2.5)}
              />
            </div>
          )}

          <CueReveal visible={showAnswer}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">
                Fiziksel Gerçek
              </div>
              <div className="text-[22px] font-black text-slate-900 mt-1">
                Hayır! Hızın yönü sürekli değişir.
              </div>
              <div className="text-[16px] font-semibold text-slate-700 mt-1.5">
                Hız vektörel bir büyüklüktür; yön değiştiğinde hız vektörü de değişmiş olur.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 02: Konu Başlığı ve Çembersel Hareket + Gerçek Fotoğraflar */
export function Scene02ChKonuBasligi(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 190;
  const cy = 200;
  const radius = 125;
  const angle = -Math.PI / 2 + sceneTime * 1.1;
  const dot = circlePoint(cx, cy, radius, angle);

  const showCenter = hasReachedCue(props, 'sabit bir nokta veya eksen etrafında', 0.25);
  const showFerris = hasReachedCue(props, 'Dönme dolaplar', 0.56);
  const showClock = hasReachedCue(props, 'saatlerin akrep ve yelkovanı', 0.72);
  const showTurbine = hasReachedCue(props, 'rüzgâr türbinleri', 0.85);

  return (
    <PhysicsStage
      ariaLabel="Çembersel hareket tanımı ve günlük yaşam örnekleri"
      title="Çembersel Hareket"
      tag="Günlük Yaşam Örnekleri"
      caption="Sabit bir merkez etrafında çembersel yörünge"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Left: Core orbital model (visible at t=0) */}
        <div className="col-span-4 rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-center min-h-0 overflow-hidden">
          <svg viewBox="0 0 380 390" className="w-full h-full">
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={PHYS_COLORS.velocity}
              strokeWidth={3}
              strokeDasharray="8 6"
            />
            {showCenter && (
              <g>
                <line
                  x1={cx}
                  y1={cy}
                  x2={dot.x}
                  y2={dot.y}
                  stroke={PHYS_COLORS.radius}
                  strokeWidth={3}
                />
                <circle cx={cx} cy={cy} r={8} fill={PHYS_COLORS.force} />
                <text x={cx} y={cy + 26} textAnchor="middle" fill={PHYS_COLORS.text} fontSize="16" fontWeight="800">
                  Merkez (O)
                </text>
              </g>
            )}
            <OrbitBody x={dot.x} y={dot.y} radius={13} color={PHYS_COLORS.velocity} />
          </svg>
        </div>

        {/* Right: 3 real Wikimedia Commons photos revealed sequentially */}
        <div className="col-span-8 grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-4 items-stretch min-h-0 overflow-hidden">
          <CueReveal visible={showFerris} className="h-full min-h-0">
            <PhotoCard
              src={`${ASSET_BASE}/ferris-wheel.jpg`}
              alt="Dönme dolap gerçek fotoğrafı"
              label="Dönme Dolap"
              sublabel="Sabit eksen etrafında tur"
              className="h-full"
            />
          </CueReveal>
          <CueReveal visible={showClock} className="h-full min-h-0">
            <PhotoCard
              src={`${ASSET_BASE}/clock-hands.jpg`}
              alt="Analog saat akrep ve yelkovan"
              label="Saat İbreleri"
              sublabel="Düzenli açısal hareket"
              className="h-full"
            />
          </CueReveal>
          <CueReveal visible={showTurbine} className="h-full min-h-0">
            <PhotoCard
              src={`${ASSET_BASE}/wind-turbine.jpg`}
              alt="Rüzgâr türbini gerçek fotoğrafı"
              label="Rüzgâr Türbini"
              sublabel="Kanatların çembersel dönüşü"
              className="h-full"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 03: Düzgün Çembersel Hareket */
export function Scene03DuzgunCembersel(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 320;
  const cy = 220;
  const radius = 155;

  const showIntervals = hasReachedCue(props, 'Eşit zaman aralıklarında', 0.30);
  const showEqualArcs = hasReachedCue(props, 'eşit yay uzunlukları', 0.52);
  const showCompare = hasReachedCue(props, 'aynı uzunlukta ilerler', 0.74);

  const angle = -Math.PI / 2 + sceneTime * 0.9;
  const dot = circlePoint(cx, cy, radius, angle);
  const stepIndex = Math.floor(((sceneTime * 0.9) / (Math.PI / 2)) % 4);

  const arcColors = [PHYS_COLORS.velocity, PHYS_COLORS.radius, PHYS_COLORS.angular, PHYS_COLORS.accel];

  return (
    <PhysicsStage
      ariaLabel="Düzgün çembersel harekette eşit zaman aralıklarında eşit yay uzunlukları"
      title="Düzgün Çembersel Hareket"
      tag="Eşit Zaman = Eşit Yay"
      caption="Eşit zamanda eşit yay"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 640 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#E2E8F0" strokeWidth={10} />

            {/* 4 equal quarter arcs */}
            {showEqualArcs &&
              [0, 1, 2, 3].map((i) => {
                const aStart = -Math.PI / 2 + i * (Math.PI / 2);
                const aEnd = aStart + Math.PI / 2;
                const d = arcPath(cx, cy, radius, aStart + 0.05, aEnd - 0.05);
                return (
                  <path
                    key={i}
                    d={d}
                    fill="none"
                    stroke={arcColors[i]}
                    strokeWidth={10}
                    strokeLinecap="round"
                    opacity={i <= stepIndex ? 1 : 0.25}
                  />
                );
              })}

            {/* 4 equal time markers */}
            {showIntervals &&
              [0, 1, 2, 3].map((i) => {
                const a = -Math.PI / 2 + i * (Math.PI / 2);
                const pt = circlePoint(cx, cy, radius, a);
                const lblPt = circlePoint(cx, cy, radius + 34, a);
                return (
                  <g key={`m-${i}`}>
                    <circle cx={pt.x} cy={pt.y} r={6} fill={PHYS_COLORS.text} />
                    <text
                      x={lblPt.x}
                      y={lblPt.y + 5}
                      textAnchor="middle"
                      fill={PHYS_COLORS.text}
                      fontSize="16"
                      fontWeight="800"
                    >
                      t = {i}Δt
                    </text>
                  </g>
                );
              })}

            <circle cx={cx} cy={cy} r={5} fill={PHYS_COLORS.text} />
            <OrbitBody x={dot.x} y={dot.y} radius={13} color={PHYS_COLORS.velocity} />
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-700">
              Temel Tanım
            </div>
            <div className="text-[21px] font-extrabold text-slate-900 mt-1 leading-snug">
              Her eşit Δt süresinde aynı Δs yay uzunluğu alınır.
            </div>
          </div>

          <CueReveal visible={showIntervals}>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 grid grid-cols-4 gap-2 text-center">
              {['Δt', 'Δt', 'Δt', 'Δt'].map((t, i) => (
                <div
                  key={i}
                  className="rounded-xl py-2 font-black text-[17px] border"
                  style={{
                    backgroundColor: i <= stepIndex ? '#DBEAFE' : '#FFFFFF',
                    borderColor: i <= stepIndex ? PHYS_COLORS.velocity : '#CBD5E1',
                    color: PHYS_COLORS.text,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </CueReveal>

          <CueReveal visible={showCompare}>
            <FormulaBadge
              formula="Δs₁ = Δs₂ = Δs₃ = Δs₄"
              accent={PHYS_COLORS.radius}
              bg={PHYS_COLORS.radiusSoft}
              border={PHYS_COLORS.radius}
              sublabel="Sabit süratle çembersel hareket"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 04: Periyot (T) */
export function Scene04Periyot(props: PreviewSceneProps) {
  const { sceneTime, progress, thumbnail } = props;
  const cx = 300;
  const cy = 220;
  const radius = 150;

  const showT = hasReachedCue(props, 'geçen süreye periyot denir', 0.25);
  const showUnit = hasReachedCue(props, 'birimi saniyedir', 0.45);
  const showExample = hasReachedCue(props, 'yirmi saniyede', 0.70);

  // 1 full turn mapped smoothly across the scene, completing at 20 s
  const turnFrac = clamp01(progress / 0.85);
  const angle = -Math.PI / 2 + turnFrac * Math.PI * 2;
  const dot = circlePoint(cx, cy, radius, angle);
  const startPt = circlePoint(cx, cy, radius, -Math.PI / 2);
  const elapsedSec = Math.round(turnFrac * 20);
  const arcD = arcPath(cx, cy, radius, -Math.PI / 2, angle);

  return (
    <PhysicsStage
      ariaLabel="Periyot kavramı ve 20 saniyelik bir tam tur animasyonu"
      title="Periyot (T)"
      tag="Birim: saniye (s)"
      caption="Periyot: Bir tam turun süresi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 600 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#E2E8F0" strokeWidth={8} />
            {arcD && (
              <path
                d={arcD}
                fill="none"
                stroke={PHYS_COLORS.velocity}
                strokeWidth={8}
                strokeLinecap="round"
              />
            )}
            {/* Start / finish marker */}
            <circle cx={startPt.x} cy={startPt.y} r={7} fill={PHYS_COLORS.radius} />
            <text x={startPt.x} y={startPt.y - 18} textAnchor="middle" fill={PHYS_COLORS.radius} fontSize="15" fontWeight="800">
              Başlangıç / Bitiş
            </text>

            {/* Center timer */}
            <text x={cx} y={cy - 6} textAnchor="middle" fill={PHYS_COLORS.muted} fontSize="16" fontWeight="700">
              Geçen Süre
            </text>
            <text x={cx} y={cy + 30} textAnchor="middle" fill={PHYS_COLORS.text} fontSize="36" fontWeight="900">
              {showExample ? `${elapsedSec} s` : `${(sceneTime % 20).toFixed(1)} s`}
            </text>

            <OrbitBody x={dot.x} y={dot.y} radius={13} color={PHYS_COLORS.velocity} />
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <CueReveal visible={showT}>
            <FormulaBadge
              formula="T = 1 Tam Tur Süresi"
              accent={PHYS_COLORS.velocity}
              bg={PHYS_COLORS.velocitySoft}
              border={PHYS_COLORS.velocity}
            />
          </CueReveal>
          <CueReveal visible={showUnit}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-700">SI Birimi</span>
              <span className="px-4 py-1.5 rounded-xl bg-slate-100 text-[20px] font-black text-slate-900">
                saniye (s)
              </span>
            </div>
          </CueReveal>
          <CueReveal visible={showExample}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">
                Dönme Dolap Örneği
              </div>
              <div className="text-[22px] font-black text-slate-900 mt-1">
                1 tam tur = 20 s ⇒ T = 20 s
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 05: Frekans (f) */
export function Scene05Frekans(props: PreviewSceneProps) {
  const { sceneTime, progress, thumbnail } = props;
  const cx = 300;
  const cy = 220;
  const radius = 145;

  const showWindow = hasReachedCue(props, 'bir saniyede', 0.15);
  const showUnit = hasReachedCue(props, 'Hertz', 0.50);
  const showThree = hasReachedCue(props, 'üç tur', 0.68);
  const showResult = hasReachedCue(props, 'üç Hertz', 0.84);

  const countProg = cueProgress(props, 'üç tur', 0.68, 0.90, 2.2);
  const turnsDone = showThree ? Math.min(3, Math.floor(countProg * 3 + 0.15)) : Math.floor((sceneTime * 1.5) % 3);
  const angle = -Math.PI / 2 + (showThree ? countProg * 3 * Math.PI * 2 : sceneTime * 4.5);
  const dot = circlePoint(cx, cy, radius, angle);

  return (
    <PhysicsStage
      ariaLabel="Frekans kavramı ve 1 saniyede 3 tam tur animasyonu"
      title="Frekans (f)"
      tag="Birim: Hertz (Hz = s⁻¹)"
      caption="Frekans: Saniyedeki tur sayısı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 600 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={8} />
            <circle cx={cx} cy={cy} r={5} fill={PHYS_COLORS.text} />

            {/* 1-second window bar inside SVG */}
            {showWindow && (
              <g transform="translate(150, 385)">
                <rect x="0" y="0" width="300" height="24" rx="12" fill="#E2E8F0" />
                <rect
                  x="0"
                  y="0"
                  width={Math.max(16, Math.round(300 * (showThree ? countProg : clamp01(progress))))}
                  height="24"
                  rx="12"
                  fill={PHYS_COLORS.angular}
                />
                <text x="150" y="17" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
                  Zaman Penceresi: 1 saniye
                </text>
              </g>
            )}

            <text x={cx} y={cy - 10} textAnchor="middle" fill={PHYS_COLORS.muted} fontSize="16" fontWeight="700">
              Tamamlanan Tur
            </text>
            <text x={cx} y={cy + 30} textAnchor="middle" fill={PHYS_COLORS.angular} fontSize="42" fontWeight="900">
              {showResult ? 3 : Math.max(1, turnsDone)}
            </text>

            <OrbitBody x={dot.x} y={dot.y} radius={13} color={PHYS_COLORS.angular} />
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-violet-700">
              Tanım
            </div>
            <div className="text-[21px] font-extrabold text-slate-900 mt-1 leading-snug">
              1 saniyede atılan tam tur sayısıdır.
            </div>
          </div>

          <CueReveal visible={showUnit}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-700">Birim</span>
              <span className="px-4 py-1.5 rounded-xl bg-violet-50 border border-violet-200 text-[20px] font-black text-violet-900">
                Hz (s⁻¹)
              </span>
            </div>
          </CueReveal>

          <CueReveal visible={showResult}>
            <FormulaBadge
              formula="f = 3 Hz"
              accent={PHYS_COLORS.angular}
              bg={PHYS_COLORS.angularSoft}
              border={PHYS_COLORS.angular}
              sublabel="1 saniyede 3 tam tur"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 06: Periyot ve Frekans İlişkisi */
export function Scene06PeriyotFrekans(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const r = 105;

  const showSlowFast = hasReachedCue(props, 'birbirinin tersidir', 0.12);
  const showInverse = hasReachedCue(props, 'tur sayısı azalır', 0.42);
  const showFormula = hasReachedCue(props, 'çarpımı her zaman bire eşittir', 0.74);

  const slowDot = circlePoint(165, 165, r, -Math.PI / 2 + sceneTime * 1.1);
  const fastDot = circlePoint(165, 165, r, -Math.PI / 2 + sceneTime * 4.4);

  return (
    <PhysicsStage
      ariaLabel="Periyot ve frekans arasındaki ters orantı karşılaştırması"
      title="Periyot ve Frekans İlişkisi"
      tag="Ters Orantı"
      caption="T · f = 1"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        {/* Left: Slow circle (always visible at t=0) */}
        <div className="col-span-4 h-full rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-center min-h-0 overflow-hidden">
          <svg viewBox="0 0 330 330" className="w-full h-[250px]">
            <circle cx={165} cy={165} r={r} fill="none" stroke="#CBD5E1" strokeWidth={7} />
            <circle cx={165} cy={165} r={5} fill={PHYS_COLORS.text} />
            <text x={165} y={170} textAnchor="middle" fill={PHYS_COLORS.velocity} fontSize="22" fontWeight="900">
              Yavaş
            </text>
            <OrbitBody x={slowDot.x} y={slowDot.y} radius={12} color={PHYS_COLORS.velocity} />
          </svg>
          <div className="mt-2 text-center">
            <div className="text-[20px] font-black text-blue-700">T büyük (2 s)</div>
            <div className="text-[16px] font-bold text-slate-600">f küçük (0,5 Hz)</div>
          </div>
        </div>

        {/* Center: Formula & Inverse arrow */}
        <div className="col-span-4 flex flex-col items-center justify-center gap-4">
          <CueReveal visible={showSlowFast || true}>
            <div className="rounded-2xl bg-white border border-slate-200 px-5 py-4 text-center shadow-sm">
              <div className="text-[18px] font-extrabold text-slate-800">T ↑ ise f ↓</div>
              <div className="text-[18px] font-extrabold text-slate-800 mt-1">T ↓ ise f ↑</div>
            </div>
          </CueReveal>

          <CueReveal visible={showInverse}>
            <div className="text-[17px] font-bold text-slate-700 text-center px-3">
              T = 1 / f &nbsp;ve&nbsp; f = 1 / T
            </div>
          </CueReveal>

          <CueReveal visible={showFormula}>
            <FormulaBadge
              formula="T · f = 1"
              accent={PHYS_COLORS.text}
              bg="#ECFDF5"
              border={PHYS_COLORS.radius}
              sublabel="Çarpımları daima 1’dir"
            />
          </CueReveal>
        </div>

        {/* Right: Fast circle (before-after preview opacity-30 until cue) */}
        <div
          className="col-span-4 h-full rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-center min-h-0 overflow-hidden transition-opacity duration-500"
          style={{ opacity: showInverse ? 1 : 0.35 }}
        >
          <svg viewBox="0 0 330 330" className="w-full h-[250px]">
            <circle cx={165} cy={165} r={r} fill="none" stroke="#CBD5E1" strokeWidth={7} />
            <circle cx={165} cy={165} r={5} fill={PHYS_COLORS.text} />
            <text x={165} y={170} textAnchor="middle" fill={PHYS_COLORS.angular} fontSize="22" fontWeight="900">
              Hızlı
            </text>
            <OrbitBody x={fastDot.x} y={fastDot.y} radius={12} color={PHYS_COLORS.angular} />
          </svg>
          <div className="mt-2 text-center">
            <div className="text-[20px] font-black text-violet-700">T küçük (0,5 s)</div>
            <div className="text-[16px] font-bold text-slate-600">f büyük (2 Hz)</div>
          </div>
        </div>
      </div>
    </PhysicsStage>
  );
}
