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
import {
  ASSET_BASE,
  CHEM_COLORS,
  ChemStage,
  CueReveal,
  PhotoCard,
  useChemSfx,
} from './shared';

/** SAHNE 17 — LEWIS NOKTA GÖSTERİMİ (interface-simulation) */
export function BagScene17LewisDots(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const lewisTitle = hasReachedCue(props, 'Lewis nokta yapısı', 0.3);
  const fourT = easeOutCubic(cueProgress(props, 'teker teker yerleştirilir', 0.45, 0.72, 1.5));
  const pairT = easeOutCubic(cueProgress(props, 'eşleştirilir', 0.7, 0.9, 1.2));
  const count = fourT > 0.75 ? 4 : fourT > 0.5 ? 3 : fourT > 0.25 ? 2 : fourT > 0.05 ? 1 : 0;
  const pairedCount = pairT > 0.5 ? 2 : pairT > 0.1 ? 1 : 0;

  useChemSfx(count >= 4, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Lewis Nokta Gösterimi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-emerald-300 flex items-center justify-center text-[30px] font-black text-slate-900">
          Oksijen (6 Valans e⁻) Lewis Nokta Yapısı
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Lewis Nokta Gösterimi"
      eyebrow="Valans Elektronları • Gösterim"
      title="Lewis Nokta Gösterimi"
      tag="Oksijen Örneği (6 Valans e⁻)"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 500 340" className="w-full h-full">
            <rect x={135} y={55} width={230} height={230} rx={36} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2.5} />
            <text x={250} y={198} textAnchor="middle" fontSize="96" fontWeight="900" fill="#0F172A">
              O
            </text>
            {/* İlk 4 nokta: Üst, Sağ, Alt, Sol */}
            {count >= 1 ? <circle cx={238} cy={82} r={10} fill={CHEM_COLORS.electron} /> : null}
            {count >= 2 ? <circle cx={336} cy={158} r={10} fill={CHEM_COLORS.electron} /> : null}
            {count >= 3 ? <circle cx={250} cy={258} r={10} fill={CHEM_COLORS.electron} /> : null}
            {count >= 4 ? <circle cx={164} cy={170} r={10} fill={CHEM_COLORS.electron} /> : null}
            {/* Eşleşen 5. ve 6. elektron */}
            {pairedCount >= 1 ? <circle cx={264} cy={82} r={10} fill={CHEM_COLORS.electron} /> : null}
            {pairedCount >= 2 ? <circle cx={336} cy={184} r={10} fill={CHEM_COLORS.electron} /> : null}
          </svg>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[18px] font-extrabold text-slate-900">1. Kural: İlk 4 Elektron</div>
            <p className="mt-1 text-[17px] text-slate-700">
              Valans elektronları sembolün 4 tarafına önce teker teker yerleştirilir.
            </p>
          </div>
          <CueReveal visible={lewisTitle && pairT > 0.05}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 shadow-sm">
              <div className="text-[18px] font-extrabold text-emerald-950">2. Kural: Eşleştirme</div>
              <p className="mt-1 text-[17px] text-emerald-900">
                4’ten sonraki elektronlar mevcut noktaların yanına çift olarak eklenir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 18 — DUBLET VE OKTET KURALI (before-after) */
export function BagScene18DubletOktet(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dubletShow = hasReachedCue(props, 'dublet kuralı', 0.3);
  const oktetShow = hasReachedCue(props, 'oktet kuralı', 0.62);
  const waysShow = hasReachedCue(props, 'elektron alarak, vererek', 0.82);

  useChemSfx(oktetShow, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Dublet ve Oktet Kuralı" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 flex items-center justify-center text-[28px] font-black text-sky-900">
            Dublet: 2 Elektron
          </div>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex items-center justify-center text-[28px] font-black text-emerald-900">
            Oktet: 8 Elektron
          </div>
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Dublet ve Oktet Kuralı"
      eyebrow="Kararlı Elektron Düzeni"
      title="Dublet ve Oktet Kuralı"
      tag="2 veya 8 Valans e⁻"
      caption={waysShow ? 'Atomlar elektron alarak, vererek veya ortaklaşa kullanarak kararlı düzene ulaşır.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Dublet (Hidrojen - 2 elektron) */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 p-5 flex flex-col gap-3 shadow-sm">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[22px] font-black text-sky-950">Dublet Kuralı</span>
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[15px] font-bold">
              2 Elektron
            </span>
          </div>
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <svg viewBox="0 0 320 220" className="w-full h-full">
              <circle cx={160} cy={110} r={72} fill="none" stroke="#0284C7" strokeWidth={3} />
              <circle cx={160} cy={110} r={28} fill="#0284C7" />
              <text x={160} y={117} textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF">
                H
              </text>
              <circle cx={88} cy={110} r={10} fill={CHEM_COLORS.electron} />
              <circle cx={232} cy={110} r={10} fill={CHEM_COLORS.electron} />
            </svg>
          </div>
          <div className="shrink-0 text-center text-[17px] font-bold text-slate-800">
            {dubletShow ? 'Son katmanı 2 elektrona tamamlama' : 'Hidrojen örneği'}
          </div>
        </div>

        {/* Sağ: Oktet (8 elektron) */}
        <CueReveal visible={oktetShow} className="col-span-6 min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-400 p-5 flex flex-col gap-3 shadow-sm">
            <div className="shrink-0 flex items-center justify-between">
              <span className="text-[22px] font-black text-emerald-950">Oktet Kuralı</span>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[15px] font-bold">
                8 Elektron
              </span>
            </div>
            <div className="flex-1 min-h-0 flex items-center justify-center">
              <svg viewBox="0 0 320 220" className="w-full h-full">
                <circle cx={160} cy={110} r={76} fill="none" stroke="#059669" strokeWidth={3} />
                <circle cx={160} cy={110} r={28} fill="#059669" />
                <text x={160} y={117} textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF">
                  O
                </text>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={deg}
                      cx={Number((160 + 76 * Math.cos(rad)).toFixed(2))}
                      cy={Number((110 + 76 * Math.sin(rad)).toFixed(2))}
                      r={8}
                      fill={CHEM_COLORS.electron}
                    />
                  );
                })}
              </svg>
            </div>
            <div className="shrink-0 text-center text-[17px] font-bold text-emerald-950">
              Son katmanı 8 elektrona tamamlama
            </div>
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 19 — MERKEZ ATOM VE SU MOLEKÜLÜ (spatial-transformation) */
export function BagScene19WaterGeometry(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const centerAtom = hasReachedCue(props, 'oksijen merkez atomdur', 0.25);
  const lonePairs = hasReachedCue(props, 'iki elektron çifti', 0.52);
  const bentT = easeInOutCubic(cueProgress(props, 'açılı bir geometri', 0.72, 0.94, 1.4));

  useChemSfx(bentT > 0.5, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Merkez Atom ve Su Molekülü" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/su-molekulu.png`} alt="Su molekülü" label="H₂O Açılı Geometri" />
          <div className="rounded-2xl bg-white border-2 border-emerald-300 flex items-center justify-center text-[24px] font-black text-slate-900">
            Merkez Atom: Oksijen
          </div>
        </div>
      </ChemStage>
    );
  }

  // Doğrusaldan açılı geometriye bükülme
  const angleDeg = lerp(0, 38, bentT);
  const rad = (angleDeg * Math.PI) / 180;
  const h1x = Number((260 - 115 * Math.cos(rad)).toFixed(2));
  const h1y = Number((175 + 115 * Math.sin(rad)).toFixed(2));
  const h2x = Number((260 + 115 * Math.cos(rad)).toFixed(2));
  const h2y = Number((175 + 115 * Math.sin(rad)).toFixed(2));

  return (
    <ChemStage
      ariaLabel="Merkez Atom ve Su Molekülü"
      eyebrow="Molekül Geometrisi • H₂O"
      title="Merkez Atom ve Su Molekülü"
      tag="Ortaklanmamış Çiftler"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Açılı geometri animasyonu */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col gap-2">
          <div className="shrink-0 flex items-center justify-between px-2">
            <span className="text-[18px] font-bold text-slate-900">
              {bentT > 0.3 ? 'Açılı (Kırık Doğru) Geometri' : 'Merkez Atom ve Bağlar'}
            </span>
            <span className="text-[15px] font-semibold text-emerald-800">
              {centerAtom ? 'Merkez Atom: O' : 'H₂O'}
            </span>
          </div>
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <svg viewBox="0 0 520 330" className="w-full h-full">
              {/* Bağ çizgileri */}
              <line x1={260} y1={175} x2={h1x} y2={h1y} stroke="#475569" strokeWidth={6} strokeLinecap="round" />
              <line x1={260} y1={175} x2={h2x} y2={h2y} stroke="#475569" strokeWidth={6} strokeLinecap="round" />

              {/* Ortaklanmamış elektron çiftleri */}
              {lonePairs ? (
                <g>
                  <ellipse cx={225} cy={100} rx={26} ry={16} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
                  <circle cx={217} cy={100} r={5} fill={CHEM_COLORS.electron} />
                  <circle cx={233} cy={100} r={5} fill={CHEM_COLORS.electron} />

                  <ellipse cx={295} cy={100} rx={26} ry={16} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
                  <circle cx={287} cy={100} r={5} fill={CHEM_COLORS.electron} />
                  <circle cx={303} cy={100} r={5} fill={CHEM_COLORS.electron} />

                  <text x={260} y={66} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0369A1">
                    2 Ortaklanmamış Elektron Çifti (İtme)
                  </text>
                </g>
              ) : null}

              {/* Oksijen */}
              <circle cx={260} cy={175} r={36} fill="#DC2626" stroke="#991B1B" strokeWidth={3} />
              <text x={260} y={183} textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">
                O
              </text>

              {/* Hidrojenler */}
              <circle cx={h1x} cy={h1y} r={24} fill="#F1F5F9" stroke="#475569" strokeWidth={3} />
              <text x={h1x} y={h1y + 7} textAnchor="middle" fontSize="18" fontWeight="900" fill="#0F172A">
                H
              </text>

              <circle cx={h2x} cy={h2y} r={24} fill="#F1F5F9" stroke="#475569" strokeWidth={3} />
              <text x={h2x} y={h2y + 7} textAnchor="middle" fontSize="18" fontWeight="900" fill="#0F172A">
                H
              </text>
            </svg>
          </div>
        </div>

        {/* Sağ: 3B Bilimsel Su Molekülü Modeli */}
        <div className="col-span-5 min-h-0 flex flex-col gap-4">
          <div className="flex-1 min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/su-molekulu.png`}
              alt="Su molekülü bilimsel modeli"
              label="Su Molekülü (H₂O)"
              sublabel="3B Açılı Model"
              className="w-full"
            />
          </div>
          <CueReveal visible={lonePairs} className="shrink-0">
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 text-[17px] font-bold text-sky-950">
              Bağ yapmayan elektron çiftleri bağları iterek molekülü açılı hâle getirir.
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 20 — MOLEKÜL POLARLIĞI VE DİPOL MOMENT (data-visualization) */
export function BagScene20DipoleMoment(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const apolarZero = hasReachedCue(props, 'dipol moment sıfırdır', 0.3);
  const polarShift = hasReachedCue(props, 'yük dağılımı dengesiz', 0.56);
  const geometryRule = hasReachedCue(props, 'bütün molekülün geometrisine', 0.8);

  useChemSfx(polarShift, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Molekül Polarlığı ve Dipol Moment" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex items-center justify-center text-[26px] font-black text-emerald-900">
            Dipol = 0 → Apolar
          </div>
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 flex items-center justify-center text-[26px] font-black text-amber-900">
            Dipol ≠ 0 → Polar
          </div>
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Molekül Polarlığı ve Dipol Moment"
      eyebrow="Molekül Polarlığı • Dipol Moment"
      title="Molekül Polarlığı ve Dipol Moment"
      tag="Yük Dağılımı & Geometri"
      caption={geometryRule ? 'Molekül polarlığı için tüm molekülün geometrisine ve yük dağılımına bakılır.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Apolar Molekül */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-300 p-5 flex flex-col gap-3 shadow-sm">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[21px] font-black text-emerald-950">Apolar Molekül</span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[15px] font-bold">
              {apolarZero ? 'Dipol = 0' : 'Dengeli'}
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
            <svg viewBox="0 0 380 220" className="w-full h-full">
              <ellipse cx={190} cy={110} rx={125} ry={65} fill="#ECFDF5" stroke="#059669" strokeWidth={3} />
              <circle cx={130} cy={110} r={24} fill="#059669" />
              <text x={130} y={117} textAnchor="middle" fontSize="17" fontWeight="900" fill="#FFFFFF">
                H
              </text>
              <circle cx={250} cy={110} r={24} fill="#059669" />
              <text x={250} y={117} textAnchor="middle" fontSize="17" fontWeight="900" fill="#FFFFFF">
                H
              </text>
              <text x={190} y={200} textAnchor="middle" fontSize="16" fontWeight="800" fill="#065F46">
                Simetrik yük dağılımı (Kutup yok)
              </text>
            </svg>
          </div>
        </div>

        {/* Sağ: Polar Molekül */}
        <CueReveal visible={polarShift} className="col-span-6 min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-blue-400 p-5 flex flex-col gap-3 shadow-sm">
            <div className="shrink-0 flex items-center justify-between">
              <span className="text-[21px] font-black text-blue-950">Polar Molekül</span>
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-[15px] font-bold">
                Kalıcı Kutuplar
              </span>
            </div>
            <div className="flex-1 min-h-0 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
              <svg viewBox="0 0 380 220" className="w-full h-full">
                <ellipse cx={190} cy={110} rx={130} ry={68} fill="#DBEAFE" stroke="#2563EB" strokeWidth={3} />
                <circle cx={125} cy={110} r={22} fill="#EA580C" />
                <text x={125} y={116} textAnchor="middle" fontSize="16" fontWeight="900" fill="#FFFFFF">
                  δ⁺
                </text>
                <circle cx={255} cy={110} r={28} fill="#1D4ED8" />
                <text x={255} y={117} textAnchor="middle" fontSize="17" fontWeight="900" fill="#FFFFFF">
                  δ⁻
                </text>
                {/* Dipol moment vektörü */}
                <line x1={156} y1={110} x2={212} y2={110} stroke="#0F172A" strokeWidth={3.5} />
                <polygon points="212,103 224,110 212,117" fill="#0F172A" />
                <text x={190} y={200} textAnchor="middle" fontSize="16" fontWeight="800" fill="#1E40AF">
                  Net Dipol Moment Vektörü ≠ 0
                </text>
              </svg>
            </div>
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 21 — ÖNEMLİ: POLAR BAĞ, HER ZAMAN POLAR MOLEKÜL DEMEK DEĞİLDİR (knowledge-challenge) */
export function BagScene21PolarBondVsMolecule(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const polarBonds = hasReachedCue(props, 'polar kovalent bağ bulunması', 0.22);
  const cancelShow = hasReachedCue(props, 'birbirini dengeleyebilir', 0.5);
  const zeroDipole = hasReachedCue(props, 'dipol momenti sıfır olur', 0.68);
  const shapeCheck = hasReachedCue(props, 'molekülün şeklini', 0.85);

  useChemSfx(zeroDipole, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Polar Bağ vs Polar Molekül" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-amber-400 flex items-center justify-center text-[26px] font-black text-slate-900">
          O = C = O → Polar Bağlar Ama Apolar Molekül
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Polar Bağ Her Zaman Polar Molekül Demek Değildir"
      eyebrow="Kritik Ayrım • Kavram Yanılgısı"
      title="Polar Bağ ≠ Polar Molekül"
      tag="Simetrik Denge"
      caption={shapeCheck ? 'Molekül polarlığı için bağların yanı sıra molekül şekli de incelenir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 640 340" className="w-full h-full">
            {/* Doğrusal simetrik O=C=O */}
            <line x1={150} y1={170} x2={490} y2={170} stroke="#475569" strokeWidth={8} />
            <circle cx={150} cy={170} r={34} fill="#DC2626" />
            <text x={150} y={178} textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">
              O
            </text>
            <circle cx={320} cy={170} r={36} fill="#334155" />
            <text x={320} y={178} textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">
              C
            </text>
            <circle cx={490} cy={170} r={34} fill="#DC2626" />
            <text x={490} y={178} textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">
              O
            </text>

            {/* Zıt yönlü eşit dipol vektörleri */}
            {polarBonds ? (
              <g>
                <line x1={272} y1={115} x2={172} y2={115} stroke="#0284C7" strokeWidth={4} />
                <polygon points="172,108 156,115 172,122" fill="#0284C7" />
                <text x={220} y={96} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0369A1">
                  Dipol 1 (←)
                </text>

                <line x1={368} y1={115} x2={468} y2={115} stroke="#0284C7" strokeWidth={4} />
                <polygon points="468,108 484,115 468,122" fill="#0284C7" />
                <text x={420} y={96} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0369A1">
                  Dipol 2 (→)
                </text>
              </g>
            ) : null}

            {zeroDipole ? (
              <g>
                <rect x={195} y={248} width={250} height={42} rx={21} fill="#ECFDF5" stroke="#059669" strokeWidth={2.5} />
                <text x={320} y={275} textAnchor="middle" fontSize="18" fontWeight="900" fill="#065F46">
                  Toplam Dipol Moment = 0
                </text>
              </g>
            ) : null}
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 shadow-sm">
            <div className="text-[18px] font-black text-amber-950">Dikkat!</div>
            <p className="mt-1 text-[17px] text-amber-900">
              İçinde polar kovalent bağ bulunan her molekül polar değildir.
            </p>
          </div>
          <CueReveal visible={cancelShow}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 shadow-sm">
              <div className="text-[18px] font-black text-emerald-950">Simetrik Geometri</div>
              <p className="mt-1 text-[17px] text-emerald-900">
                Zıt yönlü bağ dipolleri birbirini dengeler; molekül apolar olur.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}
