'use client';

import React from 'react';
import {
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
  VectorArrow,
  arcPath,
  circlePoint,
  sectorPath,
} from './shared';

/** SAHNE 07: Yarıçap ve Konum Vektörü (r) */
export function Scene07YaricapVektoru(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 310;
  const cy = 220;
  const radius = 155;
  const angle = -Math.PI / 3 + sceneTime * 0.95;
  const dot = circlePoint(cx, cy, radius, angle);

  const showArrow = hasReachedCue(props, 'yörünge merkezinden cisme doğru', 0.12);
  const showName = hasReachedCue(props, 'yarıçap vektörü', 0.45);
  const showSymbol = hasReachedCue(props, 'r sembolüyle', 0.72);

  return (
    <PhysicsStage
      ariaLabel="Merkezden hareketli cisme uzanan yeşil yarıçap konum vektörü"
      title="Yarıçap ve Konum Vektörü"
      tag="Konum Vektörü: r⃗"
      caption="Konum vektörü: r"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 620 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} strokeDasharray="8 6" />
            <circle cx={cx} cy={cy} r={7} fill={PHYS_COLORS.text} />
            <text x={cx - 18} y={cy + 24} fill={PHYS_COLORS.text} fontSize="17" fontWeight="800">
              O
            </text>

            {(showArrow || true) && (
              <VectorArrow
                x1={cx}
                y1={cy}
                x2={dot.x}
                y2={dot.y}
                color={PHYS_COLORS.radius}
                strokeWidth={4.5}
                label={showSymbol ? 'r⃗' : undefined}
                labelDx={18}
                labelDy={-14}
              />
            )}

            <OrbitBody x={dot.x} y={dot.y} radius={13} color={PHYS_COLORS.radius} />
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-700">
              Yön ve Başlangıç
            </div>
            <div className="text-[21px] font-extrabold text-slate-900 mt-1 leading-snug">
              Daima çember merkezinden cisme doğru çizilir.
            </div>
          </div>

          <CueReveal visible={showName}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 shadow-sm">
              <div className="text-[18px] font-extrabold text-emerald-900">
                Yarıçap Vektörü = Konum Vektörü
              </div>
              <div className="text-[15px] font-semibold text-slate-700 mt-1">
                Büyüklüğü sabit (R), yönü cisimle birlikte sürekli döner.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showSymbol}>
            <FormulaBadge
              formula="r⃗ (metre)"
              accent={PHYS_COLORS.radius}
              bg={PHYS_COLORS.radiusSoft}
              border={PHYS_COLORS.radius}
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 08: Çizgisel Sürat (v) */
export function Scene08CizgiselSurat(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 300;
  const cy = 220;
  const radius = 145;

  const showArc = hasReachedCue(props, 'birim zamanda aldığı yay uzunluğuna', 0.14);
  const showScalar = hasReachedCue(props, 'skaler bir büyüklüktür', 0.34);
  const showCircum = hasReachedCue(props, 'iki pi r kadardır', 0.52);
  const showPeriodFormula = hasReachedCue(props, 'iki pi r bölü T', 0.72);
  const showFreqFormula = hasReachedCue(props, 'iki pi r çarpı f', 0.86);

  const sweep = showCircum ? Math.PI * 2 : 0.4 + ((sceneTime * 0.9) % (Math.PI * 1.8));
  const startA = -Math.PI / 2;
  const endA = startA + sweep;
  const dot = circlePoint(cx, cy, radius, endA);
  const arcD = arcPath(cx, cy, radius, startA, Math.min(endA, startA + Math.PI * 1.995));

  return (
    <PhysicsStage
      ariaLabel="Çizgisel sürat ve çember çevresi formülü türetimi"
      title="Çizgisel Sürat (v)"
      tag="Skaler Büyüklük"
      caption="v = 2πr / T = 2πrf"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 600 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#E2E8F0" strokeWidth={8} />
            {showArc && arcD && (
              <path
                d={arcD}
                fill="none"
                stroke={PHYS_COLORS.velocity}
                strokeWidth={9}
                strokeLinecap="round"
              />
            )}
            <line x1={cx} y1={cy} x2={dot.x} y2={dot.y} stroke={PHYS_COLORS.radius} strokeWidth={3} strokeDasharray="5 4" />
            <circle cx={cx} cy={cy} r={5} fill={PHYS_COLORS.text} />

            <text x={cx} y={cy + 8} textAnchor="middle" fill={PHYS_COLORS.velocity} fontSize="22" fontWeight="900">
              {showCircum ? 'Çevre = 2πr' : 'Yay uzunluğu (Δs)'}
            </text>
            <OrbitBody x={dot.x} y={dot.y} radius={12} color={PHYS_COLORS.velocity} />
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-3.5">
          <CueReveal visible={showScalar}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-blue-700">
                Skaler Nicelik
              </div>
              <div className="text-[20px] font-extrabold text-slate-900 mt-0.5">
                v = Alınan Yay Uzunluğu / Geçen Süre
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showCircum}>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-[18px] font-bold text-slate-800">
              1 tam turda alınan yol = <span className="text-blue-700 font-black">2πr</span>, süre = <span className="text-emerald-700 font-black">T</span>
            </div>
          </CueReveal>

          <CueReveal visible={showPeriodFormula}>
            <FormulaBadge
              formula="v = 2πr / T"
              accent={PHYS_COLORS.velocity}
              bg={PHYS_COLORS.velocitySoft}
              border={PHYS_COLORS.velocity}
            />
          </CueReveal>

          <CueReveal visible={showFreqFormula}>
            <FormulaBadge
              formula="v = 2πrf"
              accent={PHYS_COLORS.angular}
              bg={PHYS_COLORS.angularSoft}
              border={PHYS_COLORS.angular}
              sublabel="1/T = f yerine yazılırsa"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 09: Çizgisel Hız ve Teğet */
export function Scene09CizgiselHizTeget(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 310;
  const cy = 220;
  const radius = 150;

  const showTangent = hasReachedCue(props, 'her an teğet', 0.12);
  const showConstLen = hasReachedCue(props, 'büyüklüğü sabit kalabilir', 0.44);
  const showDirChange = hasReachedCue(props, 'yönü sürekli değiştiği', 0.72);

  const angle = 0 + sceneTime * 0.9;
  const dot = circlePoint(cx, cy, radius, angle);
  const tangAngle = angle + Math.PI / 2;
  const vEnd = circlePoint(dot.x, dot.y, 92, tangAngle);
  const tLine1 = circlePoint(dot.x, dot.y, 125, tangAngle);
  const tLine2 = circlePoint(dot.x, dot.y, -110, tangAngle);

  return (
    <PhysicsStage
      ariaLabel="Çizgisel hız vektörünün yörüngeye teğet olması"
      title="Çizgisel Hız ve Teğet"
      tag="Daima Yörüngeye Teğet"
      caption="Çizgisel hız daima teğettir"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-7 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 620 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            {/* Radius line */}
            <line x1={cx} y1={cy} x2={dot.x} y2={dot.y} stroke={PHYS_COLORS.radius} strokeWidth={3} />
            {/* Tangent guide line */}
            {(showTangent || true) && (
              <line
                x1={tLine2.x}
                y1={tLine2.y}
                x2={tLine1.x}
                y2={tLine1.y}
                stroke="#94A3B8"
                strokeWidth={2}
                strokeDasharray="6 5"
              />
            )}
            <circle cx={cx} cy={cy} r={5} fill={PHYS_COLORS.text} />

            {/* 90-degree perpendicular indicator */}
            <text x={cx + (dot.x - cx) * 0.5} y={cy + (dot.y - cy) * 0.5 - 10} fill={PHYS_COLORS.radius} fontSize="15" fontWeight="800">
              r ⊥ v⃗
            </text>

            <VectorArrow
              x1={dot.x}
              y1={dot.y}
              x2={vEnd.x}
              y2={vEnd.y}
              color={PHYS_COLORS.velocity}
              strokeWidth={4.5}
              label="v⃗"
              labelDx={16}
              labelDy={-14}
            />
            <OrbitBody x={dot.x} y={dot.y} radius={12} color={PHYS_COLORS.text} />
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-blue-700">
              Geometrik Özellik
            </div>
            <div className="text-[21px] font-extrabold text-slate-900 mt-1 leading-snug">
              Hız vektörü her an yarıçap vektörüne dik ve yörüngeye teğettir.
            </div>
          </div>

          <CueReveal visible={showConstLen}>
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-4 shadow-sm">
              <div className="text-[18px] font-black text-blue-900">Ok Uzunluğu Sabit (|v⃗| = sabit)</div>
            </div>
          </CueReveal>

          <CueReveal visible={showDirChange}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[18px] font-black text-amber-950">Yön Sürekli Değişir ⇒ v⃗ ≠ sabit</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 10: Sürat ve Hız Farkı */
export function Scene10SuratHizFarki(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 195;
  const cy = 195;
  const radius = 120;

  const showScalar = hasReachedCue(props, 'skaler bir niceliktir', 0.28);
  const showVector = hasReachedCue(props, 'vektörel bir niceliktir', 0.56);
  const showDir = hasReachedCue(props, 'yönü değişir', 0.78);

  const a1 = -Math.PI / 2 + sceneTime * 0.6;
  const a2 = a1 + Math.PI * 0.75;
  const p1 = circlePoint(cx, cy, radius, a1);
  const v1 = circlePoint(p1.x, p1.y, 70, a1 + Math.PI / 2);
  const p2 = circlePoint(cx, cy, radius, a2);
  const v2 = circlePoint(p2.x, p2.y, 70, a2 + Math.PI / 2);

  return (
    <PhysicsStage
      ariaLabel="Çizgisel sürat ile çizgisel hız farkı"
      title="Sürat ve Hız Farkı"
      tag="Skaler vs Vektörel"
      caption="Sürat = Büyüklük | Hız = Büyüklük + Yön"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        {/* Left: Two positions on circle */}
        <div className="col-span-5 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 390 390" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <circle cx={cx} cy={cy} r={5} fill={PHYS_COLORS.text} />

            <VectorArrow
              x1={p1.x}
              y1={p1.y}
              x2={v1.x}
              y2={v1.y}
              color={PHYS_COLORS.velocity}
              strokeWidth={4}
              label="v₁"
              labelDx={16}
              labelDy={-12}
            />
            <OrbitBody x={p1.x} y={p1.y} radius={10} color={PHYS_COLORS.velocity} />

            {showDir && (
              <g>
                <VectorArrow
                  x1={p2.x}
                  y1={p2.y}
                  x2={v2.x}
                  y2={v2.y}
                  color={PHYS_COLORS.angular}
                  strokeWidth={4}
                  label="v₂"
                  labelDx={-16}
                  labelDy={14}
                />
                <OrbitBody x={p2.x} y={p2.y} radius={10} color={PHYS_COLORS.angular} />
              </g>
            )}
          </svg>
        </div>

        {/* Right: Scalar vs Vector comparison */}
        <div className="col-span-7 flex flex-col justify-center gap-4">
          <CueReveal visible={showScalar || true}>
            <div className="rounded-2xl bg-white border-2 border-emerald-500 p-5 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-700">
                  Çizgisel Sürat (Skaler)
                </div>
                <div className="text-[22px] font-black text-slate-900 mt-1">
                  Yalnızca büyüklük vardır.
                </div>
                <div className="text-[16px] font-semibold text-slate-600 mt-0.5">
                  Düzgün çembersel harekette sabittir.
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[22px] font-black text-emerald-800 shrink-0">
                10 m/s
              </div>
            </div>
          </CueReveal>

          <div
            className="transition-opacity duration-500"
            style={{ opacity: showVector ? 1 : 0.35 }}
          >
            <div className="rounded-2xl bg-white border-2 border-blue-600 p-5 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[14px] font-extrabold uppercase tracking-wider text-blue-700">
                  Çizgisel Hız (Vektörel)
                </div>
                <div className="text-[22px] font-black text-slate-900 mt-1">
                  Büyüklük + Yön içerir.
                </div>
                <div className="text-[16px] font-semibold text-slate-600 mt-0.5">
                  Yön değiştiği için sürekli değişir.
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-blue-50 border border-blue-200 text-[22px] font-black text-blue-800 shrink-0">
                v₁ ≠ v₂
              </div>
            </div>
          </div>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 11: Açısal Hız (ω) */
export function Scene11AcisalHiz(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 300;
  const cy = 220;
  const radius = 150;

  const showSweep = hasReachedCue(props, 'taradığı açıya', 0.14);
  const showOmega = hasReachedCue(props, 'omega sembolüyle', 0.35);
  const showTwoPi = hasReachedCue(props, 'iki pi radyan', 0.62);
  const showFormula = hasReachedCue(props, 'iki pi bölü T', 0.78);

  const startA = -Math.PI / 2;
  const sweepA = showTwoPi ? Math.PI * 1.995 : 0.4 + ((sceneTime * 1.1) % (Math.PI * 1.6));
  const endA = startA + sweepA;
  const dot = circlePoint(cx, cy, radius, endA);
  const sectorD = sectorPath(cx, cy, radius, startA, endA);

  return (
    <PhysicsStage
      ariaLabel="Açısal hız ve yarıçap vektörünün taradığı açı"
      title="Açısal Hız (ω)"
      tag="Birim: rad/s"
      caption="ω = 2π/T = 2πf"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 600 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            {showSweep && sectorD && (
              <path d={sectorD} fill={PHYS_COLORS.angular} opacity={0.18} />
            )}
            {/* Reference start line */}
            <line
              x1={cx}
              y1={cy}
              x2={cx}
              y2={cy - radius}
              stroke="#94A3B8"
              strokeWidth={2}
              strokeDasharray="6 4"
            />
            <VectorArrow
              x1={cx}
              y1={cy}
              x2={dot.x}
              y2={dot.y}
              color={PHYS_COLORS.radius}
              strokeWidth={4}
              label="r"
              labelDx={16}
              labelDy={-10}
            />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />
            <text x={cx + 36} y={cy - 24} fill={PHYS_COLORS.angular} fontSize="22" fontWeight="900">
              {showTwoPi ? '2π rad' : 'θ (rad)'}
            </text>
            <OrbitBody x={dot.x} y={dot.y} radius={12} color={PHYS_COLORS.angular} />
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal visible={showOmega}>
            <FormulaBadge
              formula="ω = Δθ / Δt"
              accent={PHYS_COLORS.angular}
              bg={PHYS_COLORS.angularSoft}
              border={PHYS_COLORS.angular}
              sublabel="Birimi: radyan / saniye (rad/s)"
            />
          </CueReveal>

          <CueReveal visible={showTwoPi}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm text-[18px] font-bold text-slate-800">
              1 tam tur = <span className="text-violet-700 font-black">360° = 2π radyan</span>
            </div>
          </CueReveal>

          <CueReveal visible={showFormula}>
            <FormulaBadge
              formula="ω = 2π / T = 2πf"
              accent={PHYS_COLORS.text}
              bg="#FFFFFF"
              border={PHYS_COLORS.angular}
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 12: Çizgisel ve Açısal Hız İlişkisi */
export function Scene12CizgiselAcisalIliski(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 220;
  const cy = 220;
  const rInner = 80;
  const rOuter = 155;

  const showTwo = hasReachedCue(props, 'önemli bir ilişki', 0.10);
  const showFormula = hasReachedCue(props, 'v eşittir omega çarpı r', 0.48);
  const showBigger = hasReachedCue(props, 'yarıçapı büyük olanın', 0.72);

  const angle = -Math.PI / 2 + sceneTime * 1.1;
  const pIn = circlePoint(cx, cy, rInner, angle);
  const pOut = circlePoint(cx, cy, rOuter, angle);
  const vIn = circlePoint(pIn.x, pIn.y, 44, angle + Math.PI / 2);
  const vOut = circlePoint(pOut.x, pOut.y, 88, angle + Math.PI / 2);

  return (
    <PhysicsStage
      ariaLabel="Aynı açısal hızla dönen iki noktada çizgisel süratin yarıçapla orantılı olması"
      title="Çizgisel ve Açısal Hız İlişkisi"
      tag="v = ω · r"
      caption="v = ω · r"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Left: Concentric orbits */}
        <div className="col-span-6 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 440 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={rOuter} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <circle cx={cx} cy={cy} r={rInner} fill="none" stroke="#CBD5E1" strokeWidth={4} strokeDasharray="6 5" />
            <line x1={cx} y1={cy} x2={pOut.x} y2={pOut.y} stroke={PHYS_COLORS.radius} strokeWidth={3} />
            <circle cx={cx} cy={cy} r={5} fill={PHYS_COLORS.text} />

            {/* Same angular speed ω */}
            <VectorArrow
              x1={pIn.x}
              y1={pIn.y}
              x2={vIn.x}
              y2={vIn.y}
              color={PHYS_COLORS.velocity}
              strokeWidth={3.5}
              label="v₁"
              labelDx={14}
              labelDy={-10}
            />
            <VectorArrow
              x1={pOut.x}
              y1={pOut.y}
              x2={vOut.x}
              y2={vOut.y}
              color={PHYS_COLORS.angular}
              strokeWidth={4.5}
              label="v₂ = 2v₁"
              labelDx={26}
              labelDy={-14}
            />

            <OrbitBody x={pIn.x} y={pIn.y} radius={10} color={PHYS_COLORS.velocity} />
            <OrbitBody x={pOut.x} y={pOut.y} radius={12} color={PHYS_COLORS.angular} />
          </svg>
        </div>

        {/* Right: Car wheel photo + Formula */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <CueReveal visible={showTwo || true} className="flex-1 min-h-0">
            <PhotoCard
              src={`${ASSET_BASE}/car-wheel.jpg`}
              alt="Otomobil tekerleği ve jantı"
              label="Tekerlek Jantı ve Lastik Dışı"
              sublabel="Aynı ω ile döner; dış kenar daha hızlıdır"
              className="h-full"
            />
          </CueReveal>

          <CueReveal visible={showFormula}>
            <FormulaBadge
              formula="v = ω · r"
              accent={PHYS_COLORS.velocity}
              bg={PHYS_COLORS.velocitySoft}
              border={PHYS_COLORS.velocity}
              sublabel={showBigger ? 'Yarıçap r büyüdükçe çizgisel sürat v artar' : undefined}
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}
