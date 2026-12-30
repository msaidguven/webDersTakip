'use client';

import React from 'react';
import { cueProgress, hasReachedCue } from '../../timeline';
import {
  AccelerationVector,
  CircularProjection,
  CueReveal,
  EquilibriumMarker,
  FormulaCard,
  OscillationAxis,
  PendulumOscillator,
  RestoringForceVector,
  SHM_COLORS,
  SHMStage,
  SpringConnectionDiagram,
  SpringOscillator,
  VelocityVector,
  type SHMSceneProps,
} from './shared';

/** SAHNE 06 — Hız, İvme ve Geri Çağırıcı Kuvvet */
export function Scene06HizIvmeKuvvet(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const reachedEnds = hasReachedCue(props, 'anlık hızı sıfırlanır', 0.56);
  const reachedMaxFA = hasReachedCue(props, 'maksimum büyüklüğe ulaşır', 0.72);

  // Cycle smoothly between equilibrium (O), right extreme (+r), and left extreme (-r)
  const phase = sceneTime * 1.35;
  const eqX = 584;
  const amp = 250;
  const xNorm = reachedEnds
    ? Number(Math.sin(phase).toFixed(3))
    : 0.14 * Number(Math.sin(sceneTime * 2.0).toFixed(3));
  const vNorm = reachedEnds ? Number(Math.cos(phase).toFixed(3)) : 1.0;
  const massX = eqX + amp * xNorm;
  const vLen = vNorm * 135;
  const fLen = -xNorm * 135;
  const aLen = -xNorm * 105;

  const showZeroFA = hasReachedCue(props, 'kuvvet ve ivme sıfırdır', 0.34);

  return (
    <SHMStage
      ariaLabel="Denge ve genlik noktalarında hız, ivme ve geri çağırıcı kuvvet vektörleri"
      title="Hız, İvme ve Geri Çağırıcı Kuvvet"
      tag="Sahne 06"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-3">
        <div className="relative flex-1 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <svg viewBox="0 0 1168 308" className="w-full h-full">
            <rect x="0" y="0" width="1168" height="308" fill="#F8FAFC" />
            <OscillationAxis centerX={eqX} y={248} amplitudePx={amp} leftLabel="K (−r)" rightLabel="L (+r)" showCenterLabel={false} />
            <EquilibriumMarker x={eqX} topY={32} bottomY={246} label="O" labelY={282} />

            <SpringOscillator
              anchorX={140}
              anchorY={164}
              massX={massX}
              massY={164}
              massWidth={74}
              massHeight={64}
              massLabel="m"
              coils={12}
              coilAmp={17}
              wallSize={114}
            />

            {/* Velocity vector (green) */}
            {Math.abs(vLen) > 10 && (
              <VelocityVector
                x1={massX}
                y1={108}
                x2={massX + vLen}
                y2={108}
                label={Math.abs(vNorm) > 0.85 ? 'v max' : 'v'}
                labelDy={-22}
                strokeWidth={5}
              />
            )}

            {/* Restoring force vector (red) */}
            {Math.abs(fLen) > 12 && (
              <RestoringForceVector
                x1={massX}
                y1={72}
                x2={massX + fLen}
                y2={72}
                label={Math.abs(xNorm) > 0.82 ? 'F max' : 'F'}
                labelDy={-22}
                strokeWidth={5}
              />
            )}

            {/* Acceleration vector (purple) */}
            {Math.abs(aLen) > 12 && (
              <AccelerationVector
                x1={massX}
                y1={208}
                x2={massX + aLen}
                y2={208}
                label={Math.abs(xNorm) > 0.82 ? 'a max' : 'a'}
                labelDy={28}
                strokeWidth={4.5}
              />
            )}
          </svg>
        </div>

        {/* Bottom: State comparison + Formulas */}
        <div className="grid grid-cols-12 gap-4 shrink-0">
          <div className="col-span-4 rounded-2xl bg-blue-50 border-2 border-blue-300 px-4 py-2.5 shadow-sm">
            <div className="text-[16px] font-black text-blue-800 mb-1">Denge Noktası (O)</div>
            <div className="flex flex-wrap gap-2 text-[17px] font-extrabold">
              <span className="text-emerald-700">v = max</span>
              <span className="text-slate-400">·</span>
              <span className="text-red-700" style={{ opacity: showZeroFA ? 1 : 0.35 }}>F = 0</span>
              <span className="text-slate-400">·</span>
              <span className="text-purple-700" style={{ opacity: showZeroFA ? 1 : 0.35 }}>a = 0</span>
            </div>
          </div>

          <CueReveal
            visible={reachedEnds}
            progress={cueProgress(props, 'anlık hızı sıfırlanır', 0.50, 0.66, 0.65)}
            className="col-span-4"
          >
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 px-4 py-2.5 shadow-sm h-full">
              <div className="text-[16px] font-black text-orange-800 mb-1">Genlik Noktaları (K, L)</div>
              <div className="flex flex-wrap gap-2 text-[17px] font-extrabold">
                <span className="text-emerald-700">v = 0</span>
                <span className="text-slate-400">·</span>
                <span className="text-red-700">{reachedMaxFA ? 'F = max' : 'F ↑'}</span>
                <span className="text-slate-400">·</span>
                <span className="text-purple-700">{reachedMaxFA ? 'a = max' : 'a ↑'}</span>
              </div>
            </div>
          </CueReveal>

          <div className="col-span-4 grid grid-cols-2 gap-2">
            <FormulaCard formula="v = ω√(r²−x²)" accent={SHM_COLORS.velocity} border={SHM_COLORS.velocity} size="sm" label="v_max = ω·r" />
            <FormulaCard formula="a = ω²·x" accent={SHM_COLORS.accel} border={SHM_COLORS.accel} size="sm" label="a_max = ω²·r" />
          </div>
        </div>
      </div>
    </SHMStage>
  );
}

