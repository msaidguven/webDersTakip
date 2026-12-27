'use client';

import React from 'react';
import {
  clamp01,
  cueProgress,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  FormulaBadge,
  OrbitBody,
  PHYS_COLORS,
  PhysicsStage,
  VectorArrow,
  circlePoint,
} from './shared';

/** SAHNE 13: Açısal İvme (α) */
export function Scene13AcisalIvme(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 300;
  const cy = 220;
  const radius = 145;

  const showAlpha = hasReachedCue(props, 'açısal ivme oluşur', 0.22);
  const showUnit = hasReachedCue(props, 'radyan bölü saniye karedir', 0.56);
  const showZero = hasReachedCue(props, 'açısal ivme sıfırdır', 0.78);

  // When showZero is reached, switch to steady constant ω; before that, accelerating ω
  const angle = showZero
    ? -Math.PI / 2 + sceneTime * 1.4
    : -Math.PI / 2 + 0.35 * sceneTime * sceneTime + 0.6 * sceneTime;
  const dot = circlePoint(cx, cy, radius, angle);

  return (
    <PhysicsStage
      ariaLabel="Açısal ivme ve düzgün çembersel harekette sıfır olması"
      title="Açısal İvme (α)"
      tag="Birim: rad/s²"
      caption="α = Δω / Δt"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 600 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={6} />
            <VectorArrow
              x1={cx}
              y1={cy}
              x2={dot.x}
              y2={dot.y}
              color={PHYS_COLORS.radius}
              strokeWidth={4}
              label="r"
              labelDx={16}
              labelDy={-12}
            />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />
            <text x={cx} y={cy + 42} textAnchor="middle" fill={showZero ? PHYS_COLORS.radius : PHYS_COLORS.angular} fontSize="22" fontWeight="900">
              {showZero ? 'ω = sabit ⇒ α = 0' : 'ω artıyor ⇒ α ≠ 0'}
            </text>
            <OrbitBody x={dot.x} y={dot.y} radius={13} color={PHYS_COLORS.angular} />
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal visible={showAlpha}>
            <FormulaBadge
              formula="α = Δω / Δt"
              accent={PHYS_COLORS.angular}
              bg={PHYS_COLORS.angularSoft}
              border={PHYS_COLORS.angular}
              sublabel="Birim zamandaki açısal hız değişimi"
            />
          </CueReveal>

          <CueReveal visible={showUnit}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-700">SI Birimi</span>
              <span className="px-4 py-1.5 rounded-xl bg-violet-50 border border-violet-200 text-[20px] font-black text-violet-900">
                rad / s²
              </span>
            </div>
          </CueReveal>

          <CueReveal visible={showZero}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">
                Düzgün Çembersel Hareket
              </div>
              <div className="text-[21px] font-black text-slate-900 mt-1">
                ω sabit olduğu için α = 0’dır.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 14: Hız Yön Değiştirirse İvme Oluşur */
export function Scene14YonDegisimiIvme(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 200;
  const cy = 220;
  const radius = 135;

  const showTwo = hasReachedCue(props, 'hızlanması veya yavaşlaması', 0.10);
  const showDir = hasReachedCue(props, 'Yönü değişiyorsa', 0.42);
  const showAccel = hasReachedCue(props, 'cisim ivmelidir', 0.78);

  const a1 = -Math.PI / 2;
  const a2 = -Math.PI / 6;
  const p1 = circlePoint(cx, cy, radius, a1);
  const p2 = circlePoint(cx, cy, radius, a2);
  const v1End = circlePoint(p1.x, p1.y, 76, a1 + Math.PI / 2);
  const v2End = circlePoint(p2.x, p2.y, 76, a2 + Math.PI / 2);

  // Moving dot showing continuous direction change
  const liveA = -Math.PI / 2 + sceneTime * 0.9;
  const liveP = circlePoint(cx, cy, radius, liveA);
  const liveV = circlePoint(liveP.x, liveP.y, 65, liveA + Math.PI / 2);

  return (
    <PhysicsStage
      ariaLabel="Hız büyüklüğü sabitken yön değişiminin ivme oluşturması"
      title="Yön Değişimi İvme Oluşturur"
      tag="a⃗ = Δv⃗ / Δt"
      caption="Yön değişimi = İvme"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        {/* Left: Orbit + v1, v2 */}
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 420 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <circle cx={cx} cy={cy} r={5} fill={PHYS_COLORS.text} />

            {(showTwo || true) && (
              <g>
                <VectorArrow
                  x1={p1.x}
                  y1={p1.y}
                  x2={v1End.x}
                  y2={v1End.y}
                  color={PHYS_COLORS.velocity}
                  strokeWidth={4}
                  label="v₁"
                  labelDx={12}
                  labelDy={-16}
                />
                <circle cx={p1.x} cy={p1.y} r={6} fill={PHYS_COLORS.velocity} />

                <VectorArrow
                  x1={p2.x}
                  y1={p2.y}
                  x2={v2End.x}
                  y2={v2End.y}
                  color={PHYS_COLORS.angular}
                  strokeWidth={4}
                  label="v₂"
                  labelDx={22}
                  labelDy={10}
                />
                <circle cx={p2.x} cy={p2.y} r={6} fill={PHYS_COLORS.angular} />
              </g>
            )}

            <VectorArrow
              x1={liveP.x}
              y1={liveP.y}
              x2={liveV.x}
              y2={liveV.y}
              color={PHYS_COLORS.velocity}
              strokeWidth={3}
              opacity={0.55}
            />
            <OrbitBody x={liveP.x} y={liveP.y} radius={10} color={PHYS_COLORS.text} />
          </svg>
        </div>

        {/* Right: Vector difference triangle + conclusion */}
        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal visible={showDir}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex items-center justify-center">
              <svg viewBox="0 0 380 180" className="w-full h-[160px]">
                <text x="190" y="24" textAnchor="middle" fill={PHYS_COLORS.text} fontSize="17" fontWeight="800">
                  Vektörel Fark: Δv⃗ = v⃗₂ − v⃗₁
                </text>
                {/* Origin O */}
                <VectorArrow x1={120} y1={70} x2={240} y2={70} color={PHYS_COLORS.velocity} strokeWidth={4} label="v₁" labelDy={-14} />
                <VectorArrow x1={120} y1={70} x2={224} y2={130} color={PHYS_COLORS.angular} strokeWidth={4} label="v₂" labelDx={-14} labelDy={18} />
                <VectorArrow x1={240} y1={70} x2={224} y2={130} color={PHYS_COLORS.accel} strokeWidth={4.5} label="Δv⃗" labelDx={28} labelDy={4} />
              </svg>
            </div>
          </CueReveal>

          <CueReveal visible={showAccel}>
            <FormulaBadge
              formula="Δv⃗ ≠ 0 ⇒ a⃗ ≠ 0"
              accent={PHYS_COLORS.accel}
              bg={PHYS_COLORS.accelSoft}
              border={PHYS_COLORS.accel}
              sublabel="Sürat sabit olsa da yön değişimi ivme doğurur!"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 15: Merkezcil İvme (aₘ) */
export function Scene15MerkezcilIvme(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 300;
  const cy = 220;
  const radius = 150;

  const showOrange = hasReachedCue(props, 'merkezcil ivme denir', 0.22);
  const showCenter = hasReachedCue(props, 'çemberin merkezine yönelir', 0.42);
  const showV2R = hasReachedCue(props, 'v kare bölü r', 0.65);
  const showW2R = hasReachedCue(props, 'omega kare çarpı r', 0.84);

  const angle = -Math.PI / 4 + sceneTime * 0.95;
  const dot = circlePoint(cx, cy, radius, angle);
  const vEnd = circlePoint(dot.x, dot.y, 82, angle + Math.PI / 2);
  const aEnd = circlePoint(dot.x, dot.y, -85, angle); // points inward toward center

  return (
    <PhysicsStage
      ariaLabel="Daima çemberin merkezine yönelen merkezcil ivme vektörü"
      title="Merkezcil İvme (aₘ)"
      tag="Daima Merkeze Doğru"
      caption="a = v²/r = ω²r"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 600 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <circle cx={cx} cy={cy} r={7} fill={PHYS_COLORS.text} />
            <text x={cx} y={cy + 26} textAnchor="middle" fill={PHYS_COLORS.muted} fontSize="15" fontWeight="800">
              Merkez
            </text>

            <VectorArrow
              x1={dot.x}
              y1={dot.y}
              x2={vEnd.x}
              y2={vEnd.y}
              color={PHYS_COLORS.velocity}
              strokeWidth={4}
              label="v⃗"
              labelDx={16}
              labelDy={-12}
            />

            {(showOrange || showCenter) && (
              <VectorArrow
                x1={dot.x}
                y1={dot.y}
                x2={aEnd.x}
                y2={aEnd.y}
                color={PHYS_COLORS.accel}
                strokeWidth={5}
                label="aₘ"
                labelDx={-18}
                labelDy={-14}
              />
            )}

            <OrbitBody x={dot.x} y={dot.y} radius={12} color={PHYS_COLORS.text} />
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-orange-700">
              Yön Kuralı
            </div>
            <div className="text-[21px] font-extrabold text-slate-900 mt-1 leading-snug">
              aₘ vektörü hız vektörüne dik ve daima merkeze yöneliktir.
            </div>
          </div>

          <CueReveal visible={showV2R}>
            <FormulaBadge
              formula="a = v² / r"
              accent={PHYS_COLORS.accel}
              bg={PHYS_COLORS.accelSoft}
              border={PHYS_COLORS.accel}
            />
          </CueReveal>

          <CueReveal visible={showW2R}>
            <FormulaBadge
              formula="a = ω² · r"
              accent={PHYS_COLORS.angular}
              bg={PHYS_COLORS.angularSoft}
              border={PHYS_COLORS.angular}
              sublabel="v = ω · r yazılırsa"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 16: Frekans ve Merkezcil İvme İlişkisi */
export function Scene16FrekansMerkezcilIvme(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 240;
  const cy = 220;
  const radius = 135;

  const showOmegaSub = hasReachedCue(props, 'açısal hız bağıntısını', 0.25);
  const showFormula = hasReachedCue(props, 'dört pi kare', 0.50);
  const showIncrease = hasReachedCue(props, 'Frekans arttıkça', 0.72);

  const incProg = cueProgress(props, 'Frekans arttıkça', 0.72, 0.96, 2.2);
  const fVal = showIncrease ? 1 + incProg * 2 : 1; // 1 Hz -> 3 Hz
  const speed = 1.2 * fVal;
  const angle = -Math.PI / 2 + sceneTime * speed;
  const dot = circlePoint(cx, cy, radius, angle);
  const accelLen = 45 + (fVal - 1) * 32;
  const aEnd = circlePoint(dot.x, dot.y, -accelLen, angle);

  return (
    <PhysicsStage
      ariaLabel="Frekans arttıkça merkezcil ivmenin karesel olarak artması"
      title="Frekans ve Merkezcil İvme"
      tag="a = 4π²f²r"
      caption="a = 4π²f²r"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 480 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />
            <VectorArrow
              x1={dot.x}
              y1={dot.y}
              x2={aEnd.x}
              y2={aEnd.y}
              color={PHYS_COLORS.accel}
              strokeWidth={5}
              label="aₘ"
              labelDx={28}
              labelDy={-6}
            />
            <OrbitBody x={dot.x} y={dot.y} radius={12} color={PHYS_COLORS.angular} />

            {/* Live frequency readout */}
            <text x={cx} y={405} textAnchor="middle" fill={PHYS_COLORS.text} fontSize="20" fontWeight="900">
              f = {fVal.toFixed(1)} Hz &nbsp;|&nbsp; a ∝ f²
            </text>
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal visible={showOmegaSub}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm text-[19px] font-bold text-slate-800">
              ω = <span className="text-violet-700 font-black">2πf</span> &nbsp;⇒&nbsp; a = (2πf)² · r
            </div>
          </CueReveal>

          <CueReveal visible={showFormula}>
            <FormulaBadge
              formula="a = 4π²f²r"
              accent={PHYS_COLORS.accel}
              bg={PHYS_COLORS.accelSoft}
              border={PHYS_COLORS.accel}
            />
          </CueReveal>

          <CueReveal visible={showIncrease}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="flex justify-between text-[16px] font-extrabold text-slate-800 mb-2">
                <span>Merkezcil İvme Büyüklüğü</span>
                <span className="text-orange-700">f² ile orantılı</span>
              </div>
              <div className="w-full h-5 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                <div
                  className="h-full rounded-full bg-orange-600 transition-all duration-200"
                  style={{ width: `${Math.round(clamp01((fVal * fVal) / 9) * 100)}%` }}
                />
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 17: Merkezcil Kuvvet (Fₘ) */
export function Scene17MerkezcilKuvvet(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 300;
  const cy = 220;
  const radius = 150;

  const showAccel = hasReachedCue(props, 'ivmeli hareket yapıyorsa', 0.14);
  const showNewton = hasReachedCue(props, 'kütle ile ivmenin çarpımına', 0.45);
  const showForce = hasReachedCue(props, 'merkezcil kuvvet', 0.78);

  const angle = -Math.PI / 2 + sceneTime * 0.95;
  const dot = circlePoint(cx, cy, radius, angle);
  const vEnd = circlePoint(dot.x, dot.y, 78, angle + Math.PI / 2);
  const fEnd = circlePoint(dot.x, dot.y, -95, angle);

  return (
    <PhysicsStage
      ariaLabel="Merkezcil kuvvet vektörünün daima merkeze yönelmesi"
      title="Merkezcil Kuvvet (Fₘ)"
      tag="Newton'ın 2. Yasası"
      caption="Fₘ = m · a"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 600 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <circle cx={cx} cy={cy} r={7} fill={PHYS_COLORS.text} />

            <VectorArrow
              x1={dot.x}
              y1={dot.y}
              x2={vEnd.x}
              y2={vEnd.y}
              color={PHYS_COLORS.velocity}
              strokeWidth={4}
              label="v⃗"
              labelDx={16}
              labelDy={-12}
            />

            {(showAccel || showForce) && (
              <VectorArrow
                x1={dot.x}
                y1={dot.y}
                x2={fEnd.x}
                y2={fEnd.y}
                color={showForce ? PHYS_COLORS.force : PHYS_COLORS.accel}
                strokeWidth={5}
                label={showForce ? 'Fₘ' : 'aₘ'}
                labelDx={-18}
                labelDy={-14}
              />
            )}

            <OrbitBody x={dot.x} y={dot.y} radius={13} color={PHYS_COLORS.text} label="m" />
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-rose-700">
              Dinamik Temel
            </div>
            <div className="text-[21px] font-extrabold text-slate-900 mt-1 leading-snug">
              İvme varsa net kuvvet sıfır olamaz; net kuvvet ivme ile aynı yöndedir.
            </div>
          </div>

          <CueReveal visible={showNewton}>
            <FormulaBadge
              formula="Fₙₑₜ = m · a"
              accent={PHYS_COLORS.text}
              bg="#F8FAFC"
              border={PHYS_COLORS.border}
            />
          </CueReveal>

          <CueReveal visible={showForce}>
            <FormulaBadge
              formula="Fₘ = m · aₘ"
              accent={PHYS_COLORS.force}
              bg={PHYS_COLORS.forceSoft}
              border={PHYS_COLORS.force}
              sublabel="Daima çemberin merkezine yönelir"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 18: Merkezcil Kuvvet Formülleri */
export function Scene18MerkezcilKuvvetFormulleri(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 240;
  const cy = 220;
  const radius = 135;

  const showFma = hasReachedCue(props, 'Newton’ın ikinci yasasını', 0.12);
  const showV2R = hasReachedCue(props, 'hızın karesinin yarıçapa oranını', 0.35);
  const showFmv2r = hasReachedCue(props, 'kütle çarpı hızın karesi', 0.56);
  const showFmw2r = hasReachedCue(props, 'omega kare çarpı yarıçap', 0.78);

  const angle = -Math.PI / 3 + sceneTime * 0.9;
  const dot = circlePoint(cx, cy, radius, angle);
  const fEnd = circlePoint(dot.x, dot.y, -90, angle);

  return (
    <PhysicsStage
      ariaLabel="Merkezcil kuvvetin çizgisel hız ve açısal hız formülleri"
      title="Merkezcil Kuvvet Formülleri"
      tag="Matematiksel Modeller"
      caption="Fₘ = mv²/r = mω²r"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-5 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 480 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <circle cx={cx} cy={cy} r={7} fill={PHYS_COLORS.text} />
            <VectorArrow
              x1={dot.x}
              y1={dot.y}
              x2={fEnd.x}
              y2={fEnd.y}
              color={PHYS_COLORS.force}
              strokeWidth={5}
              label="Fₘ"
              labelDx={18}
              labelDy={-12}
            />
            <OrbitBody x={dot.x} y={dot.y} radius={13} color={PHYS_COLORS.text} label="m" />
          </svg>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3.5">
          <CueReveal visible={showFma || true}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-700">1. Adım</span>
              <span className="text-[24px] font-black text-slate-900">Fₘ = m · a</span>
            </div>
          </CueReveal>

          <CueReveal visible={showV2R}>
            <div className="rounded-2xl bg-orange-50 border border-orange-200 p-4 shadow-sm flex items-center justify-between">
              <span className="text-[18px] font-bold text-orange-900">a = v²/r yazılırsa</span>
              <span className="text-[22px] font-black text-orange-800">Fₘ = m · (v²/r)</span>
            </div>
          </CueReveal>

          <CueReveal visible={showFmv2r}>
            <FormulaBadge
              formula="Fₘ = mv² / r"
              accent={PHYS_COLORS.force}
              bg={PHYS_COLORS.forceSoft}
              border={PHYS_COLORS.force}
            />
          </CueReveal>

          <CueReveal visible={showFmw2r}>
            <FormulaBadge
              formula="Fₘ = mω²r"
              accent={PHYS_COLORS.angular}
              bg={PHYS_COLORS.angularSoft}
              border={PHYS_COLORS.angular}
              sublabel="v = ωr yerine yazılırsa"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}
