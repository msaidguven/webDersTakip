'use client';

import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';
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
  r2,
  useChemSfx,
} from './shared';

/** SAHNE 01 — ATOMLAR NEDEN BİR ARADA DURUR? (macro-focus) */
export function BagScene01Hook(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const metalFocus = hasReachedCue(props, 'Bir metal parçası', 0.08);
  const saltFocus = hasReachedCue(props, 'bir tuz kristali kırılabilir', 0.22);
  const h2Focus = hasReachedCue(props, 'iki hidrojen atomu', 0.42);
  const interactT = easeOutCubic(
    cueProgress(props, 'elektronlarıyla farklı biçimlerde etkileşir', 0.58, 0.78, 1.4)
  );
  const threeShow = hasReachedCue(props, 'üç temel bağ türünün', 0.82);

  useChemSfx(saltFocus, props.isPlaying, 'soft-pop', 0.14);
  useChemSfx(threeShow, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Atomlar Neden Bir Arada Durur?" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-3 gap-4">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 flex items-center justify-center text-[24px] font-black text-sky-900">
            Metalik Bağ
          </div>
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 flex items-center justify-center text-[24px] font-black text-amber-900">
            İyonik Bağ
          </div>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex items-center justify-center text-[24px] font-black text-emerald-900">
            Kovalent Bağ
          </div>
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Atomlar Neden Bir Arada Durur?"
      eyebrow="9. Sınıf • Kimya • Çeşitlilik"
      title="Atomlar Neden Bir Arada Durur?"
      tag="3 Temel Etkileşim"
      caption={threeShow ? 'Üç temel bağ türü: Metalik, İyonik ve Kovalent Bağ' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* 1. Metalik Etkileşim (t=0 görünür) */}
        <div
          className={`min-h-0 overflow-hidden rounded-2xl bg-white border-2 p-5 flex flex-col gap-3 shadow-sm transition-colors duration-300 ${
            metalFocus ? 'border-sky-400' : 'border-slate-200'
          }`}
        >
          <div className="shrink-0 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[16px] font-bold">
              Metalik Yapı
            </span>
            <span className="text-[15px] font-semibold text-sky-800">Şekil Alabilir</span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
            <svg viewBox="0 0 280 200" className="w-full h-full">
              {[0, 1, 2].map((col) =>
                [0, 1].map((row) => {
                  const cx = 65 + col * 75;
                  const cy = 62 + row * 72;
                  return (
                    <g key={`${col}-${row}`}>
                      <circle cx={cx} cy={cy} r={22} fill="#FFEDD5" stroke="#EA580C" strokeWidth={2.5} />
                      <text x={cx} y={cy + 6} textAnchor="middle" fontSize="16" fontWeight="800" fill="#9A3412">
                        M⁺
                      </text>
                    </g>
                  );
                })
              )}
              {[0, 1, 2, 3, 4].map((i) => {
                const ex = n2(45 + ((i * 52 + interactT * 90) % 200));
                const ey = n2(40 + ((i * 37) % 120));
                return <circle key={i} cx={ex} cy={ey} r={7} fill={CHEM_COLORS.electron} />;
              })}
            </svg>
          </div>
          <div className="shrink-0 text-center text-[17px] font-bold text-slate-900">
            Serbest elektron denizi
          </div>
        </div>

        {/* 2. İyonik Kristal */}
        <CueReveal visible={saltFocus} className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-400 p-5 flex flex-col gap-3 shadow-sm">
            <div className="shrink-0 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[16px] font-bold">
                Tuz Kristali
              </span>
              <span className="text-[15px] font-semibold text-amber-800">Kırılgan</span>
            </div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
              <svg viewBox="0 0 280 200" className="w-full h-full">
                {[0, 1, 2, 3].map((col) =>
                  [0, 1, 2].map((row) => {
                    const isPos = (col + row) % 2 === 0;
                    const cx = 58 + col * 55;
                    const cy = 48 + row * 52;
                    return (
                      <g key={`${col}-${row}`}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={18}
                          fill={isPos ? '#FFEDD5' : '#DBEAFE'}
                          stroke={isPos ? '#EA580C' : '#2563EB'}
                          strokeWidth={2.5}
                        />
                        <text
                          x={cx}
                          y={cy + 5}
                          textAnchor="middle"
                          fontSize="14"
                          fontWeight="800"
                          fill={isPos ? '#9A3412' : '#1E40AF'}
                        >
                          {isPos ? '+' : '−'}
                        </text>
                      </g>
                    );
                  })
                )}
              </svg>
            </div>
            <div className="shrink-0 text-center text-[17px] font-bold text-slate-900">
              Elektron alışverişi & zıt yükler
            </div>
          </div>
        </CueReveal>

        {/* 3. Kovalent Molekül */}
        <CueReveal visible={h2Focus} className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-400 p-5 flex flex-col gap-3 shadow-sm">
            <div className="shrink-0 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[16px] font-bold">
                H₂ Molekülü
              </span>
              <span className="text-[15px] font-semibold text-emerald-800">Ortaklaşma</span>
            </div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
              <svg viewBox="0 0 280 200" className="w-full h-full">
                {(() => {
                  const dx = n2(lerp(56, 34, interactT));
                  return (
                    <>
                      <circle cx={140 - dx} cy={100} r={44} fill="#ECFDF5" stroke="#059669" strokeWidth={2.5} fillOpacity={0.65} />
                      <circle cx={140 + dx} cy={100} r={44} fill="#ECFDF5" stroke="#059669" strokeWidth={2.5} fillOpacity={0.65} />
                      <circle cx={140 - dx - 8} cy={100} r={14} fill="#059669" />
                      <text x={140 - dx - 8} y={105} textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">
                        H
                      </text>
                      <circle cx={140 + dx + 8} cy={100} r={14} fill="#059669" />
                      <text x={140 + dx + 8} y={105} textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">
                        H
                      </text>
                      <circle cx={140} cy={90} r={6} fill={CHEM_COLORS.electron} />
                      <circle cx={140} cy={110} r={6} fill={CHEM_COLORS.electron} />
                    </>
                  );
                })()}
              </svg>
            </div>
            <div className="shrink-0 text-center text-[17px] font-bold text-slate-900">
              Ortak kullanılan elektron çifti
            </div>
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 02 — METALLER ELEKTRONLARINI NEDEN KOLAY BIRAKIR? (data-visualization) */
export function BagScene02MetalIonization(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const weakHold = hasReachedCue(props, 'zayıf tutulur', 0.25);
  const ionEnergy = hasReachedCue(props, 'iyonlaşma enerjileri', 0.42);
  const leaveT = easeOutCubic(cueProgress(props, 'serbest bırakabilirler', 0.55, 0.85, 1.5));
  const reasonDone = hasReachedCue(props, 'ilk nedeni budur', 0.85);

  useChemSfx(leaveT > 0.3, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Metaller Elektronlarını Neden Kolay Bırakır?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-sky-300 flex items-center justify-center text-[30px] font-black text-sky-900">
          Düşük İyonlaşma Enerjisi → Serbest e⁻
        </div>
      </ChemStage>
    );
  }

  const electronX = n2(lerp(420, 610, leaveT));
  const electronY = n2(lerp(200, 120, leaveT));

  return (
    <ChemStage
      ariaLabel="Metaller Elektronlarını Neden Kolay Bırakır?"
      eyebrow="Metalik Bağ • Temel Neden"
      title="Metaller Elektronlarını Neden Kolay Bırakır?"
      tag="Düşük İyonlaşma Enerjisi"
      caption={reasonDone ? 'Metalik bağın ilk nedeni: kolayca serbest bırakılan valans elektronları' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Atom Bohr/Katman Modeli */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 680 400" className="w-full h-full">
            {/* Katmanlar */}
            <circle cx={260} cy={200} r={65} fill="none" stroke="#CBD5E1" strokeWidth={2} />
            <circle cx={260} cy={200} r={115} fill="none" stroke="#CBD5E1" strokeWidth={2} />
            <circle
              cx={260}
              cy={200}
              r={160}
              fill="none"
              stroke={weakHold ? '#F59E0B' : '#94A3B8'}
              strokeWidth={weakHold ? 3 : 2}
              strokeDasharray="8 6"
            />
            {/* Çekirdek */}
            <circle cx={260} cy={200} r={34} fill="#FFEDD5" stroke="#EA580C" strokeWidth={3} />
            <text x={260} y={206} textAnchor="middle" fontSize="20" fontWeight="900" fill="#9A3412">
              +11 Na
            </text>
            {/* İç elektronlar */}
            {[0, 180].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={Number((260 + 65 * Math.cos(rad)).toFixed(2))}
                  cy={Number((200 + 65 * Math.sin(rad)).toFixed(2))}
                  r={7}
                  fill="#64748B"
                />
              );
            })}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={Number((260 + 115 * Math.cos(rad)).toFixed(2))}
                  cy={Number((200 + 115 * Math.sin(rad)).toFixed(2))}
                  r={7}
                  fill="#64748B"
                />
              );
            })}
            {/* Zayıf çekim çizgisi */}
            <line
              x1={294}
              y1={200}
              x2={electronX - 16}
              y2={electronY}
              stroke={weakHold ? '#F59E0B' : '#94A3B8'}
              strokeWidth={2}
              strokeDasharray="5 5"
            />
            {/* Valans elektronu */}
            <circle cx={electronX} cy={electronY} r={14} fill={CHEM_COLORS.electron} />
            <text x={electronX} y={electronY + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">
              e⁻
            </text>
            <text x={electronX} y={electronY + 32} textAnchor="middle" fontSize="15" fontWeight="700" fill="#0369A1">
              {leaveT > 0.4 ? 'Serbest Valans e⁻' : 'Dış Katman e⁻'}
            </text>
          </svg>
        </div>

        {/* Sağ: Sıralı bilgi kartları */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[15px] font-bold uppercase tracking-wide text-sky-700">1. Gözlem</div>
            <div className="mt-1 text-[22px] font-extrabold text-slate-900">
              Dış katman elektronu çekirdekten uzaktır
            </div>
            <p className="mt-1 text-[17px] text-slate-700">
              Çekirdeğin valans elektronu üzerindeki çekimi görece zayıftır.
            </p>
          </div>

          <CueReveal visible={ionEnergy}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 shadow-sm">
              <div className="text-[15px] font-bold uppercase tracking-wide text-amber-800">
                2. Enerji Özelliği
              </div>
              <div className="mt-1 text-[21px] font-extrabold text-amber-950">
                Düşük İyonlaşma Enerjisi &amp; Elektronegatiflik
              </div>
              <p className="mt-1 text-[17px] text-amber-900">
                Elektron koparmak için az enerji gerekir; elektron çekme eğilimi düşüktür.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 03 — ELEKTRON DENİZİ NASIL OLUŞUR? (spatial-transformation) */
export function BagScene03ElectronSea(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = easeInOutCubic(
    cueProgress(props, 'bütün yapısı boyunca hareket edebilir', 0.2, 0.55, 2.0)
  );
  const showCation = hasReachedCue(props, 'pozitif yüklü katyonlara dönüşür', 0.48);
  const showSea = hasReachedCue(props, 'elektron denizi', 0.68);
  const zoomAll = hasReachedCue(props, 'aynı kristal yapı içerisinde', 0.84);

  useChemSfx(showSea, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Elektron Denizi Modeli" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-sky-50 border-2 border-sky-300 flex items-center justify-center text-[30px] font-black text-sky-900">
          Pozitif Katyonlar + Elektron Denizi
        </div>
      </ChemStage>
    );
  }

  const cols = [0, 1, 2, 3];
  const rows = [0, 1, 2];

  return (
    <ChemStage
      ariaLabel="Elektron Denizi Nasıl Oluşur?"
      eyebrow="Metalik Bağ • Model Kurma"
      title="Elektron Denizi Nasıl Oluşur?"
      tag="KİM.9.2.1"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg
            viewBox="0 0 720 440"
            className="w-full h-full transition-transform duration-500"
            style={{ transform: `scale(${zoomAll ? '1.03' : '1.00'})` }}
          >
            {/* Elektron denizi arka plan bulutu */}
            <rect
              x={55}
              y={42}
              width={610}
              height={356}
              rx={28}
              fill="#E0F2FE"
              fillOpacity={showSea ? 0.65 : 0.25}
              stroke="#38BDF8"
              strokeWidth={2}
            />
            {/* Sabit metal katyon örgüsü */}
            {rows.map((r) =>
              cols.map((c) => {
                const cx = 150 + c * 140;
                const cy = 110 + r * 110;
                return (
                  <g key={`${r}-${c}`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={32}
                      fill={showCation ? '#FFEDD5' : '#F1F5F9'}
                      stroke={showCation ? '#EA580C' : '#64748B'}
                      strokeWidth={3}
                    />
                    <text
                      x={cx}
                      y={cy + 7}
                      textAnchor="middle"
                      fontSize="20"
                      fontWeight="900"
                      fill={showCation ? '#9A3412' : '#334155'}
                    >
                      {showCation ? 'M⁺' : 'M'}
                    </text>
                  </g>
                );
              })
            )}
            {/* Serbest hareket eden elektronlar (katyonlar arası koridorlarda) */}
            {Array.from({ length: 12 }).map((_, idx) => {
              const baseX = 85 + (idx % 4) * 140;
              const baseY = 62 + Math.floor(idx / 4) * 110;
              const phase = idx * 0.9 + moveT * Math.PI * 2;
              const ex = Number((baseX + Math.cos(phase) * 18).toFixed(2));
              const ey = Number((baseY + Math.sin(phase) * 12).toFixed(2));
              return (
                <g key={idx}>
                  <circle cx={ex} cy={ey} r={9} fill={CHEM_COLORS.electron} />
                  <text x={ex} y={ey + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF">
                    e⁻
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[18px] font-extrabold text-slate-900">1. Katyon Örgüsü</div>
            <p className="mt-1 text-[17px] text-slate-700">
              Elektronunu bırakan metal atomları sabit noktalarda pozitif katyonlara dönüşür.
            </p>
          </div>
          <CueReveal visible={showSea}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-5 shadow-sm">
              <div className="text-[18px] font-extrabold text-sky-950">2. Elektron Denizi</div>
              <p className="mt-1 text-[17px] text-sky-900">
                Valans elektronları tek bir atoma bağlı kalmaz; tüm kristal boyunca serbest dolaşır.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 04 — METALİK BAĞIN ASIL KUVVETİ (before-after) */
export function BagScene04MetallicAttraction(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pullT = easeInOutCubic(cueProgress(props, 'elektrostatik olarak çeker', 0.18, 0.42, 1.5));
  const bondLabel = hasReachedCue(props, 'metalik bağ denir', 0.4);
  const notPair = hasReachedCue(props, 'tek bir atom çifti arasında kurulmaz', 0.56);
  const fullLattice = hasReachedCue(props, 'bütün kristal örgü boyunca', 0.74);

  useChemSfx(bondLabel, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Metalik Bağ: Elektrostatik Çekim" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-orange-300 flex items-center justify-center text-[28px] font-black text-slate-900">
          Katyon (+) ↔ Elektron Denizi (−)
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Metalik Bağ: Elektrostatik Çekim"
      eyebrow="Metalik Bağ • Kuvvetin Kaynağı"
      title="Metalik Bağ: Elektrostatik Çekim"
      tag="Tüm Kristal Örgü"
      caption={notPair ? 'Dikkat: Metalik bağ tek bir atom çifti arasında değil, tüm kristal boyunca kurulur.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 640 380" className="w-full h-full">
            <rect x={40} y={30} width={560} height={320} rx={24} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2} />
            {/* Çok yönlü elektrostatik çekim çizgileri */}
            {[0, 1, 2].map((c) =>
              [0, 1].map((r) => {
                const cx = 140 + c * 180;
                const cy = 115 + r * 145;
                const ex1 = cx - 60;
                const ex2 = cx + 60;
                return (
                  <g key={`${c}-${r}`} opacity={fullLattice ? 1 : 0.75}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={ex1}
                      y2={cy + 40}
                      stroke="#0284C7"
                      strokeWidth={2.5}
                      strokeDasharray="6 4"
                      opacity={r2(pullT)}
                    />
                    <line
                      x1={cx}
                      y1={cy}
                      x2={ex2}
                      y2={cy - 40}
                      stroke="#0284C7"
                      strokeWidth={2.5}
                      strokeDasharray="6 4"
                      opacity={r2(pullT)}
                    />
                    <circle cx={cx} cy={cy} r={28} fill="#FFEDD5" stroke="#EA580C" strokeWidth={3} />
                    <text x={cx} y={cy + 7} textAnchor="middle" fontSize="19" fontWeight="900" fill="#9A3412">
                      M⁺
                    </text>
                    <circle cx={ex1} cy={cy + 40} r={9} fill={CHEM_COLORS.electron} />
                    <circle cx={ex2} cy={cy - 40} r={9} fill={CHEM_COLORS.electron} />
                  </g>
                );
              })
            )}
          </svg>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="text-[16px] font-bold text-orange-700">Elektrostatik Çekim</div>
            <div className="mt-1 text-[22px] font-extrabold text-slate-900">
              Pozitif katyonlar (+) ile negatif elektron denizi (−) birbirini çeker
            </div>
          </div>
          <CueReveal visible={bondLabel}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-5 shadow-sm">
              <div className="text-[20px] font-black text-sky-950">Metalik Bağ</div>
              <p className="mt-1 text-[17px] text-sky-900">
                Tek bir çift arasında değil, bütün kristal örgü boyunca etkilidir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 05 — METALİK BAĞIN KUVVETİ NEYE BAĞLIDIR? (knowledge-challenge) */
export function BagScene05BondStrength(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const twoShow = hasReachedCue(props, 'iki önemli özellik vardır', 0.22);
  const chargeHigh = hasReachedCue(props, 'pozitif yüküdür', 0.42);
  const elecHigh = hasReachedCue(props, 'valans elektronlarının sayısıdır', 0.58);
  const stronger = hasReachedCue(props, 'bağın kuvveti de artar', 0.76);

  useChemSfx(stronger, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Metalik Bağın Kuvveti" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border-2 border-slate-300 flex items-center justify-center text-[24px] font-black text-slate-800">
            Düşük Yük &amp; Az e⁻
          </div>
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 flex items-center justify-center text-[24px] font-black text-sky-900">
            Yüksek Yük &amp; Çok e⁻ → Güçlü Bağ
          </div>
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Metalik Bağın Kuvveti Neye Bağlıdır?"
      eyebrow="Karşılaştırma • Bağ Kuvveti"
      title="Metalik Bağın Kuvveti Neye Bağlıdır?"
      tag="Yük ve Elektron Sayısı"
      caption={stronger ? 'Katyon yükü ve serbest elektron sayısı arttıkça metalik bağ kuvvetlenir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Düşük yük + az serbest elektron (t=0 görünür) */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 p-5 flex flex-col gap-3 shadow-sm">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">Kristal A (Düşük Yoğunluk)</span>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-[15px] font-bold">
              +1 Yük • 1 e⁻ / atom
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
            <svg viewBox="0 0 380 220" className="w-full h-full">
              {[0, 1, 2].map((c) =>
                [0, 1].map((r) => {
                  const cx = 85 + c * 105;
                  const cy = 65 + r * 85;
                  return (
                    <g key={`${c}-${r}`}>
                      <circle cx={cx} cy={cy} r={22} fill="#FFEDD5" stroke="#FB923C" strokeWidth={2.5} />
                      <text x={cx} y={cy + 6} textAnchor="middle" fontSize="16" fontWeight="800" fill="#9A3412">
                        +1
                      </text>
                      <circle cx={cx + 38} cy={cy + 20} r={6} fill={CHEM_COLORS.electron} />
                    </g>
                  );
                })
              )}
            </svg>
          </div>
          <div className="shrink-0 text-center text-[17px] font-semibold text-slate-700">
            Daha seyrek elektron denizi
          </div>
        </div>

        {/* Sağ: Yüksek yük + fazla serbest elektron */}
        <CueReveal visible={twoShow} className="col-span-6 min-h-0 flex">
          <div
            className={`w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 p-5 flex flex-col gap-3 shadow-sm ${
              stronger ? 'border-sky-500' : 'border-sky-300'
            }`}
          >
            <div className="shrink-0 flex items-center justify-between">
              <span className="text-[20px] font-black text-sky-950">Kristal B (Yüksek Yoğunluk)</span>
              <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[15px] font-bold">
                {chargeHigh ? '+2 / +3 Yük' : 'Yüksek Yük'} • {elecHigh ? 'Çok e⁻' : 'Elektronlar'}
              </span>
            </div>
            <div className="flex-1 min-h-0 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center">
              <svg viewBox="0 0 380 220" className="w-full h-full">
                {[0, 1, 2].map((c) =>
                  [0, 1].map((r) => {
                    const cx = 85 + c * 105;
                    const cy = 65 + r * 85;
                    return (
                      <g key={`${c}-${r}`}>
                        <circle cx={cx} cy={cy} r={24} fill="#FED7AA" stroke="#EA580C" strokeWidth={3} />
                        <text x={cx} y={cy + 6} textAnchor="middle" fontSize="16" fontWeight="900" fill="#7C2D12">
                          +2
                        </text>
                        <circle cx={cx - 35} cy={cy - 22} r={7} fill={CHEM_COLORS.electron} />
                        <circle cx={cx + 38} cy={cy + 22} r={7} fill={CHEM_COLORS.electron} />
                      </g>
                    );
                  })
                )}
              </svg>
            </div>
            <div className="shrink-0 text-center text-[17px] font-bold text-sky-950">
              {stronger ? 'Daha güçlü elektrostatik çekim' : 'Yoğun elektron denizi'}
            </div>
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 06 — METALLERDE ELEKTRİK İLETKENLİĞİ (interface-simulation) */
export function BagScene06Conductivity(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const flowT = easeInOutCubic(cueProgress(props, 'yönlü hareket edebilir', 0.2, 0.55, 1.8));
  const currentActive = hasReachedCue(props, 'yük akışı gerçekleşir', 0.45);
  const doorHandle = hasReachedCue(props, 'metal kapı koluna', 0.65);

  useChemSfx(currentActive, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Metallerde Elektrik İletkenliği" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/metal-numunesi.jpg`} alt="Metal numunesi" label="Metal Kristal" />
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 flex items-center justify-center text-[24px] font-black text-sky-900">
            Yönlü Elektron Akışı
          </div>
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Metallerde Elektrik İletkenliği"
      eyebrow="Metalik Bağ • Fiziksel Özellik"
      title="Metallerde Elektrik İletkenliği"
      tag="Yönlü Yük Akışı"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek Metal Numune Fotoğrafı */}
        <div className="col-span-5 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/metal-numunesi.jpg`}
            alt="Gerçek metal kristal numunesi"
            label="Gerçek Metal Numunesi"
            sublabel="Serbest elektronlar içerir"
            className="w-full"
          />
        </div>

        {/* Sağ: Yönlü elektron akışı simülasyonu + kapı kolu örneği */}
        <div className="col-span-7 min-h-0 flex flex-col gap-4">
          <div className="flex-1 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 p-4 flex flex-col gap-2 shadow-sm">
            <div className="shrink-0 flex items-center justify-between">
              <span className="text-[18px] font-bold text-slate-900">Elektrik Alan Uygulandığında</span>
              <span className="inline-flex items-center gap-1.5 text-[15px] font-bold text-sky-700">
                <Zap className="w-4 h-4" /> Yönlü Akış
              </span>
            </div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
              <svg viewBox="0 0 540 190" className="w-full h-full">
                <rect x={25} y={35} width={490} height={120} rx={18} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
                {[0, 1, 2, 3].map((i) => (
                  <g key={i}>
                    <circle cx={95 + i * 115} cy={95} r={22} fill="#FFEDD5" stroke="#EA580C" strokeWidth={2.5} />
                    <text x={95 + i * 115} y={101} textAnchor="middle" fontSize="16" fontWeight="800" fill="#9A3412">
                      M⁺
                    </text>
                  </g>
                ))}
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const ex = n2(55 + ((i * 75 + flowT * 260) % 430));
                  const ey = i % 2 === 0 ? 58 : 132;
                  return (
                    <g key={i}>
                      <circle cx={ex} cy={ey} r={8} fill={CHEM_COLORS.electron} />
                    </g>
                  );
                })}
                <line x1={65} y1={172} x2={465} y2={172} stroke="#0369A1" strokeWidth={3} />
                <polygon points="465,166 480,172 465,178" fill="#0369A1" />
                <text x={270} y={24} textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369A1">
                  Elektronların Yönlü Hareketi
                </text>
              </svg>
            </div>
          </div>

          <CueReveal visible={doorHandle} className="shrink-0">
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-5 py-4 flex items-center gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center shrink-0">
                <ArrowRight className="w-6 h-6 text-amber-800" />
              </div>
              <div>
                <div className="text-[18px] font-extrabold text-amber-950">
                  Günlük Örnek: Metal Kapı Kolu
                </div>
                <div className="text-[16px] text-amber-900">
                  Yün kazaktan sonra biriken yük, metal yüzeyde hızla iletilir ve küçük bir çarpma hissedilir.
                </div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}