/** SAHNE 07 — Düzgün Çembersel Hareketin İzdüşümü */
export function Scene07CemberselIzdusum(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const angleRad = sceneTime * 1.45;
  const showProj = hasReachedCue(props, 'izdüşümü', 0.22);
  const showFormulas = hasReachedCue(props, 'kosinüs omega t', 0.68);
  const showSameT = hasReachedCue(props, 'periyodu birbirine eşittir', 0.52);

  return (
    <SHMStage
      ariaLabel="Düzgün çembersel hareketin doğrusal izdüşümü"
      title="Düzgün Çembersel Hareketin İzdüşümü"
      tag="Sahne 07"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-7 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <svg viewBox="0 0 680 460" className="w-full h-full">
            <rect x="0" y="0" width="680" height="460" fill="#F8FAFC" />
            <CircularProjection
              cx={340}
              cy={190}
              radius={136}
              axisY={388}
              angleRad={angleRad}
              showProjection={showProj}
            />
            <text x={340} y={32} textAnchor="middle" fill={SHM_COLORS.time} fontSize="19" fontWeight="900">
              Düzgün Çembersel Hareket (T)
            </text>
            <text x={340} y={442} textAnchor="middle" fill={SHM_COLORS.mass} fontSize="19" fontWeight="900">
              Doğrusal İzdüşüm → Basit Harmonik Hareket
            </text>
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm">
            <div className="text-[16px] font-bold text-slate-500">Geometrik Bağ</div>
            <div className="text-[21px] font-black text-slate-900 mt-1 leading-snug">
              Dönen noktanın çap üzerindeki izdüşümü ileri geri salınır.
            </div>
          </div>

          <CueReveal visible={showSameT} progress={cueProgress(props, 'periyodu birbirine eşittir', 0.48, 0.62, 0.65)}>
            <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-400 px-5 py-3 shadow-sm text-center">
              <div className="text-[21px] font-black text-indigo-950">
                İki hareketin periyodu eşittir (T)
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showFormulas} progress={cueProgress(props, 'kosinüs omega t', 0.64, 0.80, 0.65)}>
            <div className="flex flex-col gap-3">
              <FormulaCard formula="x = r · cos(ωt)" label="Yatay izdüşüm konumu" accent={SHM_COLORS.mass} border={SHM_COLORS.mass} />
              <FormulaCard formula="y = r · sin(ωt)" label="Düşey izdüşüm konumu" accent={SHM_COLORS.equilibrium} border={SHM_COLORS.equilibrium} />
            </div>
          </CueReveal>
        </div>
      </div>
    </SHMStage>
  );
}

