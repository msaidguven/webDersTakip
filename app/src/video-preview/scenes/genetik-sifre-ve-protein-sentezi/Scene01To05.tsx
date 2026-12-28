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
  BIO_COLORS,
  BasePill,
  BioPhotoCard,
  BioStage,
  CueReveal,
  FlowArrow,
  r2,
} from './shared';

/** SAHNE 01 — Hücrenin İçindeki Şifre (macro-focus) */
export function GsScene01HucreninIcindekiSifre(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const zoomP = cueProgress(props, 'bulunuyor', 0.1, 0.85, 2.5);
  const showNucleus = hasReachedCue(props, 'Vücudumuzdaki hücreler', 0.05);
  const showProteinHint = hasReachedCue(props, 'proteinleri nasıl üreteceklerini', 0.35);
  const showDnaFocus = hasReachedCue(props, 'bulunuyor', 0.68);

  const cellScale = lerp(1, 1.38, easeOutCubic(zoomP));

  return (
    <BioStage
      ariaLabel="Hücrenin içindeki genetik şifre"
      title="Hücrenin İçindeki Şifre"
      rightTag="Merak Kancası"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Hücre -> Çekirdek -> Gen Bölgesi yakınlaşma animasyonu */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[15px] font-extrabold text-teal-800 mb-2 shrink-0">
            Hücre → Çekirdek → Gen Bölgesi
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 640 360" className="w-full h-full">
              <g transform={`translate(${r2(320 * (1 - cellScale))}, ${r2(180 * (1 - cellScale))}) scale(${r2(cellScale)})`}>
                {/* Hücre zarı */}
                <ellipse
                  cx={320}
                  cy={180}
                  rx={250}
                  ry={142}
                  fill="#E0F2FE"
                  stroke="#0284C7"
                  strokeWidth={4}
                />
                <text x={115} y={76} fontSize={16} fontWeight={800} fill="#0369A1">
                  Hücre
                </text>

                {/* Çekirdek */}
                <circle
                  cx={320}
                  cy={180}
                  r={92}
                  fill={showNucleus ? '#CCFBF1' : '#E2E8F0'}
                  stroke="#0D9488"
                  strokeWidth={showNucleus ? 4 : 2}
                />
                <text x={320} y={108} textAnchor="middle" fontSize={16} fontWeight={800} fill="#0F766E">
                  Çekirdek
                </text>

                {/* DNA çift sarmalı ve parlayan gen bölgesi */}
                {Array.from({ length: 10 }).map((_, idx) => {
                  const x = 250 + idx * 15;
                  const wave = Number((Math.sin(idx * 0.7) * 26).toFixed(2));
                  const y1 = 180 + wave;
                  const y2 = 180 - wave;
                  const isGene = idx >= 3 && idx <= 6;
                  return (
                    <g key={idx}>
                      <line
                        x1={r2(x)}
                        y1={r2(y1)}
                        x2={r2(x)}
                        y2={r2(y2)}
                        stroke={isGene && showDnaFocus ? '#D97706' : '#0F766E'}
                        strokeWidth={isGene && showDnaFocus ? 4 : 2}
                      />
                      <circle
                        cx={r2(x)}
                        cy={r2(y1)}
                        r={isGene && showDnaFocus ? 6 : 4}
                        fill={isGene && showDnaFocus ? '#F59E0B' : '#0284C7'}
                      />
                      <circle
                        cx={r2(x)}
                        cy={r2(y2)}
                        r={isGene && showDnaFocus ? 6 : 4}
                        fill={isGene && showDnaFocus ? '#F59E0B' : '#0D9488'}
                      />
                    </g>
                  );
                })}
                {showDnaFocus && (
                  <rect
                    x={288}
                    y={142}
                    width={64}
                    height={76}
                    rx={12}
                    fill="rgba(245,158,11,0.16)"
                    stroke="#D97706"
                    strokeWidth={2.5}
                    strokeDasharray="6 4"
                  />
                )}
              </g>
            </svg>
          </div>
          <div className="mt-3 rounded-xl bg-teal-50 border border-teal-200 px-4 py-2.5 text-[18px] font-black text-teal-950 text-center shrink-0">
            Bir hücre, hangi proteini üreteceğini nereden bilir?
          </div>
        </div>

        {/* Sağ: Protein ipucu + Gerçek DNA Çift Sarmal Modeli */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <CueReveal visible={showProteinHint}>
            <div className="rounded-2xl bg-white/95 border border-sky-200 shadow-sm p-4">
              <div className="text-[14px] font-extrabold text-sky-700 uppercase tracking-wide">
                Protein İhtiyacı
              </div>
              <div className="text-[18px] font-bold text-slate-900 mt-1">
                Kas, enzim ve yapısal proteinlerin üretim talimatı
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showDnaFocus} className="min-h-0">
            <BioPhotoCard
              src="dna-double-helix.jpg"
              alt="DNA çift sarmal moleküler modeli"
              label="Genetik Bilginin Kaynağı: DNA"
              sublabel="NIH DNA çift sarmal modeli"
              accentColor={BIO_COLORS.teal}
              imgHeightClass="h-[220px]"
            />
          </CueReveal>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 02 — Dört Harften 64 Şifreye (data-visualization) */
export function GsScene02DortHarften64Sifreye(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showNames = hasReachedCue(props, 'adenin, timin, guanin ve sitozindir', 0.2);
  const showTriplets = hasReachedCue(props, 'üçerli gruplar hâlinde', 0.42);
  const show64 = hasReachedCue(props, 'altmış dörttür', 0.65);
  const show20 = hasReachedCue(props, 'yirmi çeşit amino asidin', 0.82);

  const nucleotides: Array<{ base: 'A' | 'T' | 'G' | 'C'; name: string }> = [
    { base: 'A', name: 'Adenin' },
    { base: 'T', name: 'Timin' },
    { base: 'G', name: 'Guanin' },
    { base: 'C', name: 'Sitozin' },
  ];

  return (
    <BioStage
      ariaLabel="Dört harften 64 şifreye genetik kod"
      title="Dört Harften 64 Şifreye"
      rightTag="4 × 4 × 4 = 64"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek DNA Nükleotit Modeli (t=0 görünür) */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <BioPhotoCard
            src="dna-molecule.jpg"
            alt="DNA nükleotit kimyasal yapısı"
            label="4 Nükleotit Alfabesi"
            sublabel="A, T, G, C bazları genetik bilgiyi kodlar"
            accentColor={BIO_COLORS.sky}
            imgHeightClass="h-[310px]"
          />
        </div>

        {/* Sağ: A, T, G, C -> 3'lü gruplar -> 64 -> 20 Amino Asit */}
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
            <div className="text-[14px] font-extrabold text-sky-800 mb-3">
              1. Dört Nükleotit
            </div>
            <div className="grid grid-cols-4 gap-3">
              {nucleotides.map((n) => (
                <div
                  key={n.base}
                  className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 flex flex-col items-center gap-1.5"
                >
                  <BasePill base={n.base} size="md" />
                  <span
                    className={`text-[14px] font-bold text-slate-800 transition-opacity duration-300 ${
                      showNames ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {n.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <CueReveal visible={showTriplets}>
            <div className="rounded-2xl bg-white/95 border border-teal-200 shadow-sm p-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-[14px] font-extrabold text-teal-800">
                  2. Üçlü Kombinasyonlar
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <BasePill base="A" size="sm" />
                  <BasePill base="T" size="sm" />
                  <BasePill base="G" size="sm" />
                  <span className="text-slate-400 font-black px-1">·</span>
                  <BasePill base="G" size="sm" />
                  <BasePill base="C" size="sm" />
                  <BasePill base="A" size="sm" />
                </div>
              </div>
              {show64 && (
                <div className="rounded-xl bg-sky-100 border-2 border-sky-400 px-5 py-2.5 text-center shrink-0">
                  <div className="text-[14px] font-bold text-sky-900">4 × 4 × 4</div>
                  <div className="text-[28px] font-black text-sky-950 leading-none mt-0.5">64 Şifre</div>
                </div>
              )}
            </div>
          </CueReveal>

          <CueReveal visible={show20}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4 flex items-center justify-between">
              <div className="text-[18px] font-black text-emerald-950">
                64 kodon → 20 çeşit amino asidi kodlar
              </div>
              <span className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-[18px] font-black shrink-0">
                20 Amino Asit
              </span>
            </div>
          </CueReveal>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 03 — Kodon ve Antikodonun Buluşması (spatial-transformation) */
export function GsScene03KodonVeAntikodon(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showCodon = hasReachedCue(props, 'kodon denir', 0.2);
  const showAnticodon = hasReachedCue(props, 'UAC antikodonu', 0.52);
  const dockP = cueProgress(props, 'UAC antikodonu', 0.48, 0.8, 1.4);
  const showMet = hasReachedCue(props, 'metiyonin amino asidi', 0.78);

  const trnaY = lerp(-42, 0, easeInOutCubic(dockP));

  return (
    <BioStage
      ariaLabel="Kodon ve antikodon eşleşmesi"
      title="Kodon ve Antikodonun Buluşması"
      rightTag="AUG ↔ UAC"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek tRNA 3B yapısı */}
        <div className="col-span-4 flex flex-col justify-center min-h-0 overflow-hidden">
          <BioPhotoCard
            src="trna-structure.png"
            alt="Transfer RNA 3B moleküler yapısı"
            label="tRNA (3B Yapı)"
            sublabel="Antikodon ucu ile mRNA kodonunu tanır"
            accentColor={BIO_COLORS.violet}
            imgHeightClass="h-[310px]"
          />
        </div>

        {/* Sağ: Kodon (mRNA) ve Antikodon (tRNA) buluşma animasyonu */}
        <div className="col-span-8 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="text-[15px] font-extrabold text-violet-800">
              mRNA Kodonu ↔ tRNA Antikodonu Eşleşmesi
            </span>
            {showMet && (
              <span className="px-3 py-1 rounded-full bg-amber-100 border border-amber-400 text-[14px] font-black text-amber-950">
                Taşınan: Metiyonin
              </span>
            )}
          </div>

          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 680 340" className="w-full h-full">
              {/* mRNA şeridi */}
              <rect x={60} y={248} width={560} height={36} rx={10} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
              <text x={82} y={272} fontSize={16} fontWeight={900} fill="#075985">
                mRNA
              </text>

              {/* AUG Kodonu */}
              {(['A', 'U', 'G'] as const).map((b, i) => {
                const bx = 260 + i * 68;
                return (
                  <g key={b + i}>
                    <rect
                      x={bx}
                      y={214}
                      width={52}
                      height={44}
                      rx={10}
                      fill={showCodon ? '#0D9488' : '#CBD5E1'}
                    />
                    <text x={bx + 26} y={243} textAnchor="middle" fontSize={22} fontWeight={900} fill="#FFFFFF">
                      {b}
                    </text>
                  </g>
                );
              })}
              {showCodon && (
                <text x={354} y={310} textAnchor="middle" fontSize={16} fontWeight={900} fill="#0F766E">
                  Kodon: AUG (mRNA)
                </text>
              )}

              {/* tRNA ve UAC antikodonu */}
              <g transform={`translate(0, ${r2(trnaY)})`}>
                <path
                  d="M275,92 C275,64 433,64 433,92 L418,148 L290,148 Z"
                  fill="#EDE9FE"
                  stroke="#7C3AED"
                  strokeWidth={3}
                />
                <text x={354} y={114} textAnchor="middle" fontSize={16} fontWeight={900} fill="#5B21B6">
                  tRNA
                </text>

                {(['U', 'A', 'C'] as const).map((b, i) => {
                  const bx = 260 + i * 68;
                  return (
                    <g key={b + i}>
                      <rect
                        x={bx}
                        y={144}
                        width={52}
                        height={44}
                        rx={10}
                        fill={showAnticodon ? '#7C3AED' : '#94A3B8'}
                      />
                      <text x={bx + 26} y={173} textAnchor="middle" fontSize={22} fontWeight={900} fill="#FFFFFF">
                        {b}
                      </text>
                      {dockP > 0.7 && (
                        <line
                          x1={bx + 26}
                          y1={190}
                          x2={bx + 26}
                          y2={212}
                          stroke="#D97706"
                          strokeWidth={3}
                          strokeDasharray="4 4"
                        />
                      )}
                    </g>
                  );
                })}

                {/* Metiyonin Amino Asidi */}
                {showMet && (
                  <g>
                    <circle cx={354} cy={46} r={24} fill="#FEF3C7" stroke="#D97706" strokeWidth={3} />
                    <text x={354} y={51} textAnchor="middle" fontSize={14} fontWeight={900} fill="#92400E">
                      Met
                    </text>
                  </g>
                )}
              </g>
            </svg>
          </div>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 04 — Santral Dogma: Bilginin Yolculuğu (process-flow) */
export function GsScene04SantralDogma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const arrow1P = cueProgress(props, "DNA'dan RNA'ya", 0.2, 0.45, 1.0);
  const arrow2P = cueProgress(props, 'RNA’daki şifre okunarak protein', 0.45, 0.72, 1.0);
  const showStages = hasReachedCue(props, 'transkripsiyon ve translasyon', 0.65);
  const showProtein = hasReachedCue(props, 'proteinlere dönüşür', 0.82);

  return (
    <BioStage
      ariaLabel="Santral dogma bilgi akışı"
      title="Santral Dogma: Bilginin Yolculuğu"
      rightTag="DNA → RNA → Protein"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-5 flex items-center justify-center">
          <svg viewBox="0 0 1060 320" className="w-full h-full">
            {/* DNA Kutusu */}
            <rect x={40} y={70} width={240} height={160} rx={22} fill="#E0F2FE" stroke="#0284C7" strokeWidth={3} />
            <text x={160} y={138} textAnchor="middle" fontSize={32} fontWeight={900} fill="#075985">
              DNA
            </text>
            <text x={160} y={176} textAnchor="middle" fontSize={16} fontWeight={700} fill="#0369A1">
              Genetik Bilgi Deposu
            </text>

            {/* Ok 1: Transkripsiyon */}
            <FlowArrow x1={296} y1={150} x2={402} y2={150} progress={arrow1P} color="#0D9488" strokeWidth={5} />
            {showStages && (
              <g>
                <rect x={294} y={88} width={114} height={32} rx={16} fill="#CCFBF1" stroke="#0D9488" strokeWidth={2} />
                <text x={351} y={109} textAnchor="middle" fontSize={14} fontWeight={900} fill="#0F766E">
                  Transkripsiyon
                </text>
              </g>
            )}

            {/* RNA Kutusu */}
            <rect x={414} y={70} width={240} height={160} rx={22} fill="#CCFBF1" stroke="#0D9488" strokeWidth={3} />
            <text x={534} y={138} textAnchor="middle" fontSize={32} fontWeight={900} fill="#0F766E">
              mRNA
            </text>
            <text x={534} y={176} textAnchor="middle" fontSize={16} fontWeight={700} fill="#115E59">
              Taşınan Şifre
            </text>

            {/* Ok 2: Translasyon */}
            <FlowArrow x1={670} y1={150} x2={776} y2={150} progress={arrow2P} color="#059669" strokeWidth={5} />
            {showStages && (
              <g>
                <rect x={672} y={88} width={104} height={32} rx={16} fill="#D1FAE5" stroke="#059669" strokeWidth={2} />
                <text x={724} y={109} textAnchor="middle" fontSize={14} fontWeight={900} fill="#065F46">
                  Translasyon
                </text>
              </g>
            )}

            {/* Protein Kutusu */}
            <rect
              x={788}
              y={70}
              width={240}
              height={160}
              rx={22}
              fill={showProtein ? '#D1FAE5' : '#F1F5F9'}
              stroke={showProtein ? '#059669' : '#94A3B8'}
              strokeWidth={3}
            />
            <text x={908} y={138} textAnchor="middle" fontSize={30} fontWeight={900} fill="#065F46">
              PROTEİN
            </text>
            <text x={908} y={176} textAnchor="middle" fontSize={16} fontWeight={700} fill="#047857">
              İşlevsel Molekül
            </text>
          </svg>
        </div>

        <CueReveal visible={showStages}>
          <div className="grid grid-cols-2 gap-4 shrink-0">
            <div className="rounded-2xl bg-teal-50 border border-teal-300 px-5 py-3 text-[18px] font-bold text-teal-950">
              1. Transkripsiyon: DNA’daki bilginin RNA’ya yazılması
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 px-5 py-3 text-[18px] font-bold text-emerald-950">
              2. Translasyon: RNA şifresinin proteine dönüştürülmesi
            </div>
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 05 — Transkripsiyon: DNA'dan mRNA'ya (macro-focus) */
export function GsScene05Transkripsiyon(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showEnzyme = hasReachedCue(props, 'RNA polimeraz enzimi', 0.22);
  const showTemplate = hasReachedCue(props, 'kalıp ipliği', 0.45);
  const mrnaP = cueProgress(props, 'RNA nükleotitleri', 0.52, 0.85, 2.2);
  const showDirection = hasReachedCue(props, "5' ucundan 3' ucuna", 0.78);

  const enzymeX = lerp(160, 420, easeInOutCubic(mrnaP));

  return (
    <BioStage
      ariaLabel="Transkripsiyon mekanizması"
      title="Transkripsiyon: DNA’dan mRNA’ya"
      rightTag="mRNA: 5’ → 3’"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek RNA polimeraz görseli */}
        <div className="col-span-4 flex flex-col justify-center min-h-0 overflow-hidden">
          <BioPhotoCard
            src="rna-polymerase.png"
            alt="RNA polimeraz moleküler yapısı"
            label="RNA Polimeraz"
            sublabel="Kalıp DNA (3’→5’) üzerinden 5’→3’ yönünde mRNA sentezler"
            accentColor={BIO_COLORS.teal}
            imgHeightClass="h-[290px]"
          />
        </div>

        {/* Sağ: Transkripsiyon kabarcığı canlı animasyonu */}
        <div className="col-span-8 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[15px] font-extrabold text-teal-800 mb-2 shrink-0">
            Transkripsiyon = Yazılma
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 680 340" className="w-full h-full">
              {/* Üst DNA ipliği (anlamlı / kodlayıcı) */}
              <path
                d="M 40 120 L 180 120 C 230 120, 250 75, 340 75 C 430 75, 450 120, 500 120 L 640 120"
                fill="none"
                stroke="#0284C7"
                strokeWidth={5}
              />
              {/* Alt DNA ipliği (kalıp 3' -> 5') */}
              <path
                d="M 40 210 L 180 210 C 230 210, 250 255, 340 255 C 430 255, 450 210, 500 210 L 640 210"
                fill="none"
                stroke={showTemplate ? '#D97706' : '#0D9488'}
                strokeWidth={showTemplate ? 6 : 4}
              />
              <text x={52} y={236} fontSize={14} fontWeight={800} fill="#B45309">
                Kalıp DNA (3’ → 5’)
              </text>

              {/* RNA Polimeraz */}
              {showEnzyme && (
                <g transform={`translate(${r2(enzymeX - 240)}, 0)`}>
                  <ellipse cx={280} cy={165} rx={78} ry={58} fill="rgba(13,148,136,0.16)" stroke="#0D9488" strokeWidth={3} />
                  <text x={280} y={136} textAnchor="middle" fontSize={14} fontWeight={900} fill="#0F766E">
                    RNA Polimeraz
                  </text>
                </g>
              )}

              {/* Sentezlenen mRNA */}
              {mrnaP > 0.05 && (
                <g>
                  <line
                    x1={190}
                    y1={172}
                    x2={r2(190 + 270 * easeOutCubic(mrnaP))}
                    y2={172}
                    stroke="#059669"
                    strokeWidth={6}
                    strokeLinecap="round"
                  />
                  {(['A', 'U', 'G', 'C', 'A', 'U'] as const).map((b, i) => {
                    const visible = mrnaP > i * 0.14;
                    if (!visible) return null;
                    const x = 210 + i * 38;
                    return (
                      <g key={b + i}>
                        <rect x={x} y={154} width={28} height={28} rx={6} fill="#059669" />
                        <text x={x + 14} y={174} textAnchor="middle" fontSize={15} fontWeight={900} fill="#FFFFFF">
                          {b}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}

              {showDirection && (
                <g>
                  <FlowArrow x1={210} y1={296} x2={460} y2={296} progress={1} color="#059669" strokeWidth={4} />
                  <text x={335} y={286} textAnchor="middle" fontSize={15} fontWeight={900} fill="#047857">
                    Yeni mRNA: 5’ → 3’ yönünde uzar
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </div>
    </BioStage>
  );
}
