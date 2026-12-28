'use client';

import React from 'react';
import { ArrowRight, Atom, Sparkles } from 'lucide-react';
import {
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { PeriodicTableDiagram } from './PeriodicTableDiagram';
import { ASSET_BASE, CueReveal, PhotoCard, PsStage, r2, ThinkTimerPill, usePsSfx } from './shared';

/** SAHNE 01 — ELEMENTLER NEDEN SIRALANDI? (knowledge-challenge) */
export function PsScene01Hook(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const groupT = easeInOutCubic(cueProgress(props, 'birbirine benziyor', 0.2, 0.42, 1.0));
  const tableOutline = hasReachedCue(props, 'nasıl düzenleyebiliriz', 0.48);
  const fullTable = hasReachedCue(props, 'Periyodik sistem', 0.82);
  const timerRem = cueRemainingSec(props, 'Bilim insanları da yıllar önce', 0.65);
  const showTimer = hasReachedCue(props, 'nasıl düzenleyebiliriz', 0.48) && !hasReachedCue(props, 'Bilim insanları da yıllar önce', 0.65);

  usePsSfx(groupT > 0.3, props.isPlaying, 'soft-pop', 0.14);
  usePsSfx(fullTable, props.isPlaying, 'correct', 0.18);

  const floatingSyms = [
    { sym: 'H', z: 1, name: 'Hidrojen', sx: 140, sy: 190, tx: 165, ty: 170, cat: 'bg-orange-50 border-orange-400 text-orange-900' },
    { sym: 'O', z: 8, name: 'Oksijen', sx: 380, sy: 370, tx: 750, ty: 220, cat: 'bg-orange-50 border-orange-400 text-orange-900' },
    { sym: 'C', z: 6, name: 'Karbon', sx: 260, sy: 440, tx: 650, ty: 220, cat: 'bg-orange-50 border-orange-400 text-orange-900' },
    { sym: 'Fe', z: 26, name: 'Demir', sx: 780, sy: 185, tx: 460, ty: 320, cat: 'bg-sky-50 border-sky-400 text-sky-900' },
    { sym: 'Au', z: 79, name: 'Altın', sx: 980, sy: 400, tx: 580, ty: 390, cat: 'bg-sky-50 border-sky-400 text-sky-900' },
    { sym: 'Na', z: 11, name: 'Sodyum', sx: 610, sy: 450, tx: 165, ty: 270, cat: 'bg-sky-50 border-sky-400 text-sky-900' },
  ];

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Elementlerin Gizli Düzeni" thumbnail>
        <div className="absolute inset-[28px] bg-white/95 rounded-2xl border border-slate-200 p-4 flex items-center justify-center">
          <PeriodicTableDiagram />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Elementlerin Gizli Düzeni"
      eyebrow="8. Sınıf • Fen Bilimleri • Madde ve Endüstri"
      title="Elementlerin Gizli Düzeni"
      tag="Periyodik Sistem"
      caption={fullTable ? 'Elementlerin ortak bir düzeni var mı?' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-5 flex flex-col items-center justify-center">
        {/* Arka planda siluetten tam tabloya geçiş */}
        <div
          className="w-full h-full transition-opacity duration-700 flex items-center justify-center"
          style={{ opacity: fullTable ? 1 : tableOutline ? 0.32 : 0.08 }}
        >
          <PeriodicTableDiagram
            highlightSymbols={fullTable ? ['H', 'O', 'C', 'Fe', 'Au', 'Na'] : undefined}
            dimNonHighlighted={false}
          />
        </div>

        {/* Hareket eden element sembolleri (tam tablo açılmadan önce) */}
        {!fullTable && (
          <div className="absolute inset-0 pointer-events-none">
            {floatingSyms.map((el) => {
              const x = lerp(el.sx, el.tx, groupT);
              const y = lerp(el.sy, el.ty, groupT);
              return (
                <div
                  key={el.sym}
                  className={`absolute w-[92px] h-[92px] rounded-2xl border-2 shadow-md flex flex-col items-center justify-center ${el.cat}`}
                  style={{ left: `${r2(x)}px`, top: `${r2(y - 134)}px` }}
                >
                  <span className="text-[12px] font-bold text-slate-700">{el.z}</span>
                  <span className="text-[30px] font-black leading-none">{el.sym}</span>
                  <span className="text-[12px] font-bold mt-1">{el.name}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Soru ve Düşünme Sayacı */}
        {tableOutline && !fullTable && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
            <div className="px-5 py-2 rounded-xl bg-teal-50 border border-teal-300 text-teal-950 text-[20px] font-extrabold shadow-sm">
              Bütün bu elementleri karışıklık yaşamadan nasıl düzenleyebiliriz?
            </div>
            <ThinkTimerPill active={showTimer} remainingSec={timerRem} />
          </div>
        )}
      </div>
    </PsStage>
  );
}

/** SAHNE 02 — PERİYODİK SİSTEM NEDİR? (interface-simulation) */
export function PsScene02Definition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const atomicT = easeOutCubic(cueProgress(props, 'artan atom numaralarına göre', 0.08, 0.36, 1.4));
  const zoomCell = hasReachedCue(props, 'kendine ait bir yeri', 0.55);
  const gridLines = hasReachedCue(props, '18 dikey grup ve 7 yatay periyot', 0.74);

  usePsSfx(gridLines, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Elementlerin Büyük Haritası" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4">
          <PeriodicTableDiagram showGroupLabels showPeriodLabels />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Elementlerin Büyük Haritası"
      eyebrow="Temel Tanım"
      title="Elementlerin Büyük Haritası"
      tag="18 Grup • 7 Periyot"
      caption={gridLines ? 'Modern periyodik sistemde 18 dikey grup ve 7 yatay periyot bulunur.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-9 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram
            atomicRevealProgress={Math.max(0.25, atomicT)}
            showGroupLabels={gridLines}
            showPeriodLabels={gridLines}
            highlightSymbols={zoomCell && !gridLines ? ['C'] : undefined}
            dimNonHighlighted={false}
          />
        </div>

        <div className="col-span-3 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border-2 border-teal-200 p-4 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">
              Sıralama Kuralı
            </div>
            <div className="text-[20px] font-black text-slate-900 mt-1">
              Artan Atom Numarası
            </div>
            <p className="text-[15px] font-medium text-slate-600 mt-1">
              Her elementin kendine ait bir yeri vardır.
            </p>
          </div>

          <CueReveal visible={zoomCell}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-4 shadow-sm flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-white border-2 border-orange-400 flex flex-col items-center justify-center shrink-0">
                <span className="text-[11px] font-bold text-blue-900">6</span>
                <span className="text-[22px] font-black text-orange-800 leading-none">C</span>
              </div>
              <div>
                <div className="text-[16px] font-extrabold text-slate-900">Karbon</div>
                <div className="text-[14px] font-semibold text-slate-600">2. Periyot, 14. Grup</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={gridLines}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-4 shadow-sm">
              <div className="text-[22px] font-black text-sky-900">18 Grup • 7 Periyot</div>
              <div className="text-[14px] font-semibold text-sky-800 mt-0.5">
                Dikey sütunlar ve yatay sıralar
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 03 — DÖBEREINER VE TRİYADLAR (macro-focus) */
export function PsScene03Dobereiner(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const triadT = easeOutCubic(cueProgress(props, 'üçlü gruplar', 0.25, 0.55, 1.0));
  const showElements = hasReachedCue(props, 'lityum, sodyum ve potasyum', 0.55);
  const showMeaning = hasReachedCue(props, 'önemli bir adımdı', 0.8);

  usePsSfx(showElements, props.isPlaying, 'soft-pop', 0.16);

  const triad = [
    { z: 3, sym: 'Li', name: 'Lityum', mass: '7', startX: -60 },
    { z: 11, sym: 'Na', name: 'Sodyum', mass: '23', startX: 0 },
    { z: 19, sym: 'K', name: 'Potasyum', mass: '39', startX: 60 },
  ];

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Döbereiner ve Triyadlar" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/dobereiner.jpg`} alt="Johann Wolfgang Döbereiner" label="J. W. Döbereiner (1829)" />
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-center text-[26px] font-black text-sky-900">
            Triyad: Li • Na • K
          </div>
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Döbereiner ve Triyadlar"
      eyebrow="Tarihsel Gelişim • 1829"
      title="İlk Element Grupları"
      tag="Johann Döbereiner"
      caption={showMeaning ? 'Triyad = Benzer özellikli 3 element' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/dobereiner.jpg`}
            alt="Johann Wolfgang Döbereiner portresi"
            headerTag="1829 • İlk Sınıflandırma"
            label="Johann Döbereiner"
            sublabel="Üçlü Gruplar (Triyadlar)"
            className="w-full"
          />
        </div>

        <div className="col-span-8 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-center gap-5">
          <div className="flex items-center justify-between">
            <span className="px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[16px] font-extrabold">
              Triyad Kuralı
            </span>
            <span className="text-[16px] font-bold text-slate-600">Benzer özellikli 3 element</span>
          </div>

          {/* Üçlü birleşme animasyonu */}
          <div className="rounded-2xl bg-sky-50/70 border-2 border-sky-300 p-5 flex flex-col gap-3">
            {triad.map((el, i) => {
              const offset = lerp(el.startX, 0, triadT);
              return (
                <div
                  key={el.sym}
                  className="rounded-xl bg-white border-2 border-sky-400 px-5 py-3 flex items-center justify-between shadow-sm"
                  style={{
                    transform: `translateX(${r2(offset)}px)`,
                    opacity: showElements || i === 0 ? 1 : 0.45,
                  }}
                >
                  <div className="flex items-center gap-4">
                    <span className="w-12 h-12 rounded-xl bg-sky-100 text-sky-900 font-black text-[22px] flex items-center justify-center">
                      {el.sym}
                    </span>
                    <div>
                      <div className="text-[20px] font-extrabold text-slate-900">{el.name}</div>
                      <div className="text-[14px] font-semibold text-slate-600">Atom No: {el.z}</div>
                    </div>
                  </div>
                  <div className="px-3 py-1 rounded-lg bg-slate-100 text-[15px] font-bold text-slate-700">
                    Atom Kütlesi ≈ {el.mass}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 04 — NEWLANDS VE OKTAVLAR KURALI (data-visualization) */
export function PsScene04Newlands(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const listExpand = hasReachedCue(props, '62 elementi', 0.22);
  const eighthT = easeInOutCubic(cueProgress(props, 'her sekizinci element', 0.4, 0.72, 1.4));
  const octaveRule = hasReachedCue(props, 'oktavlar kuralı', 0.68);

  usePsSfx(octaveRule, props.isPlaying, 'tick', 0.15);

  const row1 = ['H', 'Li', 'Be', 'B', 'C', 'N', 'O'];
  const row2 = ['F', 'Na', 'Mg', 'Al', 'Si', 'P', 'S'];
  const activeCol = Math.min(6, Math.floor(eighthT * 7));

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Newlands ve Oktavlar Kuralı" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/newlands.jpg`} alt="John Newlands" label="John Newlands" />
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-center text-[26px] font-black text-teal-900">
            Oktavlar Kuralı (8’li Tekrar)
          </div>
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Newlands ve Oktavlar Kuralı"
      eyebrow="Tarihsel Gelişim • 1864"
      title="Sekiz Elementte Tekrar"
      tag="62 Element • Oktavlar"
      caption={octaveRule ? 'Newlands: Oktavlar Kuralı — Her 8. element benzer özellik gösterir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/newlands.jpg`}
            alt="John Newlands portresi"
            headerTag="62 Element Sıralandı"
            label="John Newlands"
            sublabel="Artan Atom Ağırlığı"
            className="w-full"
          />
        </div>

        <div className="col-span-8 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-center gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">Müzikteki Oktav Benzetmesi</span>
            {listExpand && (
              <span className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[15px] font-bold">
                62 Element
              </span>
            )}
          </div>

          {/* 7'li iki sıra -> 8. element aynı sütuna düşer */}
          <div className="grid grid-cols-7 gap-2.5">
            {row1.map((sym, idx) => {
              const isFocus = eighthT > 0.05 && idx === activeCol;
              return (
                <div
                  key={sym}
                  className={`rounded-xl border-2 p-2.5 flex flex-col items-center transition-colors ${
                    isFocus ? 'bg-teal-50 border-teal-500' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <span className="text-[12px] font-bold text-slate-500">{idx + 1}.</span>
                  <span className="text-[24px] font-black text-slate-900">{sym}</span>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-7 gap-2.5">
            {row2.map((sym, idx) => {
              const isEighth = eighthT > 0.05 && idx === activeCol;
              return (
                <div
                  key={sym}
                  className={`rounded-xl border-2 p-2.5 flex flex-col items-center transition-colors ${
                    isEighth ? 'bg-amber-50 border-amber-500' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <span className="text-[12px] font-bold text-slate-500">{idx + 8}.</span>
                  <span className="text-[24px] font-black text-slate-900">{sym}</span>
                </div>
              );
            })}
          </div>

          <CueReveal visible={octaveRule}>
            <div className="rounded-xl bg-teal-50 border border-teal-200 px-4 py-3 text-[17px] font-bold text-teal-950">
              Örnek: 1. sıradaki H ile 8. sıradaki F, 2. sıradaki Li ile 9. sıradaki Na benzerlik gösterir.
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 05 — CHANCOURTOIS VE SARMAL SIRALAMA (spatial-transformation) */
export function PsScene05Chancourtois(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const helixT = easeInOutCubic(cueProgress(props, 'sarmal bir yapı', 0.18, 0.55, 1.3));
  const verticalAlign = hasReachedCue(props, 'benzerlikleri', 0.5);
  const ionsAdded = hasReachedCue(props, 'iyon ve bileşiklere', 0.72);

  usePsSfx(verticalAlign, props.isPlaying, 'whoosh', 0.15);

  const helixNodes = [
    { sym: 'Li', angle: 0.4, y: 75, col: '#0284C7' },
    { sym: 'Be', angle: 1.2, y: 105, col: '#0284C7' },
    { sym: 'B', angle: 2.1, y: 135, col: '#7C3AED' },
    { sym: 'C', angle: 3.1, y: 165, col: '#EA580C' },
    { sym: 'Na', angle: 0.4, y: 205, col: '#0284C7', aligned: true },
    { sym: 'Mg', angle: 1.2, y: 235, col: '#0284C7' },
    { sym: 'K', angle: 0.4, y: 330, col: '#0284C7', aligned: true },
  ];

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Chancourtois ve Sarmal Sıralama" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/chancourtois.jpg`} alt="Chancourtois" label="Chancourtois" />
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-center text-[24px] font-black text-teal-900">
            Sarmal Element Düzeni
          </div>
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Chancourtois ve Sarmal Sıralama"
      eyebrow="Tarihsel Gelişim • 1862"
      title="Elementlerin Sarmal Düzeni"
      tag="Silindirik Sarmal"
      caption={ionsAdded ? 'Listede elementlerin yanında bazı iyon ve bileşiklere de yer verildi.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/chancourtois.jpg`}
            alt="Alexandre-Émile Béguyer de Chancourtois portresi"
            headerTag="Geometrik Yaklaşım"
            label="A. B. de Chancourtois"
            sublabel="Sarmal Sıralama"
            className="w-full"
          />
        </div>

        <div className="col-span-8 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 grid grid-cols-12 gap-4 items-center">
          <div className="col-span-7 h-full min-h-0 flex items-center justify-center">
            <svg viewBox="0 0 360 390" className="w-full h-full max-h-[370px]">
              {/* Silindir gövde */}
              <rect
                x={85}
                y={35}
                width={190}
                height={330}
                rx={24}
                fill="#F0F9FF"
                stroke="#7DD3FC"
                strokeWidth={2}
                style={{ opacity: r2(0.2 + 0.8 * helixT) }}
              />
              {/* Dikey benzerlik çizgisi */}
              {verticalAlign && (
                <line
                  x1={195}
                  y1={50}
                  x2={195}
                  y2={350}
                  stroke="#0D9488"
                  strokeWidth={2.5}
                  strokeDasharray="6 4"
                />
              )}
              {/* Sarmal eğri */}
              <path
                d="M 100 65 Q 270 110 100 160 Q 270 210 100 260 Q 270 310 100 355"
                fill="none"
                stroke="#0284C7"
                strokeWidth={3}
                strokeDasharray="700"
                strokeDashoffset={r2(700 * (1 - helixT))}
              />
              {/* Element düğümleri */}
              {helixNodes.map((n) => {
                const flatX = 180;
                const cylX = 180 + Number(Math.cos(n.angle).toFixed(4)) * 65 * helixT;
                const x = lerp(flatX, cylX, helixT);
                const highlight = verticalAlign && (n.sym === 'Li' || n.aligned);
                return (
                  <g key={n.sym}>
                    <circle
                      cx={r2(x)}
                      cy={n.y}
                      r={highlight ? 20 : 16}
                      fill={highlight ? '#CCFBF1' : '#FFFFFF'}
                      stroke={highlight ? '#0D9488' : n.col}
                      strokeWidth={highlight ? 3 : 2}
                    />
                    <text
                      x={r2(x)}
                      y={n.y + 5}
                      textAnchor="middle"
                      fontSize={13}
                      fontWeight={900}
                      fill="#0F172A"
                    >
                      {n.sym}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="col-span-5 flex flex-col gap-3">
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-4">
              <div className="text-[17px] font-extrabold text-sky-950">Dikey Sarmal</div>
              <p className="text-[14px] font-medium text-slate-700 mt-1">
                Benzer elementler silindir üzerinde aynı düşey hizaya denk gelir.
              </p>
            </div>
            <CueReveal visible={ionsAdded}>
              <div className="rounded-xl bg-amber-50 border border-amber-300 p-4">
                <div className="text-[16px] font-extrabold text-amber-950">Sınırlılık</div>
                <p className="text-[14px] font-medium text-amber-900 mt-1">
                  Elementlerin yanında bazı iyon ve bileşikler de listeye eklendi.
                </p>
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 06 — MENDELEYEV'İN PERİYODİK TABLOSU (timeline-map) */
export function PsScene06Mendeleev(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const zoomT = easeOutCubic(cueProgress(props, 'artan atom ağırlıklarına göre', 0.25, 0.52, 1.0));
  const emptyCells = hasReachedCue(props, 'boşluklar bırakmasıydı', 0.5);
  const futureMorph = hasReachedCue(props, 'gelecekte bulunacak elementler', 0.76);

  usePsSfx(emptyCells, props.isPlaying, 'soft-pop', 0.16);
  usePsSfx(futureMorph, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Büyük Keşif: Mendeleyev" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/mendeleev.jpg`} alt="Dmitri Mendeleyev" label="Dmitri Mendeleyev" />
          <PhotoCard src={`${ASSET_BASE}/historical-periodic-table.jpg`} alt="1869 Tablosu" label="1869 Tablosu" />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Büyük Keşif: Mendeleyev"
      eyebrow="Tarihsel Gelişim • 1869"
      title="Büyük Keşif: Mendeleyev"
      tag="1869 – Mendeleyev’in Tablosu"
      caption={futureMorph ? 'Bırakılan boşluklar gelecekte keşfedilecek elementlerin yerini öngördü.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/mendeleev.jpg`}
            alt="Dmitri Mendeleyev portresi"
            headerTag="1869 • Büyük Öngörü"
            label="Dmitri İvanoviç Mendeleyev"
            sublabel="Artan Atom Ağırlığı"
            className="w-full"
          />
        </div>

        <div className="col-span-5 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/historical-periodic-table.jpg`}
            alt="Mendeleyev'in 1869 tarihli periyodik tablosu"
            headerTag="1869 Tarihî Belge"
            label="Mendeleyev’in İlk Tablosu"
            imgStyle={{ transform: `scale(${r2(lerp(1, 1.08, zoomT))})` }}
            className="w-full"
          />
        </div>

        <div className="col-span-3 min-h-0 flex flex-col justify-center gap-3">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-[14px] font-extrabold text-teal-800 uppercase">Kriter</div>
            <div className="text-[19px] font-black text-slate-900 mt-1">Artan Atom Ağırlığı</div>
          </div>

          <CueReveal visible={emptyCells}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 shadow-sm">
              <div className="text-[16px] font-extrabold text-amber-950">Keşfedilmemiş Yerler</div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[
                  { old: '?', sym: 'Ga', name: 'Galyum' },
                  { old: '?', sym: 'Sc', name: 'Skandiyum' },
                  { old: '?', sym: 'Ge', name: 'Germanyum' },
                ].map((c) => (
                  <div
                    key={c.sym}
                    className={`rounded-xl border-2 p-2 text-center transition-colors ${
                      futureMorph ? 'bg-teal-50 border-teal-500' : 'bg-white border-dashed border-amber-500'
                    }`}
                  >
                    <div className="text-[18px] font-black text-slate-900">
                      {futureMorph ? c.sym : c.old}
                    </div>
                    <div className="text-[11px] font-bold text-slate-600">
                      {futureMorph ? c.name : 'Boşluk'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 07 — LOTHAR MEYER (before-after) */
export function PsScene07Meyer(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const meyerClear = hasReachedCue(props, 'Lothar Meyer', 0.15);
  const independent = hasReachedCue(props, 'birbirlerinden habersiz', 0.42);
  const physicalProps = hasReachedCue(props, 'benzer fiziksel özelliklerine göre', 0.64);

  usePsSfx(physicalProps, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Mendeleyev ve Meyer" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/mendeleev.jpg`} alt="Mendeleyev" label="Mendeleyev" />
          <PhotoCard src={`${ASSET_BASE}/meyer.jpg`} alt="Lothar Meyer" label="Lothar Meyer" />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Mendeleyev ve Meyer"
      eyebrow="Aynı Dönem • Bağımsız Keşif"
      title="Benzer Bir Keşif"
      tag="Mendeleyev ve Meyer"
      caption={physicalProps ? 'Meyer, elementleri benzer fiziksel özelliklerine göre değerlendirdi.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/mendeleev.jpg`}
            alt="Dmitri Mendeleyev"
            headerTag="Rusya • 1869"
            label="Dmitri Mendeleyev"
            sublabel="Kimyasal özellikler & boşluklar"
            className="w-full"
          />
        </div>

        <div className="col-span-2 flex flex-col items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-full bg-teal-50 border-2 border-teal-400 flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-teal-700" />
          </div>
          {independent && (
            <div className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-center text-[14px] font-bold text-slate-700 shadow-sm">
              Birbirlerinden habersiz aynı dönemde
            </div>
          )}
        </div>

        <div className={`col-span-5 min-h-0 flex transition-opacity duration-500 ${meyerClear ? 'opacity-100' : 'opacity-30'}`}>
          <PhotoCard
            src={`${ASSET_BASE}/meyer.jpg`}
            alt="Julius Lothar Meyer"
            headerTag="Almanya • 1869–1870"
            label="Julius Lothar Meyer"
            sublabel={physicalProps ? 'Benzer fiziksel özelliklere göre tablo' : 'Periyodik sınıflandırma'}
            className={`w-full ${physicalProps ? 'border-2 border-teal-500' : ''}`}
          />
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 08 — MOSELEY VE ATOM NUMARASI (macro-focus) */
export function PsScene08Moseley(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const atomicNoFocus = hasReachedCue(props, 'atom numarasına göre', 0.35);
  const protonT = easeOutCubic(cueProgress(props, 'proton sayısını gösterir', 0.52, 0.78, 1.2));
  const identityShow = hasReachedCue(props, 'Bir elementi diğerinden ayıran', 0.78);

  usePsSfx(protonT > 0.5, props.isPlaying, 'tick', 0.16);

  const visibleProtons = Math.max(1, Math.round(1 + protonT * 5)); // 1..6 (Karbon = 6 proton)

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Moseley ve Atom Numarası" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/moseley.jpg`} alt="Henry Moseley" label="Henry Moseley" />
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-center text-[24px] font-black text-blue-950">
            Atom Numarası = Proton Sayısı
          </div>
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Moseley ve Atom Numarası"
      eyebrow="Tarihsel Dönüm Noktası • 1913"
      title="Elementlerin Gerçek Kimliği"
      tag="Atom Numarası = Proton Sayısı"
      caption={identityShow ? 'Atom numarası (proton sayısı), bir elementi diğerinden ayıran temel özelliktir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/moseley.jpg`}
            alt="Henry Moseley portresi"
            headerTag="Modern Sıralama"
            label="Henry Moseley"
            sublabel="Proton Sayısına Göre Düzen"
            className="w-full"
          />
        </div>

        <div className="col-span-8 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 grid grid-cols-12 gap-5 items-center">
          {/* Çekirdek yakınlaştırması */}
          <div className="col-span-6 flex flex-col items-center justify-center">
            <svg viewBox="0 0 260 260" className="w-[240px] h-[240px]">
              <circle cx={130} cy={130} r={108} fill="none" stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6 4" />
              <circle cx={130} cy={130} r={74} fill="none" stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 4" />
              {/* Çekirdek */}
              <circle cx={130} cy={130} r={44} fill="#EFF6FF" stroke="#1E3A8A" strokeWidth={3} />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const angle = (i / 6) * Math.PI * 2;
                const px = 130 + Number(Math.cos(angle).toFixed(4)) * 20;
                const py = 130 + Number(Math.sin(angle).toFixed(4)) * 20;
                const active = i < visibleProtons;
                return (
                  <g key={i} style={{ opacity: active ? 1 : 0.15 }}>
                    <circle cx={r2(px)} cy={r2(py)} r={10} fill="#1E3A8A" />
                    <text x={r2(px)} y={r2(py + 4)} textAnchor="middle" fontSize={11} fontWeight={900} fill="#FFFFFF">
                      +
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="px-4 py-1.5 rounded-full bg-blue-900 text-white text-[16px] font-black">
              Proton Sayısı: {visibleProtons}
            </div>
          </div>

          <div className="col-span-6 flex flex-col gap-3.5">
            <div className={`rounded-xl border p-4 transition-opacity ${atomicNoFocus ? 'opacity-45 bg-slate-50 border-slate-200' : 'bg-amber-50 border-amber-300'}`}>
              <div className="text-[14px] font-bold text-slate-600 line-through">Eski Ölçüt: Atom Ağırlığı</div>
            </div>
            <div className={`rounded-xl border-2 p-4 ${atomicNoFocus ? 'bg-teal-50 border-teal-500' : 'bg-white border-slate-200'}`}>
              <div className="text-[14px] font-extrabold text-teal-800 uppercase">Yeni Ölçüt</div>
              <div className="text-[22px] font-black text-slate-900 mt-0.5">Atom Numarası</div>
            </div>
            <CueReveal visible={identityShow}>
              <div className="rounded-xl bg-blue-50 border-2 border-blue-900 p-4 flex items-center gap-3">
                <Atom className="w-7 h-7 text-blue-900 shrink-0" />
                <div className="text-[16px] font-extrabold text-blue-950">
                  6 Proton = Atom No 6 = Karbon (C)
                </div>
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 09 — SEABORG VE MODERN TABLO (spatial-transformation) */
export function PsScene09Seaborg(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dropT = easeInOutCubic(cueProgress(props, 'Lantanitler ve aktinitler', 0.35, 0.72, 1.3));
  const modernDone = hasReachedCue(props, 'modern periyodik tablonun düzeni', 0.78);

  usePsSfx(modernDone, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Seaborg ve Modern Tablo" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/seaborg.jpg`} alt="Glenn Seaborg" label="Glenn T. Seaborg" />
          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-center text-[24px] font-black text-teal-900">
            Lantanitler + Aktinitler
          </div>
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Seaborg ve Modern Tablo"
      eyebrow="Tarihsel Gelişim • Son Adım"
      title="Modern Tablo Tamamlanıyor"
      tag="Lantanitler + Aktinitler"
      caption={modernDone ? 'Seaborg, lantanitler ve aktinitleri tablonun alt bölümüne yerleştirdi.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/seaborg.jpg`}
            alt="Glenn T. Seaborg portresi"
            headerTag="Modern Düzenleme"
            label="Glenn T. Seaborg"
            sublabel="Alt Bölüme 2 Yeni Sıra"
            className="w-full"
          />
        </div>

        <div className="col-span-8 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col gap-3">
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <PeriodicTableDiagram lanthanideDrop={dropT} dimNonHighlighted={false} />
          </div>
          <div className="shrink-0 flex items-center justify-center gap-4">
            <span className="px-4 py-1.5 rounded-full bg-sky-50 border border-sky-300 text-sky-900 text-[15px] font-bold">
              Lantanitler (57–71)
            </span>
            <Sparkles className="w-5 h-5 text-teal-600" />
            <span className="px-4 py-1.5 rounded-full bg-teal-50 border border-teal-300 text-teal-900 text-[15px] font-bold">
              Aktinitler (89–103)
            </span>
          </div>
        </div>
      </div>
    </PsStage>
  );
}
