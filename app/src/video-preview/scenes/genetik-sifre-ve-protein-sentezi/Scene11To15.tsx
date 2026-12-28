'use client';

import React from 'react';
import {
  cueProgress,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  BIO_COLORS,
  BioPhotoCard,
  BioStage,
  CueReveal,
  FlowArrow,
  r2,
} from './shared';

/** SAHNE 11 — Polizom: Tek Mesajla Çok Sayıda Protein (data-visualization) */
export function GsScene11Polizom(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showMultiple = hasReachedCue(props, 'birden fazla ribozom', 0.42);
  const showPolysome = hasReachedCue(props, 'polizom denir', 0.62);
  const moveP = cueProgress(props, 'çok sayıda üretilebilir', 0.45, 0.92, 2.0);

  return (
    <BioStage
      ariaLabel="Polizom yapısı ve hızlı protein üretimi"
      title="Polizom: Tek Mesajla Çok Sayıda Protein"
      rightTag="Hızlı Protein Üretimi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek Polizom Elektron Mikroskopisi */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <BioPhotoCard
            src="polysome.jpg"
            alt="Polizom elektron mikroskop görüntüsü"
            label="Polizom (Mikroskopi)"
            sublabel="Aynı mRNA üzerinde dizili çok sayıda ribozom"
            accentColor={BIO_COLORS.violet}
            imgHeightClass="h-[290px]"
          />
        </div>

        {/* Sağ: Tek mRNA üzerinde eş zamanlı 4 ribozom animasyonu */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[15px] font-extrabold text-violet-800 mb-2 shrink-0">
            Tek mRNA + Çok Sayıda Ribozom = Polizom
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 640 340" className="w-full h-full">
              {/* Tek mRNA */}
              <rect x={40} y={200} width={560} height={24} rx={8} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
              <text x={44} y={250} fontSize={14} fontWeight={900} fill="#075985">
                Tek mRNA
              </text>

              {/* 4 Ribozom */}
              {[0, 1, 2, 3].map((idx) => {
                const visible = idx === 0 || showMultiple;
                if (!visible) return null;
                const baseX = 120 + idx * 120 + moveP * 28;
                return (
                  <g key={idx} transform={`translate(${r2(baseX)}, 0)`}>
                    <ellipse cx={0} cy={196} rx={42} ry={34} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={3} />
                    <text x={0} y={202} textAnchor="middle" fontSize={13} fontWeight={900} fill="#5B21B6">
                      R{idx + 1}
                    </text>
                    {/* Uzayan protein zinciri */}
                    {Array.from({ length: idx + 2 }).map((_, j) => (
                      <circle
                        key={j}
                        cx={r2(j * 10 - 12)}
                        cy={r2(142 - j * 14)}
                        r={7}
                        fill="#059669"
                      />
                    ))}
                  </g>
                );
              })}

              {showPolysome && (
                <text x={320} y={276} textAnchor="middle" fontSize={18} fontWeight={900} fill="#047857">
                  Aynı proteinden kısa sürede çok sayıda üretilir
                </text>
              )}
            </svg>
          </div>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 12 — Genetik Mühendisliği ve Biyoteknoloji (before-after) */
export function GsScene12GenetikMuhendisligiBiyoteknoloji(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showEng = hasReachedCue(props, 'genetik mühendisliği denir', 0.2);
  const showBiotech = hasReachedCue(props, 'biyoteknoloji', 0.52);
  const showSectors = hasReachedCue(props, 'sağlık, tarım ve endüstri', 0.78);

  return (
    <BioStage
      ariaLabel="Genetik mühendisliği ve biyoteknoloji"
      title="Genetik Mühendisliği ve Biyoteknoloji"
      rightTag="Yöntem vs Uygulama"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Genetik Mühendisliği */}
        <div className="col-span-6 rounded-2xl bg-white/95 border-2 border-teal-300 shadow-sm p-5 flex flex-col justify-between min-h-0 overflow-hidden">
          <div>
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-[13px] font-extrabold">
              Yöntem
            </span>
            <h3 className="text-[26px] font-black text-slate-900 mt-3">
              Genetik Mühendisliği
            </h3>
            <p className="text-[17px] font-semibold text-slate-700 mt-2 leading-relaxed">
              DNA üzerinde laboratuvar ortamında değişiklik yaparak canlılara yeni özellikler kazandırır.
            </p>
          </div>
          <div
            className={`mt-4 rounded-xl bg-teal-50 border border-teal-200 p-4 transition-opacity duration-500 ${
              showEng ? 'opacity-100' : 'opacity-40'
            }`}
          >
            <div className="text-[16px] font-black text-teal-950">
              Genetik yapıya doğrudan müdahale
            </div>
          </div>
        </div>

        {/* Sağ: Biyoteknoloji */}
        <div
          className={`col-span-6 rounded-2xl bg-white/95 border-2 border-sky-300 shadow-sm p-5 flex flex-col justify-between min-h-0 overflow-hidden transition-opacity duration-500 ${
            showBiotech ? 'opacity-100' : 'opacity-30'
          }`}
        >
          <div>
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[13px] font-extrabold">
              Uygulama Alanı
            </span>
            <h3 className="text-[26px] font-black text-slate-900 mt-3">
              Biyoteknoloji
            </h3>
            <p className="text-[17px] font-semibold text-slate-700 mt-2 leading-relaxed">
              Canlılardan veya bileşenlerinden yararlanarak yeni ürünler geliştirir.
            </p>
          </div>
          <CueReveal visible={showSectors}>
            <div className="grid grid-cols-3 gap-3 mt-4">
              {['Sağlık', 'Tarım', 'Endüstri'].map((area) => (
                <div
                  key={area}
                  className="rounded-xl bg-sky-100 border border-sky-300 py-3 text-center text-[16px] font-black text-sky-950"
                >
                  {area}
                </div>
              ))}
            </div>
          </CueReveal>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 13 — Geleneksel ve Modern Biyoteknoloji (timeline-map) */
export function GsScene13GelenekselModernBiyoteknoloji(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showCross = hasReachedCue(props, 'melezleme', 0.2);
  const showArt = hasReachedCue(props, 'yapay döllenme', 0.35);
  const showPoly = hasReachedCue(props, 'poliploidi', 0.48);
  const showModern = hasReachedCue(props, 'aşı, antikor ve antibiyotik', 0.65);
  const showTissue = hasReachedCue(props, 'yapay doku çalışmaları', 0.84);

  return (
    <BioStage
      ariaLabel="Geleneksel ve modern biyoteknoloji"
      title="Geleneksel ve Modern Biyoteknoloji"
      rightTag="Islah → Moleküler Üretim"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Geleneksel Islah */}
        <div className="col-span-6 rounded-2xl bg-amber-50/90 border-2 border-amber-300 shadow-sm p-5 flex flex-col justify-between min-h-0 overflow-hidden">
          <div className="text-[22px] font-black text-amber-950 shrink-0">
            Geleneksel Islah Yöntemleri
          </div>
          <div className="space-y-3 my-auto">
            <div className={`rounded-xl bg-white border border-amber-200 p-3.5 transition-opacity ${showCross ? 'opacity-100' : 'opacity-50'}`}>
              <div className="text-[18px] font-black text-slate-900">Melezleme</div>
              <div className="text-[14px] font-semibold text-slate-600">Farklı özellikteki bireylerin çaprazlanması</div>
            </div>
            <CueReveal visible={showArt}>
              <div className="rounded-xl bg-white border border-amber-200 p-3.5">
                <div className="text-[18px] font-black text-slate-900">Yapay Döllenme</div>
                <div className="text-[14px] font-semibold text-slate-600">Üreme hücrelerinin kontrollü birleştirilmesi</div>
              </div>
            </CueReveal>
            <CueReveal visible={showPoly}>
              <div className="rounded-xl bg-white border border-amber-200 p-3.5">
                <div className="text-[18px] font-black text-slate-900">Poliploidi</div>
                <div className="text-[14px] font-semibold text-slate-600">Kromozom setlerinin çoğaltılması (3n, 4n)</div>
              </div>
            </CueReveal>
          </div>
        </div>

        {/* Sağ: Modern Biyoteknoloji */}
        <div className="col-span-6 rounded-2xl bg-teal-50/90 border-2 border-teal-300 shadow-sm p-5 flex flex-col justify-between min-h-0 overflow-hidden">
          <div className="text-[22px] font-black text-teal-950 shrink-0">
            Modern Biyoteknoloji
          </div>
          <div className="space-y-3 my-auto">
            <CueReveal visible={showModern}>
              <div className="grid grid-cols-3 gap-3">
                {['Aşı', 'Antikor', 'Antibiyotik'].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-white border-2 border-teal-300 p-4 text-center text-[18px] font-black text-teal-950"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </CueReveal>
            <CueReveal visible={showTissue}>
              <div className="rounded-xl bg-white border border-teal-200 p-4">
                <div className="text-[18px] font-black text-slate-900">Yapay Doku Çalışmaları</div>
                <div className="text-[14px] font-semibold text-slate-600">
                  Laboratuvarda hücre ve doku üretimi
                </div>
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 14 — Gen Klonlaması: DNA'nın Kesilmesi ve Birleştirilmesi (process-flow) */
export function GsScene14GenKlonlamasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showCut = hasReachedCue(props, 'Restriksiyon enzimi', 0.25);
  const showPlasmid = hasReachedCue(props, 'bakteri plazmidi', 0.45);
  const showLigase = hasReachedCue(props, 'DNA ligaz enzimi', 0.65);
  const showRecomb = hasReachedCue(props, 'rekombinant DNA', 0.8);

  return (
    <BioStage
      ariaLabel="Gen klonlaması ve rekombinant DNA"
      title="Gen Klonlaması: Kesme ve Birleştirme"
      rightTag="Rekombinant DNA"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        {/* Üst: 4 Gerçek Bilimsel Görsel */}
        <div className="grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-4 min-h-0">
          <BioPhotoCard
            src="restriction-enzyme.png"
            alt="Restriksiyon enzimi EcoRI kristal yapısı"
            label="1. Restriksiyon"
            sublabel="DNA’yı keser"
            accentColor={BIO_COLORS.rose}
            imgHeightClass="h-[135px]"
          />
          <div className={`transition-opacity duration-500 min-h-0 ${showPlasmid ? 'opacity-100' : 'opacity-35'}`}>
            <BioPhotoCard
              src="plasmid.jpg"
              alt="Bakteri plazmit DNA mikrografı"
              label="2. Plazmit"
              sublabel="Taşıyıcı halkasal DNA"
              accentColor={BIO_COLORS.sky}
              imgHeightClass="h-[135px]"
            />
          </div>
          <div className={`transition-opacity duration-500 min-h-0 ${showLigase ? 'opacity-100' : 'opacity-35'}`}>
            <BioPhotoCard
              src="dna-ligase.png"
              alt="DNA ligaz reaksiyonu"
              label="3. DNA Ligaz"
              sublabel="Parçaları birleştirir"
              accentColor={BIO_COLORS.emerald}
              imgHeightClass="h-[135px]"
            />
          </div>
          <div className={`transition-opacity duration-500 min-h-0 ${showRecomb ? 'opacity-100' : 'opacity-35'}`}>
            <BioPhotoCard
              src="ecoli.jpg"
              alt="Escherichia coli elektron mikrografı"
              label="4. Bakteri"
              sublabel="Rekombinant DNA çoğalır"
              accentColor={BIO_COLORS.violet}
              imgHeightClass="h-[135px]"
            />
          </div>
        </div>

        {/* Alt: Süreç Akış Şeması */}
        <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-3 h-[155px] shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 1060 120" className="w-full h-full">
            <rect x={30} y={32} width={180} height={56} rx={14} fill="#FFE4E6" stroke="#E11D48" strokeWidth={2.5} />
            <text x={120} y={66} textAnchor="middle" fontSize={16} fontWeight={900} fill="#9F1239">
              {showCut ? 'Kesilmiş Gen' : 'Hedef Gen'}
            </text>

            <FlowArrow x1={220} y1={60} x2={300} y2={60} progress={showPlasmid ? 1 : 0.2} color="#0284C7" strokeWidth={4} />

            <circle cx={365} cy={60} r={42} fill="#E0F2FE" stroke="#0284C7" strokeWidth={4} strokeDasharray={showPlasmid ? '210 50' : undefined} />
            <text x={365} y={65} textAnchor="middle" fontSize={14} fontWeight={900} fill="#075985">
              Plazmit
            </text>

            <FlowArrow x1={420} y1={60} x2={505} y2={60} progress={showLigase ? 1 : 0} color="#059669" strokeWidth={4} />

            <rect x={520} y={32} width={220} height={56} rx={14} fill="#D1FAE5" stroke="#059669" strokeWidth={2.5} />
            <text x={630} y={66} textAnchor="middle" fontSize={16} fontWeight={900} fill="#065F46">
              Rekombinant DNA
            </text>

            <FlowArrow x1={752} y1={60} x2={835} y2={60} progress={showRecomb ? 1 : 0} color="#7C3AED" strokeWidth={4} />

            <rect x={848} y={32} width={180} height={56} rx={14} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={2.5} />
            <text x={938} y={66} textAnchor="middle" fontSize={16} fontWeight={900} fill="#5B21B6">
              Bakteride Çoğalma
            </text>
          </svg>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 15 — PCR: Az DNA'dan Çok Sayıda Kopyaya (interface-simulation) */
export function GsScene15Pcr(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showSep = hasReachedCue(props, 'DNA zincirleri birbirinden ayrılır', 0.35);
  const showPrimer = hasReachedCue(props, 'primer adı verilen', 0.55);
  const copyP = cueProgress(props, 'kopya sayısı hızla artar', 0.65, 0.95, 1.5);

  const sepOffset = showSep ? 22 : 6;

  return (
    <BioStage
      ariaLabel="PCR ile DNA çoğaltma"
      title="PCR: Az DNA’dan Çok Sayıda Kopyaya"
      rightTag="Primer + DNA Polimeraz"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek PCR Cihazı */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <BioPhotoCard
            src="pcr-thermocycler.jpg"
            alt="Laboratuvar PCR termal döngü cihazı"
            label="PCR Cihazı"
            sublabel="Isı döngüleriyle DNA’yı tüp ortamında çoğaltır"
            accentColor={BIO_COLORS.emerald}
            imgHeightClass="h-[290px]"
          />
        </div>

        {/* Sağ: PCR Döngü Simülasyonu */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="text-[15px] font-extrabold text-emerald-800 mb-2 shrink-0">
            1. Zincir Ayrılması → 2. Primer → 3. Çoğalma
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 640 340" className="w-full h-full">
              {/* Üst ve alt DNA zincirleri */}
              <line x1={80} y1={r2(110 - sepOffset)} x2={560} y2={r2(110 - sepOffset)} stroke="#0284C7" strokeWidth={6} strokeLinecap="round" />
              <line x1={80} y1={r2(126 + sepOffset)} x2={560} y2={r2(126 + sepOffset)} stroke="#0D9488" strokeWidth={6} strokeLinecap="round" />

              {/* Primerler */}
              {showPrimer && (
                <g>
                  <rect x={120} y={r2(102 - sepOffset)} width={90} height={14} rx={5} fill="#D97706" />
                  <rect x={430} y={r2(120 + sepOffset)} width={90} height={14} rx={5} fill="#D97706" />
                  <text x={320} y={64} textAnchor="middle" fontSize={15} fontWeight={900} fill="#B45309">
                    Primerler bağlanır · DNA Polimeraz yeni zinciri kurar
                  </text>
                </g>
              )}

              {/* Çoğalan kopyalar */}
              {[0, 1, 2, 3].map((idx) => {
                const visible = copyP > idx * 0.2;
                if (!visible) return null;
                const x = 100 + idx * 120;
                return (
                  <g key={idx}>
                    <rect x={x} y={220} width={96} height={54} rx={12} fill="#D1FAE5" stroke="#059669" strokeWidth={2.5} />
                    <text x={x + 48} y={252} textAnchor="middle" fontSize={15} fontWeight={900} fill="#065F46">
                      DNA #{idx + 1}
                    </text>
                  </g>
                );
              })}

              {copyP > 0.4 && (
                <text x={320} y={310} textAnchor="middle" fontSize={17} fontWeight={900} fill="#047857">
                  Döngülerle milyonlarca DNA kopyası elde edilir
                </text>
              )}
            </svg>
          </div>
        </div>
      </div>
    </BioStage>
  );
}
