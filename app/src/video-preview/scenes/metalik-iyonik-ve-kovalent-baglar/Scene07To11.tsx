'use client';

import React from 'react';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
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
  n2,
  PhotoCard,
  useChemSfx,
} from './shared';

/** SAHNE 07 — İYONİK BAĞ: ELEKTRON ALIŞVERİŞİ (process-flow) */
export function BagScene07ElectronTransfer(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const naFocus = hasReachedCue(props, 'Sodyum bir metal', 0.14);
  const clFocus = hasReachedCue(props, 'klor ise bir ametaldir', 0.25);
  const transferT = easeInOutCubic(
    cueProgress(props, 'bir elektronu klor atomuna aktarır', 0.42, 0.68, 1.5)
  );
  const naPlus = hasReachedCue(props, 'Na artı iyonuna', 0.68);
  const clMinus = hasReachedCue(props, 'Cl eksi iyonunu', 0.8);

  useChemSfx(transferT > 0.5, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="İyonik Bağ: Elektron Alışverişi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center text-[28px] font-black text-slate-900">
          Na → e⁻ → Cl (Na⁺ + Cl⁻)
        </div>
      </ChemStage>
    );
  }

  const electronX = n2(lerp(295, 455, transferT));
  const electronY = Number((lerp(190, 190, transferT) - Math.sin(transferT * Math.PI) * 55).toFixed(2));

  return (
    <ChemStage
      ariaLabel="İyonik Bağ: Elektron Alışverişi"
      eyebrow="İyonik Bağ • Elektron Transferi"
      title="İyonik Bağ: Elektron Alışverişi"
      tag="KİM.9.2.2"
      caption={clMinus ? 'Elektron veren Na⁺ katyonu, elektron alan Cl⁻ anyonu oluşur.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 740 380" className="w-full h-full">
            {/* Sodyum Atomu / Katyonu */}
            <circle
              cx={185}
              cy={190}
              r={105}
              fill={naPlus ? '#FFEDD5' : '#F8FAFC'}
              stroke={naFocus ? '#EA580C' : '#94A3B8'}
              strokeWidth={3}
            />
            <circle cx={185} cy={190} r={34} fill="#EA580C" />
            <text x={185} y={197} textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF">
              {naPlus ? 'Na⁺' : 'Na'}
            </text>
            <text x={185} y={325} textAnchor="middle" fontSize="18" fontWeight="800" fill="#9A3412">
              {naPlus ? 'Sodyum Katyonu (+1)' : 'Sodyum (Metal)'}
            </text>

            {/* Klor Atomu / Anyonu */}
            <circle
              cx={555}
              cy={190}
              r={105}
              fill={clMinus ? '#DBEAFE' : '#F8FAFC'}
              stroke={clFocus ? '#2563EB' : '#94A3B8'}
              strokeWidth={3}
            />
            <circle cx={555} cy={190} r={34} fill="#2563EB" />
            <text x={555} y={197} textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF">
              {clMinus ? 'Cl⁻' : 'Cl'}
            </text>
            <text x={555} y={325} textAnchor="middle" fontSize="18" fontWeight="800" fill="#1E40AF">
              {clMinus ? 'Klorür Anyonu (−1)' : 'Klor (Ametal)'}
            </text>

            {/* Klorun 7 valans elektronu (sabit) */}
            {[30, 90, 150, 210, 270, 315, 45].map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={idx}
                  cx={Number((555 + 88 * Math.cos(rad)).toFixed(2))}
                  cy={Number((190 + 88 * Math.sin(rad)).toFixed(2))}
                  r={7}
                  fill="#1D4ED8"
                />
              );
            })}

            {/* Transfer edilen tek elektron (kaybolmaz, korunur) */}
            <path
              d="M 295 190 Q 375 110 455 190"
              fill="none"
              stroke="#0284C7"
              strokeWidth={2.5}
              strokeDasharray="6 6"
              opacity={transferT > 0.05 ? 0.85 : 0.2}
            />
            <circle cx={electronX} cy={electronY} r={14} fill={CHEM_COLORS.electron} />
            <text x={electronX} y={electronY + 5} textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFFFFF">
              e⁻
            </text>
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-orange-50 border border-orange-200 p-5 shadow-sm">
            <div className="text-[18px] font-black text-orange-950">Metal: Elektron Verir</div>
            <div className="mt-1 text-[20px] font-bold text-orange-900">Na → Na⁺ + e⁻</div>
          </div>
          <CueReveal visible={clFocus}>
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-5 shadow-sm">
              <div className="text-[18px] font-black text-blue-950">Ametal: Elektron Alır</div>
              <div className="mt-1 text-[20px] font-bold text-blue-900">Cl + e⁻ → Cl⁻</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 08 — ZIT YÜKLERİN ÇEKİMİ: İYONİK BAĞ (macro-focus) */
