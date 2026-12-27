'use client';

import React from 'react';
import {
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

/** SAHNE 19: Merkezcil Kuvvet Yeni Bir Kuvvet Değildir */
export function Scene19YeniKuvvetDegildir(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 240;
  const cy = 220;
  const radius = 140;

  const showTension = hasReachedCue(props, 'İp gerilmesi', 0.25);
  const showGravity = hasReachedCue(props, 'Yer çekimi', 0.45);
  const showOthers = hasReachedCue(props, 'Sürtünme veya elektriksel çekim', 0.65);
  const showResultant = hasReachedCue(props, 'net bileşkesidir', 0.82);

  // Pendulum-like / tilted circular angle so T and G combine cleanly toward center
  const angle = Math.PI / 4 + Number((Math.sin(sceneTime * 1.1) * 0.25).toFixed(3));
  const dot = circlePoint(cx, cy, radius, angle);
  const tEnd = circlePoint(dot.x, dot.y, -92, angle);

  return (
    <PhysicsStage
      ariaLabel="Merkezcil kuvvetin yeni bir kuvvet türü olmayıp mevcut kuvvetlerin net bileşkesi olması"
      title="Yeni Bir Kuvvet Değildir"
      tag="Kuvvetlerin Net Bileşkesi"
      caption="Merkezcil kuvvet = Net kuvvet"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        {/* Left: Real forces ONLY (no extra third F_m arrow!) */}
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 480 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={4} strokeDasharray="7 5" />
            {/* String */}
            <line x1={cx} y1={cy} x2={dot.x} y2={dot.y} stroke="#94A3B8" strokeWidth={3} />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />

            {/* Tension T (real force) */}
            {(showTension || true) && (
              <VectorArrow
                x1={dot.x}
                y1={dot.y}
                x2={tEnd.x}
                y2={tEnd.y}
                color={PHYS_COLORS.force}
                strokeWidth={4.5}
                label="T (İp)"
                labelDx={-34}
                labelDy={-16}
              />
            )}

            {/* Gravity G (real force) */}
            {showGravity && (
              <VectorArrow
                x1={dot.x}
                y1={dot.y}
                x2={dot.x}
                y2={dot.y + 72}
                color={PHYS_COLORS.weight}
                strokeWidth={4}
                label="G (Ağırlık)"
                labelDx={48}
                labelDy={8}
              />
            )}

            <OrbitBody x={dot.x} y={dot.y} radius={13} color={PHYS_COLORS.text} label="m" />
          </svg>
        </div>

        {/* Right: Real force sources + resultant meaning */}
        <div className="col-span-6 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4 shadow-sm">
            <div className="text-[19px] font-black text-rose-900">
              Serbest cisim diyagramında ayrıca “Fₘ” diye ekstra bir kuvvet çizilmez!
            </div>
          </div>

          <CueReveal visible={showOthers}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm grid grid-cols-2 gap-2.5 text-[16px] font-bold text-slate-800">
              <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">• İp Gerilmesi (T)</div>
              <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">• Yer Çekimi (G)</div>
              <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">• Sürtünme (fₛ)</div>
              <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">• Elektriksel Çekim</div>
            </div>
          </CueReveal>

          <CueReveal visible={showResultant}>
            <FormulaBadge
              formula="Fₘ = ΣFₘₑᵣₖₑₖ"
              accent={PHYS_COLORS.force}
              bg={PHYS_COLORS.forceSoft}
              border={PHYS_COLORS.force}
              sublabel="Mevcut kuvvetlerin merkeze yönelen net bileşkesi"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 20: Düşey Düzlemde Çembersel Hareket */
export function Scene20DuseyDuzlem(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 290;
  const cy = 220;
  const radius = 155;

  const showWeight = hasReachedCue(props, 'ağırlık kuvveti', 0.42);
  const showTension = hasReachedCue(props, 'gerilme kuvveti', 0.62);
  const showNet = hasReachedCue(props, 'merkezcil kuvveti oluşturur', 0.80);

  const angle = -Math.PI / 2 + sceneTime * 0.9;
  const dot = circlePoint(cx, cy, radius, angle);
  const tEnd = circlePoint(dot.x, dot.y, -75, angle);

  const points = [
    { lbl: 'A', a: -Math.PI / 2, dx: 0, dy: -20 },
    { lbl: 'B', a: 0, dx: 22, dy: 5 },
    { lbl: 'C', a: Math.PI / 4, dx: 20, dy: 16 },
    { lbl: 'D', a: Math.PI / 2, dx: 0, dy: 26 },
    { lbl: 'E', a: Math.PI, dx: -22, dy: 5 },
    { lbl: 'F', a: (-3 * Math.PI) / 4, dx: -20, dy: -14 },
  ];

  return (
    <PhysicsStage
      ariaLabel="Düşey düzlemde çembersel hareket ve A-F konumları"
      title="Düşey Düzlemde Çembersel Hareket"
      tag="A–F Konumları"
      caption="Merkezcil kuvvet = Kuvvetlerin net bileşkesi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 580 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <line x1={cx} y1={cy} x2={dot.x} y2={dot.y} stroke="#94A3B8" strokeWidth={3} />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />

            {/* Fixed position markers A..F */}
            {points.map((pt) => {
              const p = circlePoint(cx, cy, radius, pt.a);
              return (
                <g key={pt.lbl}>
                  <circle cx={p.x} cy={p.y} r={5} fill="#64748B" />
                  <text
                    x={p.x + pt.dx}
                    y={p.y + pt.dy}
                    textAnchor="middle"
                    fill={PHYS_COLORS.text}
                    fontSize="16"
                    fontWeight="900"
                  >
                    {pt.lbl}
                  </text>
                </g>
              );
            })}

            {/* Active forces on moving object only */}
            {showWeight && (
              <VectorArrow
                x1={dot.x}
                y1={dot.y}
                x2={dot.x}
                y2={dot.y + 68}
                color={PHYS_COLORS.weight}
                strokeWidth={4}
                label="G"
                labelDx={18}
                labelDy={6}
              />
            )}
            {showTension && (
              <VectorArrow
                x1={dot.x}
                y1={dot.y}
                x2={tEnd.x}
                y2={tEnd.y}
                color={PHYS_COLORS.force}
                strokeWidth={4.5}
                label="T"
                labelDx={-18}
                labelDy={-12}
              />
            )}

            <OrbitBody x={dot.x} y={dot.y} radius={12} color={PHYS_COLORS.text} />
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-700">
              Düşey Çember Modeli
            </div>
            <div className="text-[20px] font-extrabold text-slate-900 mt-1 leading-snug">
              İpe bağlı cisim düşey düzlemde dönerken iki temel kuvvet etki eder:
            </div>
          </div>

          <CueReveal visible={showWeight}>
            <div className="rounded-2xl bg-slate-50 border border-slate-300 p-4 flex items-center justify-between">
              <span className="text-[18px] font-extrabold text-slate-800">1. Ağırlık (G = mg)</span>
              <span className="text-[16px] font-bold text-slate-600">Daima aşağı ↓</span>
            </div>
          </CueReveal>

          <CueReveal visible={showTension}>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 flex items-center justify-between">
              <span className="text-[18px] font-extrabold text-rose-900">2. İp Gerilmesi (T)</span>
              <span className="text-[16px] font-bold text-rose-700">İp boyunca merkeze</span>
            </div>
          </CueReveal>

          <CueReveal visible={showNet}>
            <FormulaBadge
              formula="Fₘ = T ile G’nin merkeze bileşkesi"
              accent={PHYS_COLORS.force}
              bg="#FFFFFF"
              border={PHYS_COLORS.force}
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 21: Düşey Çemberin Üst Noktası (A) */
export function Scene21DuseyUstNokta(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const cx = 290;
  const cy = 260;
  const radius = 155;
  const ptA = circlePoint(cx, cy, radius, -Math.PI / 2);

  const showSameDir = hasReachedCue(props, 'aynı yönde', 0.28);
  const showSum = hasReachedCue(props, 'iki kuvvetin toplamına', 0.54);
  const showMinus = hasReachedCue(props, 'ağırlığın çıkarılmasıyla', 0.78);

  return (
    <PhysicsStage
      ariaLabel="Düşey çemberin en üst A noktasında ip gerilmesi ve ağırlık"
      title="En Üst Nokta (A Konumu)"
      tag="Minimum İp Gerilmesi"
      caption="Tₐ = mv²/r − mg"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 580 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <line x1={cx} y1={cy} x2={ptA.x} y2={ptA.y} stroke="#94A3B8" strokeWidth={3} strokeDasharray="6 4" />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />
            <text x={cx + 22} y={cy + 6} fill={PHYS_COLORS.muted} fontSize="16" fontWeight="800">
              Merkez O
            </text>

            {/* Both T_A and G point downward toward center */}
            <VectorArrow
              x1={ptA.x - 10}
              y1={ptA.y + 12}
              x2={ptA.x - 10}
              y2={ptA.y + 92}
              color={PHYS_COLORS.force}
              strokeWidth={4.5}
              label="Tₐ"
              labelDx={-28}
              labelDy={0}
            />
            <VectorArrow
              x1={ptA.x + 10}
              y1={ptA.y + 12}
              x2={ptA.x + 10}
              y2={ptA.y + 82}
              color={PHYS_COLORS.weight}
              strokeWidth={4.5}
              label="G"
              labelDx={26}
              labelDy={0}
            />

            <OrbitBody x={ptA.x} y={ptA.y} radius={14} color={PHYS_COLORS.text} label="A" />
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal visible={showSameDir || true}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-rose-700">
                A Noktasında Yönler
              </div>
              <div className="text-[20px] font-extrabold text-slate-900 mt-1">
                Tₐ ve G ikisi de aşağı (merkeze) doğrudur.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showSum}>
            <FormulaBadge
              formula="Fₘ = Tₐ + G"
              accent={PHYS_COLORS.text}
              bg="#F8FAFC"
              border={PHYS_COLORS.border}
            />
          </CueReveal>

          <CueReveal visible={showMinus}>
            <FormulaBadge
              formula="Tₐ = mv²/r − mg"
              accent={PHYS_COLORS.force}
              bg={PHYS_COLORS.forceSoft}
              border={PHYS_COLORS.force}
              sublabel="En üst noktada gerilme en küçük değerini alır"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 22: Düşey Çemberin Yan Noktaları (B ve E) */
export function Scene22DuseyYanNoktalar(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const cx = 290;
  const cy = 220;
  const radius = 150;
  const ptB = circlePoint(cx, cy, radius, 0);
  const ptE = circlePoint(cx, cy, radius, Math.PI);

  const showT = hasReachedCue(props, 'ip gerilmesi merkeze doğru', 0.14);
  const showG = hasReachedCue(props, 'Ağırlık ise aşağı yönlüdür', 0.34);
  const showPerp = hasReachedCue(props, 'merkez doğrultusuna dik', 0.54);
  const showE = hasReachedCue(props, 'B ve E noktalarında', 0.72);
  const showFormula = hasReachedCue(props, 'kütle çarpı hızın karesinin', 0.84);

  return (
    <PhysicsStage
      ariaLabel="Düşey çemberin B ve E yan noktalarında ip gerilmesi"
      title="Yan Noktalar (B ve E Konumları)"
      tag="Ağırlık Merkeze Dik"
      caption="Tᵦ = Tₑ = mv²/r"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 580 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <line x1={ptE.x} y1={cy} x2={ptB.x} y2={cy} stroke="#94A3B8" strokeWidth={2.5} strokeDasharray="6 5" />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />

            {/* Right point B */}
            {(showT || true) && (
              <VectorArrow
                x1={ptB.x - 14}
                y1={ptB.y}
                x2={ptB.x - 95}
                y2={ptB.y}
                color={PHYS_COLORS.force}
                strokeWidth={4.5}
                label="Tᵦ"
                labelDx={0}
                labelDy={-18}
              />
            )}
            {showG && (
              <VectorArrow
                x1={ptB.x}
                y1={ptB.y + 14}
                x2={ptB.x}
                y2={ptB.y + 88}
                color={PHYS_COLORS.weight}
                strokeWidth={4.5}
                label="G"
                labelDx={24}
                labelDy={0}
              />
            )}
            {showPerp && (
              <g>
                <rect x={ptB.x - 22} y={ptB.y} width={22} height={22} fill="none" stroke={PHYS_COLORS.angular} strokeWidth={2.5} />
                <text x={ptB.x - 42} y={ptB.y + 38} fill={PHYS_COLORS.angular} fontSize="15" fontWeight="900">
                  90°
                </text>
              </g>
            )}
            <OrbitBody x={ptB.x} y={ptB.y} radius={13} color={PHYS_COLORS.text} label="B" />

            {/* Left point E */}
            {showE && (
              <g>
                <VectorArrow
                  x1={ptE.x + 14}
                  y1={ptE.y}
                  x2={ptE.x + 95}
                  y2={ptE.y}
                  color={PHYS_COLORS.force}
                  strokeWidth={4.5}
                  label="Tₑ"
                  labelDx={0}
                  labelDy={-18}
                />
                <VectorArrow
                  x1={ptE.x}
                  y1={ptE.y + 14}
                  x2={ptE.x}
                  y2={ptE.y + 88}
                  color={PHYS_COLORS.weight}
                  strokeWidth={4.5}
                  label="G"
                  labelDx={-24}
                  labelDy={0}
                />
                <OrbitBody x={ptE.x} y={ptE.y} radius={13} color={PHYS_COLORS.text} label="E" />
              </g>
            )}
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-violet-700">
              Dik Doğrultu
            </div>
            <div className="text-[20px] font-extrabold text-slate-900 mt-1 leading-snug">
              G vektörü merkez doğrultusuna dik olduğu için merkezcil kuvvete katkı yapmaz.
            </div>
          </div>

          <CueReveal visible={showPerp}>
            <div className="rounded-2xl bg-violet-50 border border-violet-200 p-4 text-[18px] font-extrabold text-violet-900">
              T ⊥ G &nbsp;⇒&nbsp; Fₘ = T
            </div>
          </CueReveal>

          <CueReveal visible={showFormula}>
            <FormulaBadge
              formula="Tᵦ = Tₑ = mv² / r"
              accent={PHYS_COLORS.force}
              bg={PHYS_COLORS.forceSoft}
              border={PHYS_COLORS.force}
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 23: Düşey Çemberin Alt Noktası (D) */
export function Scene23DuseyAltNokta(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const cx = 290;
  const cy = 175;
  const radius = 150;
  const ptD = circlePoint(cx, cy, radius, Math.PI / 2);

  const showT = hasReachedCue(props, 'gerilmesi yukarı', 0.22);
  const showG = hasReachedCue(props, 'ağırlık ise aşağı', 0.36);
  const showDiff = hasReachedCue(props, 'gerilmeden ağırlığın çıkarılmasıyla', 0.54);
  const showTD = hasReachedCue(props, 'gerilme kuvveti', 0.72);
  const showMax = hasReachedCue(props, 'en büyük değerini alır', 0.86);

  return (
    <PhysicsStage
      ariaLabel="Düşey çemberin en alt D noktasında maksimum ip gerilmesi"
      title="En Alt Nokta (D Konumu)"
      tag="Maksimum İp Gerilmesi"
      caption="Tᴅ = mv²/r + mg"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 580 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <line x1={cx} y1={cy} x2={ptD.x} y2={ptD.y} stroke="#94A3B8" strokeWidth={3} strokeDasharray="6 4" />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />
            <text x={cx + 22} y={cy + 6} fill={PHYS_COLORS.muted} fontSize="16" fontWeight="800">
              Merkez O (Yukarı)
            </text>

            {(showT || true) && (
              <VectorArrow
                x1={ptD.x}
                y1={ptD.y - 14}
                x2={ptD.x}
                y2={ptD.y - 115}
                color={PHYS_COLORS.force}
                strokeWidth={5}
                label="Tᴅ"
                labelDx={-28}
                labelDy={0}
              />
            )}

            {showG && (
              <VectorArrow
                x1={ptD.x}
                y1={ptD.y + 14}
                x2={ptD.x}
                y2={ptD.y + 82}
                color={PHYS_COLORS.weight}
                strokeWidth={4.5}
                label="G"
                labelDx={24}
                labelDy={0}
              />
            )}

            <OrbitBody x={ptD.x} y={ptD.y} radius={14} color={PHYS_COLORS.text} label="D" />
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-3.5">
          <CueReveal visible={showDiff}>
            <FormulaBadge
              formula="Fₘ = Tᴅ − G"
              accent={PHYS_COLORS.text}
              bg="#F8FAFC"
              border={PHYS_COLORS.border}
            />
          </CueReveal>

          <CueReveal visible={showTD}>
            <FormulaBadge
              formula="Tᴅ = mv²/r + mg"
              accent={PHYS_COLORS.force}
              bg={PHYS_COLORS.forceSoft}
              border={PHYS_COLORS.force}
            />
          </CueReveal>

          <CueReveal visible={showMax}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm">
              <div className="text-[18px] font-black text-emerald-950">
                Karşılaştırma: Tᴅ &gt; Tᵦ = Tₑ &gt; Tₐ
              </div>
              <div className="text-[15px] font-bold text-slate-700 mt-1">
                En alt noktada ip gerilmesi en büyük değerine ulaşır.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 24: Ara Noktalarda Gerilme (C ve F) */
export function Scene24AraNoktalar(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const cx = 290;
  const cy = 220;
  const radius = 148;

  const showC = hasReachedCue(props, 'C noktasında', 0.34);
  const showPlus = hasReachedCue(props, 'eklenir', 0.48);
  const showF = hasReachedCue(props, 'F noktasında', 0.66);
  const showMinus = hasReachedCue(props, 'çıkarılır', 0.84);

  // Point C (lower right: 55 deg from downward vertical -> angle = PI/2 - 55deg = 35deg)
  const angleC = (35 * Math.PI) / 180;
  const ptC = circlePoint(cx, cy, radius, angleC);
  const tCEnd = circlePoint(ptC.x, ptC.y, -80, angleC);
  const gRadOut = circlePoint(ptC.x, ptC.y, 46, angleC);

  // Point F (upper left: -125 deg)
  const angleF = (-125 * Math.PI) / 180;
  const ptF = circlePoint(cx, cy, radius, angleF);
  const tFEnd = circlePoint(ptF.x, ptF.y, -70, angleF);

  return (
    <PhysicsStage
      ariaLabel="Düşey çemberin ara noktalarında ağırlık bileşeni ve ip gerilmesi"
      title="Ara Noktalarda İp Gerilmesi"
      tag="Bileşenlere Ayırma"
      caption="Alt bölge: + G cosθ | Üst bölge: − G cosθ"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 580 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />

            {/* Lower point C */}
            <line x1={cx} y1={cy} x2={ptC.x} y2={ptC.y} stroke="#94A3B8" strokeWidth={2.5} strokeDasharray="5 4" />
            <VectorArrow
              x1={ptC.x}
              y1={ptC.y}
              x2={tCEnd.x}
              y2={tCEnd.y}
              color={PHYS_COLORS.force}
              strokeWidth={4.5}
              label="T꜀"
              labelDx={-22}
              labelDy={-14}
            />
            <VectorArrow
              x1={ptC.x}
              y1={ptC.y}
              x2={ptC.x}
              y2={ptC.y + 72}
              color={PHYS_COLORS.weight}
              strokeWidth={3.5}
              label="G"
              labelDx={-20}
              labelDy={6}
            />
            {showC && (
              <VectorArrow
                x1={ptC.x}
                y1={ptC.y}
                x2={gRadOut.x}
                y2={gRadOut.y}
                color={PHYS_COLORS.angular}
                strokeWidth={3.5}
                dashed
                label="G cosθ"
                labelDx={42}
                labelDy={10}
              />
            )}
            <OrbitBody x={ptC.x} y={ptC.y} radius={12} color={PHYS_COLORS.text} label="C" />

            {/* Upper point F */}
            {showF && (
              <g>
                <line x1={cx} y1={cy} x2={ptF.x} y2={ptF.y} stroke="#94A3B8" strokeWidth={2.5} strokeDasharray="5 4" />
                <VectorArrow
                  x1={ptF.x}
                  y1={ptF.y}
                  x2={tFEnd.x}
                  y2={tFEnd.y}
                  color={PHYS_COLORS.force}
                  strokeWidth={4.5}
                  label="Tꜰ"
                  labelDx={26}
                  labelDy={-8}
                />
                <VectorArrow
                  x1={ptF.x}
                  y1={ptF.y}
                  x2={ptF.x}
                  y2={ptF.y + 72}
                  color={PHYS_COLORS.weight}
                  strokeWidth={3.5}
                  label="G"
                  labelDx={-20}
                  labelDy={8}
                />
                <OrbitBody x={ptF.x} y={ptF.y} radius={12} color={PHYS_COLORS.angular} label="F" />
              </g>
            )}
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-[18px] font-extrabold text-slate-900">
              Ağırlığın merkez doğrultusundaki bileşeni: <span className="text-violet-700">G · cosθ</span>
            </div>
          </div>

          <CueReveal visible={showPlus}>
            <FormulaBadge
              formula="T꜀ = mv²/r + G cosθ"
              accent={PHYS_COLORS.force}
              bg={PHYS_COLORS.forceSoft}
              border={PHYS_COLORS.force}
              sublabel="Alt bölge (C): Bileşen dışa doğru olduğu için eklenir"
            />
          </CueReveal>

          <CueReveal visible={showMinus}>
            <FormulaBadge
              formula="Tꜰ = mv²/r − G cosθ"
              accent={PHYS_COLORS.angular}
              bg={PHYS_COLORS.angularSoft}
              border={PHYS_COLORS.angular}
              sublabel="Üst bölge (F): Bileşen merkeze doğru olduğu için çıkarılır"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}