/** SAHNE 08 — Yay Sarkacı ve Hooke Yasası */
export function Scene08YaySarkaciHooke(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const reachedM = hasReachedCue(props, 'kütle arttığında', 0.50);
  const reachedK = hasReachedCue(props, 'yay sabiti arttığında', 0.64);
  const reachedG = hasReachedCue(props, 'yer çekimi ivmesine', 0.78);

  const omega = reachedK ? 3.2 : reachedM ? 1.55 : 2.2;
  const eqY = 236;
  const amp = 82;
  const dy = amp * Number(Math.cos(sceneTime * omega).toFixed(3));
  const massY = eqY + dy;

  return (
    <SHMStage
      ariaLabel="Dikey yay sarkacı ve Hooke Yasası"
      title="Yay Sarkacı ve Hooke Yasası"
      tag="Sahne 08"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-6 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <svg viewBox="0 0 560 460" className="w-full h-full">
            <rect x="0" y="0" width="560" height="460" fill="#F8FAFC" />
            {/* Equilibrium line */}
            <line x1={120} y1={eqY} x2={440} y2={eqY} stroke={SHM_COLORS.equilibrium} strokeWidth={2.5} strokeDasharray="7 6" />
            <text x={452} y={eqY + 6} fill={SHM_COLORS.equilibrium} fontSize="20" fontWeight="900">O</text>

            <SpringOscillator
              anchorX={280}
              anchorY={44}
              massX={280}
              massY={massY}
              massWidth={reachedM && !reachedK ? 88 : 68}
              massHeight={reachedM && !reachedK ? 68 : 56}
              massLabel={reachedM && !reachedK ? '2m' : 'm'}
              coils={10}
              coilAmp={17}
              orientation="vertical"
              springColor={reachedK ? SHM_COLORS.time : SHM_COLORS.spring}
              wallSize={150}
            />

            {/* Opposite displacement x and restoring force F vectors */}
            {Math.abs(dy) > 16 && (
              <>
                <RestoringForceVector
                  x1={182}
                  y1={massY}
                  x2={182}
                  y2={eqY}
                  label="F"
                  labelDx={-34}
                  labelDy={0}
                  strokeWidth={4.5}
                />
                <VelocityVector
                  x1={374}
                  y1={eqY}
                  x2={374}
                  y2={massY}
                  label="x"
                  labelDx={34}
                  labelDy={0}
                  strokeWidth={4}
                />
              </>
            )}

            <text x={280} y={428} textAnchor="middle" fill="#334155" fontSize="18" fontWeight="800">
              Kuvvet (F) daima uzanım (x) yönüne zıttır
            </text>
          </svg>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div className="grid grid-cols-2 gap-3">
            <FormulaCard formula="F = −k · x" label="Hooke Yasası" accent={SHM_COLORS.force} border={SHM_COLORS.force} />
            <FormulaCard formula="T = 2π√(m / k)" label="Yay sarkacı periyodu" accent={SHM_COLORS.time} border={SHM_COLORS.time} />
          </div>

          <CueReveal visible={reachedM} progress={cueProgress(props, 'kütle arttığında', 0.46, 0.60, 0.6)}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 px-5 py-3 shadow-sm">
              <div className="text-[20px] font-black text-orange-950">m artarsa → T artar (yavaşlar)</div>
            </div>
          </CueReveal>
          <CueReveal visible={reachedK} progress={cueProgress(props, 'yay sabiti arttığında', 0.60, 0.74, 0.6)}>
            <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-300 px-5 py-3 shadow-sm">
              <div className="text-[20px] font-black text-indigo-950">k artarsa → T azalır (hızlanır)</div>
            </div>
          </CueReveal>
          <CueReveal visible={reachedG} progress={cueProgress(props, 'yer çekimi ivmesine', 0.74, 0.90, 0.6)}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 px-5 py-3 shadow-sm">
              <div className="text-[20px] font-black text-emerald-950">
                Genlik (r) ve yer çekimi (g) periyodu değiştirmez!
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </SHMStage>
  );
}