export function BagScene08OppositeAttraction(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pullT = easeOutCubic(cueProgress(props, 'birbirini çeker', 0.16, 0.4, 1.4));
  const ionicLabel = hasReachedCue(props, 'iyonik bağ olarak adlandırılır', 0.42);
  const distinction = hasReachedCue(props, 'aynı şey olmadığıdır', 0.6);
  const pullStep = hasReachedCue(props, 'iyonlar arasındaki çekimdir', 0.8);

  useChemSfx(ionicLabel, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Zıt Yüklerin Çekimi: İyonik Bağ" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-amber-400 flex items-center justify-center text-[28px] font-black text-slate-900">
          Na⁺ ↔ Cl⁻ Elektrostatik Çekim
        </div>
      </ChemStage>
    );
  }

  const sep = n2(lerp(130, 62, pullT));

  return (
    <ChemStage
      ariaLabel="Zıt Yüklerin Çekimi: İyonik Bağ"
      eyebrow="İyonik Bağ • Kavram Ayrımı"
      title="Zıt Yüklerin Çekimi: İyonik Bağ"
      tag="Transfer ≠ Bağ"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 640 380" className="w-full h-full">
            {/* Çekim alanı */}
            <ellipse
              cx={320}
              cy={190}
              rx={n2(sep + 85)}
              ry={95}
              fill="#FEF3C7"
              fillOpacity={ionicLabel ? 0.55 : 0.2}
              stroke="#F59E0B"
              strokeWidth={2}
              strokeDasharray="6 4"
            />
            {/* Na+ */}
            <circle cx={320 - sep} cy={190} r={52} fill="#FFEDD5" stroke="#EA580C" strokeWidth={3.5} />
            <text x={320 - sep} y={198} textAnchor="middle" fontSize="26" fontWeight="900" fill="#9A3412">
              Na⁺
            </text>
            {/* Cl- */}
            <circle cx={320 + sep} cy={190} r={58} fill="#DBEAFE" stroke="#2563EB" strokeWidth={3.5} />
            <text x={320 + sep} y={198} textAnchor="middle" fontSize="26" fontWeight="900" fill="#1E40AF">
              Cl⁻
            </text>
            {/* Çekim okları */}
            <line x1={320 - sep + 56} y1={190} x2={320 + sep - 62} y2={190} stroke="#D97706" strokeWidth={4} />
            {ionicLabel ? (
              <g>
                <rect x={225} y={300} width={190} height={38} rx={19} fill="#FEF3C7" stroke="#D97706" strokeWidth={2} />
                <text x={320} y={325} textAnchor="middle" fontSize="18" fontWeight="900" fill="#92400E">
                  İyonik Bağ
                </text>
              </g>
            ) : null}
          </svg>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[16px] font-bold text-amber-800">1. Adım: Elektron Transferi</div>
            <p className="mt-1 text-[19px] font-bold text-slate-900">
              Elektron aktarımı yalnızca zıt yüklü iyonları oluşturur.
            </p>
          </div>
          <CueReveal visible={distinction}>
            <div
              className={`rounded-2xl border-2 p-5 shadow-sm ${
                pullStep ? 'bg-amber-50 border-amber-400' : 'bg-white border-amber-200'
              }`}
            >
              <div className="text-[16px] font-bold text-amber-800">2. Adım: İyonik Bağ</div>
              <p className="mt-1 text-[19px] font-bold text-amber-950">
                İyonik bağ, oluşan Na⁺ ve Cl⁻ iyonları arasındaki elektrostatik çekimdir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 09 — SODYUM KLORÜRÜN OLUŞUMU (before-after) */
export function BagScene09NaClFormation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const heatGlow = easeOutCubic(cueProgress(props, 'ısı açığa çıkar', 0.25, 0.55, 1.4));
  const yellowLight = hasReachedCue(props, 'parlak sarı bir ışık', 0.45);
  const productReady = hasReachedCue(props, 'elektrostatik çekim', 0.72);

  useChemSfx(yellowLight, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Sodyum Klorürün Oluşumu" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-3 gap-4">
          <PhotoCard src={`${ASSET_BASE}/sodyum-metali.jpg`} alt="Sodyum metali" label="Na(k)" />
          <PhotoCard src={`${ASSET_BASE}/klor-gazi.jpg`} alt="Klor gazı" label="Cl₂(g)" />
          <PhotoCard src={`${ASSET_BASE}/nacl-kristali.jpg`} alt="NaCl kristali" label="NaCl(k)" />
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Sodyum Klorürün Oluşumu"
      eyebrow="Bilimsel Gözlem • Tepkime"
      title="Sodyum Klorürün Oluşumu"
      tag="Ekzotermik Tepkime"
      caption={productReady ? 'Na(k) + Cl₂(g) tepkimesiyle ısı ve sarı ışık açığa çıkar, NaCl kristali oluşur.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Girenler */}
        <div className="col-span-3 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/sodyum-metali.jpg`}
            alt="Sodyum metali numunesi"
            label="Sodyum (Na)"
            sublabel="Metal"
            className="w-full"
          />
        </div>
        <div className="col-span-3 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/klor-gazi.jpg`}
            alt="Klor gazı ampulü"
            label="Klor (Cl₂)"
            sublabel="Ametal gaz"
            className="w-full"
          />
        </div>

        {/* Tepkime ve Sarı Işık */}
        <div className="col-span-2 min-h-0 flex flex-col items-center justify-center gap-3">
          <div
            className="w-20 h-20 rounded-full border-2 flex items-center justify-center transition-all duration-300"
            style={{
              backgroundColor: yellowLight ? '#FEF08A' : '#FFFBEB',
              borderColor: yellowLight ? '#EAB308' : '#FDE68A',
              boxShadow: yellowLight ? `0 0 ${Math.round(heatGlow * 28)}px rgba(234, 179, 8, 0.75)` : 'none',
            }}
          >
            {yellowLight ? (
              <Sparkles className="w-10 h-10 text-amber-700" />
            ) : (
              <Flame className="w-9 h-9 text-amber-600" />
            )}
          </div>
          <ArrowRight className="w-9 h-9 text-amber-700" />
          <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-center text-[15px] font-bold text-amber-950">
            {yellowLight ? 'Sarı Işık & Isı' : 'Tepkime'}
          </div>
        </div>

        {/* Ürün: NaCl Kristali */}
        <div
          className={`col-span-4 min-h-0 flex transition-opacity duration-500 ${
            productReady ? 'opacity-100' : 'opacity-30'
          }`}
        >
          <PhotoCard
            src={`${ASSET_BASE}/nacl-kristali.jpg`}
            alt="Sodyum klorür kübik kristali"
            label="Sodyum Klorür (NaCl)"
            sublabel="İyonik kristal"
            className={`w-full ${productReady ? 'border-2 border-amber-500' : ''}`}
          />
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 10 — İYONİK KRİSTAL ÖRGÜ (spatial-transformation) */
export function BagScene10CrystalLattice(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const orderStart = hasReachedCue(props, 'rastgele dizilmez', 0.12);
  const sixCl = hasReachedCue(props, 'altı klorür iyonuyla', 0.52);
  const sixNa = hasReachedCue(props, 'altı sodyum iyonu', 0.72);

  useChemSfx(sixCl, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="İyonik Kristal Örgü" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/nacl-kristali.jpg`} alt="NaCl kristali" label="Gerçek NaCl Kristali" />
          <div className="rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center text-[24px] font-black text-slate-900">
            3B Kübik Örgü (1:6 Koordinasyon)
          </div>
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="İyonik Kristal Örgü"
      eyebrow="İyonik Bağ • 3B Yapı"
      title="İyonik Kristal Örgü"
      tag="6 Koordinasyon"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: 3x3 Düzenli İyonik Örgü Diyagramı */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col gap-2">
          <div className="shrink-0 flex items-center justify-between px-2">
            <span className="text-[18px] font-bold text-slate-900">3B Kübik Kristal Örgü Kesiti</span>
            <span className="text-[15px] font-semibold text-amber-800">
              {sixNa ? 'Her Cl⁻ çevresinde 6 Na⁺' : sixCl ? 'Her Na⁺ çevresinde 6 Cl⁻' : 'Düzenli Dizilim'}
            </span>
          </div>
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <svg viewBox="0 0 560 360" className="w-full h-full">
              {/* Bağlantı çizgileri */}
              {orderStart ? (
                <g stroke="#CBD5E1" strokeWidth={2.5}>
                  {[0, 1, 2].map((r) => (
                    <line key={`h-${r}`} x1={120} y1={85 + r * 95} x2={440} y2={85 + r * 95} />
                  ))}
                  {[0, 1, 2].map((c) => (
                    <line key={`v-${c}`} x1={120 + c * 160} y1={85} x2={120 + c * 160} y2={275} />
                  ))}
                </g>
              ) : null}

              {/* İyon düğümleri */}
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => {
                  const isNa = (r + c) % 2 === 0;
                  const cx = 120 + c * 160;
                  const cy = 85 + r * 95;
                  const isCenter = r === 1 && c === 1;
                  return (
                    <g key={`${r}-${c}`}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isNa ? 26 : 32}
                        fill={isNa ? '#FFEDD5' : '#DBEAFE'}
                        stroke={isCenter && sixCl ? '#D97706' : isNa ? '#EA580C' : '#2563EB'}
                        strokeWidth={isCenter && sixCl ? 4.5 : 3}
                      />
                      <text
                        x={cx}
                        y={cy + 6}
                        textAnchor="middle"
                        fontSize="18"
                        fontWeight="900"
                        fill={isNa ? '#9A3412' : '#1E40AF'}
                      >
                        {isNa ? 'Na⁺' : 'Cl⁻'}
                      </text>
                    </g>
                  );
                })
              )}
              <text x={280} y={342} textAnchor="middle" fontSize="15" fontWeight="700" fill="#475569">
                Ön ve arka düzlemlerdeki 2 iyonla birlikte toplam 6 komşu iyon bulunur.
              </text>
            </svg>
          </div>
        </div>

        {/* Sağ: Gerçek NaCl Kristali Fotoğrafı */}
        <div className="col-span-5 min-h-0 flex flex-col gap-4">
          <div className="flex-1 min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/nacl-kristali.jpg`}
              alt="Gerçek NaCl kristal örneği"
              label="Gerçek Halit (NaCl) Kristali"
              sublabel="Kübik yapı"
              className="w-full"
            />
          </div>
          <CueReveal visible={sixCl} className="shrink-0">
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 text-[17px] font-bold text-amber-950">
              Tekil NaCl molekülü yoktur; sürekli üç boyutlu kristal örgü vardır.
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 11 — İYONİK FORMÜLLER NEDEN YAZILIR? (interface-simulation) */
export function BagScene11IonicFormulas(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const plusOne = hasReachedCue(props, 'artı bir', 0.22);
  const minusOne = hasReachedCue(props, 'eksi birdir', 0.34);
  const zeroSum = hasReachedCue(props, 'toplam yük sıfır olur', 0.48);
  const noSingleMol = hasReachedCue(props, 'bağımsız NaCl molekülleri', 0.68);
  const ratioRule = hasReachedCue(props, 'en küçük bağıl oranını', 0.84);

  useChemSfx(zeroSum, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="İyonik Formüller Neden Yazılır?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center text-[30px] font-black text-slate-900">
          (+1) + (−1) = 0 → NaCl (1:1 Oran)
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="İyonik Formüller Neden Yazılır?"
      eyebrow="İyonik Bileşikler • Formül Mantığı"
      title="İyonik Formüller Neden Yazılır?"
      tag="Net Yük = 0"
      caption={ratioRule ? 'NaCl formülü bağımsız bir molekülü değil, 1:1 en küçük iyon oranını gösterir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Yük Dengesi Hesaplayıcı */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-center gap-5">
          <div className="flex items-center justify-center gap-4">
            <div className="px-6 py-4 rounded-2xl bg-orange-50 border-2 border-orange-300 text-center">
              <div className="text-[32px] font-black text-orange-900">Na⁺</div>
              <div className="text-[18px] font-bold text-orange-800">{plusOne ? '+1 yük' : 'Katyon'}</div>
            </div>
            <span className="text-[32px] font-black text-slate-700">+</span>
            <div className="px-6 py-4 rounded-2xl bg-blue-50 border-2 border-blue-300 text-center">
              <div className="text-[32px] font-black text-blue-900">Cl⁻</div>
              <div className="text-[18px] font-bold text-blue-800">{minusOne ? '−1 yük' : 'Anyon'}</div>
            </div>
            <span className="text-[32px] font-black text-slate-700">=</span>
            <div
              className={`px-7 py-4 rounded-2xl border-2 text-center transition-colors duration-300 ${
                zeroSum ? 'bg-emerald-50 border-emerald-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className={`text-[32px] font-black ${zeroSum ? 'text-emerald-900' : 'text-slate-500'}`}>
                {zeroSum ? '0' : '?'}
              </div>
              <div className="text-[17px] font-bold text-slate-700">Net Yük</div>
            </div>
          </div>

          <CueReveal visible={zeroSum}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-6 py-4 text-center">
              <span className="text-[28px] font-black text-amber-950">Formül: NaCl</span>
            </div>
          </CueReveal>
        </div>

        {/* Sağ: Bağımsız molekül yanılgısı */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={noSingleMol}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 shadow-sm">
              <div className="text-[18px] font-black text-rose-900">Yanlış Algı</div>
              <p className="mt-1 text-[18px] font-bold text-rose-950 line-through">
                Bağımsız tek bir NaCl molekülü
              </p>
            </div>
          </CueReveal>
          <CueReveal visible={ratioRule}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 shadow-sm">
              <div className="text-[18px] font-black text-emerald-900">Doğru Anlam</div>
              <p className="mt-1 text-[18px] font-bold text-emerald-950">
                Kristaldeki iyonların en küçük bağıl oranı (1 Na⁺ : 1 Cl⁻)
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}
