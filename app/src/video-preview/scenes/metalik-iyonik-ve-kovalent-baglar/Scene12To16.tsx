'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CHEM_COLORS, ChemStage, CueReveal, n2, useChemSfx } from './shared';

/** SAHNE 12 — KOVALENT BAĞ: ELEKTRONLAR ORTAKLAŞA KULLANILIR (process-flow) */
export function BagScene12CovalentSharing(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const approachT = easeInOutCubic(
    cueProgress(props, 'iki hidrojen atomu', 0.35, 0.7, 1.8)
  );
  const shareShow = hasReachedCue(props, 'ortaklaşa kullanabilir', 0.32);
  const bondFormed = hasReachedCue(props, 'kovalent bağ denir', 0.82);

  useChemSfx(bondFormed, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Kovalent Bağ: Elektron Ortaklaşması" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex items-center justify-center text-[28px] font-black text-emerald-900">
          H • + • H → H : H (Kovalent Bağ)
        </div>
      </ChemStage>
    );
  }

  const offset = n2(lerp(135, 58, approachT));

  return (
    <ChemStage
      ariaLabel="Kovalent Bağ: Elektronlar Ortaklaşa Kullanılır"
      eyebrow="Kovalent Bağ • Temel Mekanizma"
      title="Kovalent Bağ: Elektronlar Ortaklaşa Kullanılır"
      tag="KİM.9.2.3"
      caption={bondFormed ? 'Ortak elektron çifti ile çekirdekler arasındaki çekim kovalent bağı oluşturur.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 680 360" className="w-full h-full">
            {/* Sol H */}
            <circle
              cx={340 - offset}
              cy={180}
              r={95}
              fill="#ECFDF5"
              fillOpacity={0.6}
              stroke="#059669"
              strokeWidth={3}
            />
            <circle cx={340 - offset - 10} cy={180} r={24} fill="#059669" />
            <text x={340 - offset - 10} y={187} textAnchor="middle" fontSize="19" fontWeight="900" fill="#FFFFFF">
              H⁺
            </text>

            {/* Sağ H */}
            <circle
              cx={340 + offset}
              cy={180}
              r={95}
              fill="#ECFDF5"
              fillOpacity={0.6}
              stroke="#059669"
              strokeWidth={3}
            />
            <circle cx={340 + offset + 10} cy={180} r={24} fill="#059669" />
            <text x={340 + offset + 10} y={187} textAnchor="middle" fontSize="19" fontWeight="900" fill="#FFFFFF">
              H⁺
            </text>

            {/* Ortak elektron çifti */}
            <circle cx={340} cy={162} r={11} fill={CHEM_COLORS.electron} />
            <circle cx={340} cy={198} r={11} fill={CHEM_COLORS.electron} />
            {bondFormed ? (
              <g>
                <rect x={245} y={300} width={190} height={36} rx={18} fill="#ECFDF5" stroke="#059669" strokeWidth={2} />
                <text x={340} y={324} textAnchor="middle" fontSize="17" fontWeight="900" fill="#065F46">
                  H–H Kovalent Bağ
                </text>
              </g>
            ) : null}
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[18px] font-extrabold text-slate-900">Yüksek İyonlaşma Enerjisi</div>
            <p className="mt-1 text-[17px] text-slate-700">
              Ametallerden elektron koparmak zordur; elektronegatiflikleri yüksektir.
            </p>
          </div>
          <CueReveal visible={shareShow}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 shadow-sm">
              <div className="text-[18px] font-extrabold text-emerald-950">Elektron Ortaklaşması</div>
              <p className="mt-1 text-[17px] text-emerald-900">
                Ortak kullanılan elektronlar iki çekirdeği aynı anda bir arada tutar.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 13 — KOVALENT BAĞDA DENGE: 74 pm (data-visualization) */
export function BagScene13Equilibrium74pm(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const drawT = easeOutCubic(
    cueProgress(props, 'potansiyel enerjisi azalır', 0.25, 0.72, 2.2)
  );
  const mark74 = hasReachedCue(props, '74 pikometre uzaklıkta', 0.48);
  const show432 = hasReachedCue(props, 'eksi 432 kilojul bölü mol', 0.72);
  const rise = hasReachedCue(props, 'potansiyel enerji yükselir', 0.86);

  useChemSfx(mark74, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Kovalent Bağda Denge: 74 pm" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-emerald-300 flex items-center justify-center text-[28px] font-black text-emerald-900">
          74 pm Bağ Uzunluğu • −432 kJ/mol
        </div>
      </ChemStage>
    );
  }

  // Potansiyel enerji eğrisi (sağdan sola yaklaşım: uzak -> 74 pm minimum -> yakın itme)
  const curvePath = 'M 580 148 Q 420 155 315 292 Q 255 358 210 285 Q 165 180 135 55';
  const totalLen = 680;
  const dashOffset = n2(lerp(totalLen, 0, drawT));

  return (
    <ChemStage
      ariaLabel="Kovalent Bağda Denge: 74 pm"
      eyebrow="Enerji ve Denge • Hidrojen Molekülü"
      title="Kovalent Bağda Denge: 74 pm"
      tag="−432 kJ/mol"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 660 400" className="w-full h-full">
            {/* Eksenler */}
            <line x1={85} y1={35} x2={85} y2={355} stroke="#334155" strokeWidth={2.5} />
            <line x1={85} y1={150} x2={615} y2={150} stroke="#64748B" strokeWidth={2} strokeDasharray="5 5" />
            <line x1={85} y1={355} x2={615} y2={355} stroke="#334155" strokeWidth={2.5} />

            {/* Eksen etiketleri */}
            <text x={350} y={385} textAnchor="middle" fontSize="16" fontWeight="800" fill="#0F172A">
              Çekirdekler Arası Uzaklık (pm)
            </text>
            <text x={42} y={195} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0F172A" transform="rotate(-90 42 195)">
              Potansiyel Enerji (kJ/mol)
            </text>
            <text x={75} y={155} textAnchor="end" fontSize="15" fontWeight="800" fill="#475569">
              0
            </text>

            {/* Enerji eğrisi */}
            <path
              d={curvePath}
              fill="none"
              stroke="#059669"
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeDasharray={totalLen}
              strokeDashoffset={dashOffset}
            />

            {/* 74 pm & -432 kJ/mol işaretçileri */}
            {mark74 ? (
              <g>
                <line x1={255} y1={150} x2={255} y2={355} stroke="#0284C7" strokeWidth={2} strokeDasharray="5 5" />
                <circle cx={255} cy={318} r={8} fill="#0284C7" />
                <rect x={212} y={114} width={86} height={28} rx={14} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.5} />
                <text x={255} y={133} textAnchor="middle" fontSize="15" fontWeight="900" fill="#0369A1">
                  74 pm
                </text>
              </g>
            ) : null}

            {show432 ? (
              <g>
                <line x1={85} y1={318} x2={255} y2={318} stroke="#D97706" strokeWidth={2} strokeDasharray="5 5" />
                <rect x={92} y={294} width={112} height={28} rx={14} fill="#FFFBEB" stroke="#D97706" strokeWidth={1.5} />
                <text x={148} y={313} textAnchor="middle" fontSize="14" fontWeight="900" fill="#B45309">
                  −432 kJ/mol
                </text>
              </g>
            ) : null}
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[18px] font-extrabold text-emerald-900">Çekim–İtme Dengesi</div>
            <p className="mt-1 text-[17px] text-slate-700">
              Atomlar yaklaşırken potansiyel enerji düşer; 74 pm’de kararlı H₂ oluşur.
            </p>
          </div>
          <CueReveal visible={rise}>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-5 shadow-sm">
              <div className="text-[18px] font-extrabold text-rose-900">Çok Yaklaşırsa</div>
              <p className="mt-1 text-[17px] text-rose-950">
                Çekirdekler arası itme artar ve enerji hızla yükselir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 14 — KOVALENT BAĞDA TEMEL KAVRAMLAR (before-after) */
export function BagScene14CovalentTerms(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pairShow = hasReachedCue(props, 'bağ elektron çifti', 0.2);
  const lenShow = hasReachedCue(props, 'bağ uzunluğudur', 0.45);
  const molShow = hasReachedCue(props, 'molekül adı verilir', 0.72);

  useChemSfx(molShow, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Kovalent Bağda Temel Kavramlar" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-emerald-300 flex items-center justify-center text-[26px] font-black text-slate-900">
          Bağ Elektron Çifti • Bağ Uzunluğu • Molekül
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Kovalent Bağda Temel Kavramlar"
      eyebrow="Kovalent Bağ • Terminoloji"
      title="Kovalent Bağda Temel Kavramlar"
      tag="H₂ Modeli"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 640 360" className="w-full h-full">
            {/* Molekül çerçevesi */}
            <rect
              x={85}
              y={58}
              width={470}
              height={240}
              rx={120}
              fill="#ECFDF5"
              fillOpacity={molShow ? 0.65 : 0.2}
              stroke="#059669"
              strokeWidth={molShow ? 4 : 2}
            />
            <circle cx={210} cy={178} r={34} fill="#059669" />
            <text x={210} y={186} textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">
              H
            </text>
            <circle cx={430} cy={178} r={34} fill="#059669" />
            <text x={430} y={186} textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">
              H
            </text>

            {/* Bağ elektron çifti */}
            <circle cx={320} cy={160} r={11} fill={CHEM_COLORS.electron} />
            <circle cx={320} cy={196} r={11} fill={CHEM_COLORS.electron} />
            {pairShow ? (
              <text x={320} y={125} textAnchor="middle" fontSize="16" fontWeight="900" fill="#0369A1">
                Bağ Elektron Çifti
              </text>
            ) : null}

            {/* Bağ uzunluğu ölçüsü */}
            {lenShow ? (
              <g>
                <line x1={210} y1={245} x2={430} y2={245} stroke="#D97706" strokeWidth={3} />
                <line x1={210} y1={235} x2={210} y2={255} stroke="#D97706" strokeWidth={3} />
                <line x1={430} y1={235} x2={430} y2={255} stroke="#D97706" strokeWidth={3} />
                <text x={320} y={272} textAnchor="middle" fontSize="16" fontWeight="900" fill="#B45309">
                  Bağ Uzunluğu
                </text>
              </g>
            ) : null}
          </svg>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 shadow-sm">
            <div className="text-[18px] font-black text-sky-950">1. Bağ Elektron Çifti</div>
            <p className="mt-0.5 text-[16px] text-sky-900">Ortaklaşa kullanılan iki elektron.</p>
          </div>
          <CueReveal visible={lenShow}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 shadow-sm">
              <div className="text-[18px] font-black text-amber-950">2. Bağ Uzunluğu</div>
              <p className="mt-0.5 text-[16px] text-amber-900">İki atomun çekirdekleri arasındaki uzaklık.</p>
            </div>
          </CueReveal>
          <CueReveal visible={molShow}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-emerald-950">3. Molekül</div>
              <p className="mt-0.5 text-[16px] text-emerald-900">Kovalent bağlarla bir arada tutulan atom grubu.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 15 — APOLAR KOVALENT BAĞ (spatial-transformation) */
export function BagScene15ApolarBond(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const equalEn = hasReachedCue(props, 'elektronegatiflikleri eşittir', 0.25);
  const symCloud = hasReachedCue(props, 'dengeli dağılır', 0.55);
  const apolarLabel = hasReachedCue(props, 'apolar kovalent bağ', 0.72);

  useChemSfx(apolarLabel, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Apolar Kovalent Bağ" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex items-center justify-center text-[28px] font-black text-emerald-900">
          Eşit Çekim → Simetrik Bulut → Apolar Bağ
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Apolar Kovalent Bağ"
      eyebrow="Kovalent Bağ • Türleri"
      title="Apolar Kovalent Bağ"
      tag="Eşit Elektronegatiflik"
      caption={apolarLabel ? 'Aynı tür ametal atomları elektronları eşit çeker: Apolar kovalent bağ.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 640 360" className="w-full h-full">
            {/* Simetrik elektron bulutu */}
            <ellipse
              cx={320}
              cy={180}
              rx={210}
              ry={105}
              fill="#E0F2FE"
              fillOpacity={symCloud ? 0.85 : 0.45}
              stroke="#0284C7"
              strokeWidth={3}
            />
            <circle cx={210} cy={180} r={34} fill="#059669" />
            <text x={210} y={188} textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">
              H
            </text>
            <circle cx={430} cy={180} r={34} fill="#059669" />
            <text x={430} y={188} textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">
              H
            </text>
            {/* Eşit çekim okları */}
            {equalEn ? (
              <g stroke="#0369A1" strokeWidth={3}>
                <line x1={300} y1={180} x2={255} y2={180} />
                <line x1={340} y1={180} x2={385} y2={180} />
              </g>
            ) : null}
            {/* Tam ortadaki elektron çifti */}
            <circle cx={320} cy={164} r={11} fill={CHEM_COLORS.electron} />
            <circle cx={320} cy={196} r={11} fill={CHEM_COLORS.electron} />
            <text x={320} y={325} textAnchor="middle" fontSize="17" fontWeight="900" fill="#065F46">
              Simetrik Elektron Yoğunluğu (Kutupsuz)
            </text>
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[18px] font-extrabold text-slate-900">Aynı Tür Ametaller</div>
            <p className="mt-1 text-[17px] text-slate-700">H–H gibi aynı atomların elektronegatifliği eşittir.</p>
          </div>
          <CueReveal visible={apolarLabel}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-5 shadow-sm">
              <div className="text-[19px] font-black text-emerald-950">Apolar Kovalent Bağ</div>
              <p className="mt-1 text-[17px] text-emerald-900">Ortak elektron çifti iki çekirdeğe eşit uzaklıktadır.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 16 — POLAR KOVALENT BAĞ (knowledge-challenge) */
export function BagScene16PolarBond(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const shiftT = easeOutCubic(cueProgress(props, 'daha yüksek olan atom', 0.35, 0.65, 1.5));
  const deltaNeg = hasReachedCue(props, 'kısmi negatif', 0.65);
  const deltaPos = hasReachedCue(props, 'kısmi pozitif', 0.76);
  const polarLabel = hasReachedCue(props, 'polar kovalent bağ', 0.88);

  useChemSfx(polarLabel, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Polar Kovalent Bağ" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-sky-300 flex items-center justify-center text-[28px] font-black text-slate-900">
          δ⁺ H — Cl δ⁻ (Polar Kovalent Bağ)
        </div>
      </ChemStage>
    );
  }

  const pairX = n2(lerp(320, 392, shiftT));

  return (
    <ChemStage
      ariaLabel="Polar Kovalent Bağ"
      eyebrow="Kovalent Bağ • Türleri"
      title="Polar Kovalent Bağ"
      tag="Farklı Elektronegatiflik"
      caption={polarLabel ? 'Elektron yoğunluğu elektronegatifliği yüksek atoma kayar: Polar kovalent bağ.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 640 360" className="w-full h-full">
            {/* Asimetrik elektron bulutu */}
            <path
              d={`M 140 180 C 140 ${n2(lerp(100, 128, shiftT))}, 280 ${n2(lerp(90, 95, shiftT))}, 440 72 C 535 72, 545 130, 545 180 C 545 230, 535 288, 440 288 C 280 ${n2(lerp(270, 265, shiftT))}, 140 ${n2(lerp(260, 232, shiftT))}, 140 180 Z`}
              fill="#DBEAFE"
              fillOpacity={0.75}
              stroke="#2563EB"
              strokeWidth={3}
            />
            <circle cx={200} cy={180} r={30} fill="#059669" />
            <text x={200} y={187} textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF">
              H
            </text>
            <circle cx={455} cy={180} r={42} fill="#1D4ED8" />
            <text x={455} y={188} textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">
              Cl
            </text>

            {/* Kayan elektron çifti */}
            <circle cx={pairX} cy={164} r={11} fill={CHEM_COLORS.electron} />
            <circle cx={pairX} cy={196} r={11} fill={CHEM_COLORS.electron} />

            {/* Kısmi yük işaretleri */}
            {deltaPos ? (
              <g>
                <rect x={166} y={76} width={68} height={34} rx={17} fill="#FFEDD5" stroke="#EA580C" strokeWidth={2} />
                <text x={200} y={99} textAnchor="middle" fontSize="19" fontWeight="900" fill="#9A3412">
                  δ⁺
                </text>
              </g>
            ) : null}
            {deltaNeg ? (
              <g>
                <rect x={421} y={76} width={68} height={34} rx={17} fill="#DBEAFE" stroke="#2563EB" strokeWidth={2} />
                <text x={455} y={99} textAnchor="middle" fontSize="19" fontWeight="900" fill="#1E40AF">
                  δ⁻
                </text>
              </g>
            ) : null}
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[18px] font-extrabold text-slate-900">Farklı Ametaller</div>
            <p className="mt-1 text-[17px] text-slate-700">
              Elektronegatifliği yüksek atom ortak elektronları kendine daha çok çeker.
            </p>
          </div>
          <CueReveal visible={deltaNeg}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-300 p-5 shadow-sm">
              <div className="text-[19px] font-black text-blue-950">Kısmi Kutuplar (δ⁺ / δ⁻)</div>
              <p className="mt-1 text-[17px] text-blue-900">
                Elektron yoğunluğu fazla olan taraf δ⁻, diğer taraf δ⁺ yüklenir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}