/** SAHNE 09 — Yayları Seri ve Paralel Bağlarsak Ne Olur? */
export function Scene09SeriParalelYaylar(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const showParallel = hasReachedCue(props, 'paralel bağlantı', 0.50);
  const showBand = hasReachedCue(props, 'iki kat yapılmış', 0.78);

  const seriesDisp = 38 + 30 * Number(Math.sin(sceneTime * 1.9).toFixed(3)); // softer, larger stretch
  const parallelDisp = 14 + 14 * Number(Math.sin(sceneTime * 3.4).toFixed(3)); // stiffer, smaller stretch

  return (
    <SHMStage
      ariaLabel="Seri ve paralel bağlı yayların karşılaştırılması"
      title="Yayları Seri ve Paralel Bağlarsak Ne Olur?"
      tag="Sahne 09"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="grid grid-cols-2 gap-5 flex-1 min-h-0">
          {/* Series side */}
          <div className="rounded-3xl bg-white border-2 border-orange-300 shadow-sm overflow-hidden flex flex-col">
            <div className="px-5 py-2.5 bg-orange-50 border-b border-orange-200 flex items-center justify-between shrink-0">
              <span className="text-[21px] font-black text-orange-950">Seri Bağlantı (Uç uca)</span>
              <span className="text-[16px] font-bold text-orange-700">Yumuşak sistem</span>
            </div>
            <div className="flex-1 min-h-0 flex items-center">
              <svg viewBox="0 0 280 340" className="w-full h-full">
                <SpringConnectionDiagram mode="series" cx={140} topY={24} displacementPx={seriesDisp} />
              </svg>
              <div className="pr-5 w-[260px] flex flex-col gap-3">
                <FormulaCard formula="1/k_eş = 1/k₁ + 1/k₂" accent={SHM_COLORS.mass} border={SHM_COLORS.mass} size="sm" />
                <div className="text-[17px] font-bold text-slate-700 leading-snug">
                  • Kuvvetler eşit<br />
                  • Toplam uzama artar<br />
                  • k_eş en küçüğünden de küçük
                </div>
              </div>
            </div>
          </div>

          {/* Parallel side */}
          <CueReveal visible={showParallel} progress={cueProgress(props, 'paralel bağlantı', 0.46, 0.62, 0.65)} previewOpacity={0.35} className="h-full">
            <div className="rounded-3xl bg-white border-2 border-blue-300 shadow-sm overflow-hidden flex flex-col h-full">
              <div className="px-5 py-2.5 bg-blue-50 border-b border-blue-200 flex items-center justify-between shrink-0">
                <span className="text-[21px] font-black text-blue-950">Paralel Bağlantı (Yan yana)</span>
                <span className="text-[16px] font-bold text-blue-700">Sert sistem</span>
              </div>
              <div className="flex-1 min-h-0 flex items-center">
                <svg viewBox="0 0 280 340" className="w-full h-full">
                  <SpringConnectionDiagram mode="parallel" cx={140} topY={24} displacementPx={parallelDisp} />
                </svg>
                <div className="pr-5 w-[260px] flex flex-col gap-3">
                  <FormulaCard formula="k_eş = k₁ + k₂" accent={SHM_COLORS.equilibrium} border={SHM_COLORS.equilibrium} size="sm" />
                  <div className="text-[17px] font-bold text-slate-700 leading-snug">
                    • Uzamalar eşit<br />
                    • Yük paylaşılır<br />
                    • k_eş büyür (sertleşir)
                  </div>
                </div>
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Elastic band analogy bar */}
        <CueReveal visible={showBand} progress={cueProgress(props, 'iki kat yapılmış', 0.74, 0.88, 0.65)}>
          <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-300 px-6 py-2.5 shadow-sm flex items-center justify-center gap-4 shrink-0">
            <span className="text-[19px] font-black text-indigo-950">
              Günlük Örnek: İki kat yapılmış paket lastiği, tek kat hâline göre daha sert bir sistem oluşturur (paralel etki).
            </span>
          </div>
        </CueReveal>
      </div>
    </SHMStage>
  );
}

/** SAHNE 10 — Basit Sarkaç ve Periyodu */
export function Scene10BasitSarkac(props: SHMSceneProps) {
  const { sceneTime, thumbnail } = props;
  const showMoon = hasReachedCue(props, 'Ay’a götürdüğümüzde', 0.56);
  const showSeconds = hasReachedCue(props, 'saniyeleri vuran', 0.78);

  const earthAngle = 0.28 * Number(Math.sin(sceneTime * 2.8).toFixed(3));
  const moonAngle = 0.28 * Number(Math.sin(sceneTime * 1.15).toFixed(3)); // g_moon ≈ g_earth / 6 -> omega ≈ 1/√6

  return (
    <SHMStage
      ariaLabel="Basit sarkaç ve Dünya-Ay yer çekimi karşılaştırması"
      title="Basit Sarkaç ve Periyodu"
      tag="Sahne 10"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 gap-5 items-stretch">
        <div className="col-span-7 min-h-0 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          <svg viewBox="0 0 680 460" className="w-full h-full">
            <rect x="0" y="0" width="680" height="460" fill="#F8FAFC" />
            {/* Earth Pendulum */}
            <text x={showMoon ? 200 : 340} y={40} textAnchor="middle" fill={SHM_COLORS.equilibrium} fontSize="20" fontWeight="900">
              Dünya (g = 9,8 m/s²)
            </text>
            <PendulumOscillator
              pivotX={showMoon ? 200 : 340}
              pivotY={74}
              lengthPx={245}
              angleRad={earthAngle}
              bobRadius={22}
              bobLabel="m"
              showAngleArc
              showTangentForce
              stringLabel="L"
              ceilingWidth={110}
            />
            <text x={showMoon ? 200 : 340} y={390} textAnchor="middle" fill="#334155" fontSize="17" fontWeight="800">
              Küçük açı: α &lt; 5°
            </text>

            {/* Moon Pendulum */}
            {showMoon && (
              <g>
                <line x1={340} y1={52} x2={340} y2={420} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6 6" />
                <text x={490} y={40} textAnchor="middle" fill={SHM_COLORS.time} fontSize="20" fontWeight="900">
                  Ay (g daha küçük)
                </text>
                <PendulumOscillator
                  pivotX={490}
                  pivotY={74}
                  lengthPx={245}
                  angleRad={moonAngle}
                  bobRadius={22}
                  bobLabel="m"
                  bobColor={SHM_COLORS.time}
                  stringLabel="L"
                  ceilingWidth={110}
                />
                <text x={490} y={390} textAnchor="middle" fill={SHM_COLORS.time} fontSize="17" fontWeight="800">
                  Periyot büyür → daha yavaş
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="grid grid-cols-1 gap-3">
            <FormulaCard formula="F = m·g·sinα" label="Geri çağırıcı teğet kuvvet" accent={SHM_COLORS.force} border={SHM_COLORS.force} />
            <FormulaCard formula="T = 2π√(L / g)" label="Basit sarkaç periyodu" accent={SHM_COLORS.time} border={SHM_COLORS.time} size="lg" />
          </div>

          <div className="rounded-2xl bg-white border-2 border-slate-200 px-5 py-3 shadow-sm text-[18px] font-bold text-slate-800 space-y-1">
            <div>• İp (L) uzarsa → <span className="text-indigo-800 font-black">T artar</span></div>
            <div>• Yer çekimi (g) artarsa → <span className="text-emerald-700 font-black">T azalır</span></div>
            <div>• Kütle (m) → <span className="text-slate-600 font-black">periyodu değiştirmez</span></div>
          </div>

          <CueReveal visible={showSeconds} progress={cueProgress(props, 'saniyeleri vuran', 0.74, 0.90, 0.6)}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 px-5 py-2.5 shadow-sm text-center">
              <div className="text-[19px] font-black text-amber-950">
                Saniyeleri vuran sarkaç: T = 2 s
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </SHMStage>
  );
}
