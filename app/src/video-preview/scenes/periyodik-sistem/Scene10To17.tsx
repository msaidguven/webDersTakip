'use client';

import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { PeriodicTableDiagram } from './PeriodicTableDiagram';
import { ASSET_BASE, CueReveal, PhotoCard, PsStage, r2, usePsSfx } from './shared';

/** SAHNE 10 — TARİHSEL GELİŞİMİN ÖZETİ (timeline-map) */
export function PsScene10Timeline(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'Döbereiner üçlü grupları', 0.14);
  const s2 = hasReachedCue(props, 'Newlands sekizli tekrarları', 0.27);
  const s3 = hasReachedCue(props, 'Chancourtois sarmal düzeni', 0.4);
  const s4 = hasReachedCue(props, 'Mendeleyev ve Meyer', 0.53);
  const s5 = hasReachedCue(props, 'Moseley atom numarasını', 0.66);
  const s6 = hasReachedCue(props, 'Seaborg ise', 0.78);
  const done = hasReachedCue(props, 'yeni bir adım oldu', 0.88);

  usePsSfx(s4, props.isPlaying, 'soft-pop', 0.14);
  usePsSfx(done, props.isPlaying, 'correct', 0.16);

  const steps = [
    { name: 'Döbereiner', year: '1829', desc: 'Üçlü gruplar (Triyad)', img: `${ASSET_BASE}/dobereiner.jpg`, show: s1 || true },
    { name: 'Newlands', year: '1864', desc: 'Oktavlar kuralı (8’li)', img: `${ASSET_BASE}/newlands.jpg`, show: s2 },
    { name: 'Chancourtois', year: '1862', desc: 'Sarmal sıralama', img: `${ASSET_BASE}/chancourtois.jpg`, show: s3 },
    { name: 'Mendeleyev & Meyer', year: '1869', desc: 'Periyodik tablo', img: `${ASSET_BASE}/mendeleev.jpg`, show: s4 },
    { name: 'Moseley', year: '1913', desc: 'Atom numarası', img: `${ASSET_BASE}/moseley.jpg`, show: s5 },
    { name: 'Seaborg', year: '1945', desc: 'Lantanit & Aktinit', img: `${ASSET_BASE}/seaborg.jpg`, show: s6 },
  ];

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Elementlerin Bilimsel Yolculuğu" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-center text-[28px] font-black text-teal-900">
          Triyad → Oktav → Tablo → Atom Numarası
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Elementlerin Bilimsel Yolculuğu"
      eyebrow="Tarihsel Özet"
      title="Elementlerin Bilimsel Yolculuğu"
      tag="Triyad → Oktav → Tablo → Atom numarası"
      caption={done ? 'Her çalışma, bugünkü tabloya giden yolda yeni bir adım oldu.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col justify-center gap-5">
        {/* Kronolojik adım göstergesi */}
        <div className="shrink-0 flex items-center justify-between gap-2 px-2">
          {steps.map((st, idx) => (
            <div
              key={st.name}
              className={`flex-1 py-1.5 px-2 rounded-xl border text-center text-[13px] font-extrabold transition-colors ${
                st.show
                  ? 'bg-teal-600 border-teal-700 text-white'
                  : 'bg-slate-100 border-slate-200 text-slate-500'
              }`}
            >
              {idx + 1}. {st.year}
            </div>
          ))}
        </div>

        {/* 6 Bilim İnsanı Kartı */}
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-6 grid-rows-[minmax(0,1fr)] gap-3 items-stretch">
          {steps.map((st, idx) => (
            <div
              key={st.name}
              className={`min-h-0 overflow-hidden rounded-2xl bg-white border-2 shadow-sm flex flex-col transition-all duration-500 ${
                st.show ? 'opacity-100 border-teal-400' : 'opacity-20 border-slate-200'
              }`}
            >
              <div className="shrink-0 px-2.5 py-1 bg-teal-50 border-b border-teal-200 text-center text-[13px] font-black text-teal-900">
                {idx + 1}. {st.year}
              </div>
              <div className="flex-1 min-h-0 bg-slate-50 overflow-hidden flex items-center justify-center p-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={st.img} alt={st.name} className="w-full h-full object-contain" />
              </div>
              <div className="shrink-0 p-2.5 bg-white border-t border-slate-200 text-center">
                <div className="text-[14px] font-black text-slate-900 leading-tight">{st.name}</div>
                <div className="text-[12px] font-semibold text-slate-600 mt-0.5">{st.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 11 — ATOM NUMARASI MI, ATOM AĞIRLIĞI MI? (before-after) */
export function PsScene11Comparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moseleyClear = hasReachedCue(props, 'Moseley ise', 0.42);
  const protonInfo = hasReachedCue(props, 'proton sayısı demektir', 0.62);
  const modernRule = hasReachedCue(props, 'Günümüzde kullandığımız', 0.8);

  usePsSfx(modernRule, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="İki Farklı Sıralama" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 flex items-center justify-center text-[24px] font-black text-amber-900">
            Mendeleyev: Atom Ağırlığı
          </div>
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 flex items-center justify-center text-[24px] font-black text-teal-900">
            Moseley: Atom Numarası
          </div>
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="İki Farklı Sıralama"
      eyebrow="Kritik Ayrım"
      title="İki Farklı Sıralama"
      tag="Mendeleyev vs Moseley"
      caption={modernRule ? 'Günümüzde kullandığımız periyodik sistem artan atom numarasına göre düzenlenir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 min-h-0 rounded-2xl bg-white border-2 border-amber-300 shadow-sm p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${ASSET_BASE}/mendeleev.jpg`} alt="Mendeleyev" className="w-16 h-16 rounded-xl object-contain bg-slate-100 border border-slate-200" />
            <div>
              <div className="text-[20px] font-black text-slate-900">Dmitri Mendeleyev</div>
              <div className="text-[14px] font-bold text-amber-800">1869 Yaklaşımı</div>
            </div>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-amber-50 border border-amber-200 p-4 flex flex-col justify-center gap-2">
            <div className="text-[24px] font-black text-amber-950">Artan Atom Ağırlığı</div>
            <p className="text-[16px] font-medium text-amber-900">
              Elementler kütle değerlerine göre sıralandı; bazı yerlerde istisnalar oluştu.
            </p>
          </div>
        </div>

        <div className="col-span-2 flex flex-col items-center justify-center gap-2">
          <ArrowRight className="w-10 h-10 text-teal-600" />
          <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[14px] font-bold text-slate-700">
            Modern Geçiş
          </span>
        </div>

        <div
          className={`col-span-5 min-h-0 rounded-2xl bg-white border-2 shadow-sm p-5 flex flex-col gap-3 transition-opacity duration-500 ${
            moseleyClear ? 'opacity-100 border-teal-500' : 'opacity-30 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${ASSET_BASE}/moseley.jpg`} alt="Henry Moseley" className="w-16 h-16 rounded-xl object-contain bg-slate-100 border border-slate-200" />
            <div>
              <div className="text-[20px] font-black text-slate-900">Henry Moseley</div>
              <div className="text-[14px] font-bold text-teal-800">Modern Yaklaşım</div>
            </div>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-teal-50 border border-teal-300 p-4 flex flex-col justify-center gap-2">
            <div className="text-[24px] font-black text-teal-950">Artan Atom Numarası</div>
            <p className="text-[16px] font-medium text-teal-900">
              {protonInfo
                ? 'Atom numarası = Proton sayısı. Elementin gerçek kimliğini belirler.'
                : 'Çekirdek yapısına dayalı kesin sıralama.'}
            </p>
          </div>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 12 — PERİYOT NEDİR? (interface-simulation) */
export function PsScene12PeriodDef(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sweepT = easeInOutCubic(cueProgress(props, 'yatay sıralara', 0.2, 0.45, 1.1));
  const sevenPeriods = hasReachedCue(props, 'toplam yedi', 0.52);
  const oneToSevenT = cueProgress(props, 'Birinci periyottan yedinci periyoda', 0.65, 0.92, 1.3);

  const activePeriod = sevenPeriods ? Math.min(7, Math.max(1, Math.ceil(oneToSevenT * 7))) : 1;

  usePsSfx(sevenPeriods, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Periyot Nedir?" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4">
          <PeriodicTableDiagram highlightPeriods={[1, 2, 3, 4, 5, 6, 7]} showPeriodLabels />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Periyot Nedir?"
      eyebrow="Tablonun Yapısı"
      title="Yatay Sıraları Keşfedelim"
      tag="Periyot = Yatay Sıra"
      caption={sevenPeriods ? 'Periyodik sistemde soldan sağa uzanan toplam 7 yatay periyot vardır.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-9 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram
            showPeriodLabels
            highlightPeriods={sevenPeriods ? Array.from({ length: activePeriod }, (_, i) => i + 1) : [1]}
            sweepPeriod={{ period: activePeriod, progress: sweepT > 0.05 ? sweepT : 0.85 }}
          />
        </div>

        <div className="col-span-3 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-teal-400 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-teal-800 font-extrabold text-[15px]">
              <ArrowRight className="w-5 h-5" />
              SOLDAN SAĞA
            </div>
            <div className="text-[26px] font-black text-slate-900 mt-1">Periyot</div>
            <p className="text-[15px] font-medium text-slate-600 mt-1">
              Yatay sıralara periyot adı verilir.
            </p>
          </div>

          <CueReveal visible={sevenPeriods}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-4 shadow-sm text-center">
              <div className="text-[36px] font-black text-sky-900 leading-none">7</div>
              <div className="text-[16px] font-extrabold text-sky-950 mt-1">Toplam Periyot</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 13 — PERİYOTLARIN ELEMENT SAYILARI (data-visualization) */
export function PsScene13PeriodCounts(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const p1 = hasReachedCue(props, 'hidrojen ve helyum', 0.12);
  const p2 = hasReachedCue(props, 'lityum ile başlar ve neon ile biter', 0.48);
  const p3 = hasReachedCue(props, 'sodyum ile başlar, argon ile biter', 0.74);

  usePsSfx(p2, props.isPlaying, 'tick', 0.14);
  usePsSfx(p3, props.isPlaying, 'tick', 0.14);

  const activePeriods = [1, ...(p2 ? [2] : []), ...(p3 ? [3] : [])];

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Periyotların İçindeki Elementler" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4">
          <PeriodicTableDiagram highlightPeriods={[1, 2, 3]} showPeriodLabels />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Periyotların İçindeki Elementler"
      eyebrow="İlk Üç Periyot"
      title="Periyotların İçindeki Elementler"
      tag="2 • 8 • 8 Element"
      caption={p3 ? '1. periyot 2 element, 2. ve 3. periyot ise 8 element içerir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram
            showPeriodLabels
            highlightPeriods={activePeriods}
            highlightSymbols={[
              ...(p1 ? ['H', 'He'] : []),
              ...(p2 ? ['Li', 'Ne'] : []),
              ...(p3 ? ['Na', 'Ar'] : []),
            ]}
          />
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border-2 border-teal-400 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[18px] font-black text-slate-900">1. Periyot</span>
              <span className="px-3 py-0.5 rounded-full bg-teal-100 text-teal-900 text-[15px] font-black">2 Element</span>
            </div>
            <div className="text-[15px] font-semibold text-slate-600 mt-1">H (Hidrojen) → He (Helyum)</div>
          </div>

          <CueReveal visible={p2}>
            <div className="rounded-2xl bg-white border-2 border-sky-400 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[18px] font-black text-slate-900">2. Periyot</span>
                <span className="px-3 py-0.5 rounded-full bg-sky-100 text-sky-900 text-[15px] font-black">8 Element</span>
              </div>
              <div className="text-[15px] font-semibold text-slate-600 mt-1">Li (Lityum) → Ne (Neon)</div>
            </div>
          </CueReveal>

          <CueReveal visible={p3}>
            <div className="rounded-2xl bg-white border-2 border-amber-400 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[18px] font-black text-slate-900">3. Periyot</span>
                <span className="px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[15px] font-black">8 Element</span>
              </div>
              <div className="text-[15px] font-semibold text-slate-600 mt-1">Na (Sodyum) → Ar (Argon)</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 14 — DİĞER PERİYOTLARIN BAŞLANGIÇ ELEMENTLERİ (interface-simulation) */
export function PsScene14Periods4To7(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const p4 = hasReachedCue(props, 'potasyum', 0.14);
  const p5 = hasReachedCue(props, 'rubidyumla', 0.34);
  const p6 = hasReachedCue(props, 'sezyumla', 0.48);
  const p7 = hasReachedCue(props, 'fransiyumla', 0.6);
  const og = hasReachedCue(props, 'oganesson', 0.74);

  usePsSfx(og, props.isPlaying, 'soft-pop', 0.16);

  const syms = [
    ...(p4 ? ['K'] : []),
    ...(p5 ? ['Rb'] : []),
    ...(p6 ? ['Cs'] : []),
    ...(p7 ? ['Fr'] : []),
    ...(og ? ['Og'] : []),
  ];

  const rows = [
    { num: '4. Periyot', sym: 'K', name: 'Potasyum ile başlar', show: true },
    { num: '5. Periyot', sym: 'Rb', name: 'Rubidyum ile başlar', show: p5 },
    { num: '6. Periyot', sym: 'Cs', name: 'Sezyum ile başlar', show: p6 },
    { num: '7. Periyot', sym: 'Fr → Og', name: 'Fransiyum → Oganesson', show: p7 },
  ];

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Dördüncüden Yedinciye" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4">
          <PeriodicTableDiagram highlightPeriods={[4, 5, 6, 7]} highlightSymbols={['K', 'Rb', 'Cs', 'Fr', 'Og']} />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Dördüncüden Yedinciye"
      eyebrow="4–7. Periyotlar"
      title="Dördüncüden Yedinciye"
      tag="K • Rb • Cs • Fr → Og"
      caption={og ? 'Yedinci periyot Oganesson (Og) elementiyle tamamlanır.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram
            showPeriodLabels
            highlightPeriods={[4, ...(p5 ? [5] : []), ...(p6 ? [6] : []), ...(p7 ? [7] : [])]}
            highlightSymbols={syms}
          />
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-3">
          {rows.map((r) => (
            <CueReveal key={r.num} visible={r.show}>
              <div className="rounded-xl bg-white border-2 border-sky-300 px-4 py-3 shadow-sm flex items-center justify-between">
                <div>
                  <div className="text-[16px] font-black text-slate-900">{r.num}</div>
                  <div className="text-[14px] font-semibold text-slate-600">{r.name}</div>
                </div>
                <span className="px-3 py-1 rounded-lg bg-sky-50 border border-sky-200 text-[16px] font-black text-sky-900">
                  {r.sym}
                </span>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 15 — GRUP NEDİR? (spatial-transformation) */
export function PsScene15GroupDef(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sweepT = easeInOutCubic(cueProgress(props, 'dikey sütunlara', 0.16, 0.45, 1.1));
  const all18 = hasReachedCue(props, '18 grup', 0.48);
  const chemSimilar = hasReachedCue(props, 'kimyasal özellikleri', 0.72);

  usePsSfx(all18, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Grup Nedir?" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4">
          <PeriodicTableDiagram highlightGroups={[1, 2, 17, 18]} showGroupLabels />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Grup Nedir?"
      eyebrow="Tablonun Yapısı"
      title="Dikey Sütunları Keşfedelim"
      tag="Grup = Dikey Sütun"
      caption={chemSimilar ? 'Aynı gruptaki elementler kimyasal özellik bakımından benzerlik gösterir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-9 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram
            showGroupLabels
            highlightGroups={all18 ? Array.from({ length: 18 }, (_, i) => i + 1) : [1]}
            sweepGroup={{ group: 1, progress: sweepT > 0.05 ? sweepT : 0.85 }}
          />
        </div>

        <div className="col-span-3 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-sky-400 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sky-800 font-extrabold text-[15px]">
              <ArrowDown className="w-5 h-5" />
              YUKARIDAN AŞAĞIYA
            </div>
            <div className="text-[26px] font-black text-slate-900 mt-1">Grup</div>
            <p className="text-[15px] font-medium text-slate-600 mt-1">
              Dikey sütunlara grup denir.
            </p>
          </div>

          <CueReveal visible={all18}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-4 shadow-sm text-center">
              <div className="text-[36px] font-black text-teal-900 leading-none">18</div>
              <div className="text-[16px] font-extrabold text-teal-950 mt-1">Toplam Grup</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 16 — A VE B GRUPLARI (data-visualization) */
export function PsScene16ABGroups(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const aShow = hasReachedCue(props, 'sekizi A grubu', 0.35);
  const bShow = hasReachedCue(props, 'onu B grubudur', 0.56);
  const totalShow = hasReachedCue(props, 'toplam 18', 0.78);

  usePsSfx(totalShow, props.isPlaying, 'correct', 0.16);

  const abMode = aShow && bShow ? 'both' : aShow ? 'A' : 'none';

  if (thumbnail) {
    return (
      <PsStage ariaLabel="A ve B Grupları" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4">
          <PeriodicTableDiagram abMode="both" showGroupLabels />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="A ve B Grupları"
      eyebrow="Geleneksel Sınıflandırma"
      title="Grupların İki Bölümü"
      tag="8 A grubu + 10 B grubu = 18"
      caption={totalShow ? '8 A grubu ile 10 B grubunu topladığımızda toplam 18 gruba ulaşırız.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-8 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram abMode={abMode} showGroupLabels />
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-3.5">
          <CueReveal visible={aShow}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-4 shadow-sm">
              <div className="text-[28px] font-black text-sky-900">8 A Grubu</div>
              <div className="text-[15px] font-semibold text-sky-800 mt-0.5">
                1A, 2A ve 3A–8A ana grupları
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={bShow}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[28px] font-black text-amber-900">10 B Grubu</div>
              <div className="text-[15px] font-semibold text-amber-800 mt-0.5">
                Orta blok geçiş metalleri
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={totalShow}>
            <div className="rounded-2xl bg-teal-600 text-white p-4 shadow-sm text-center">
              <div className="text-[24px] font-black">8 + 10 = 18 Grup</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 17 — ELEMENT KUTUCUĞUNUN İÇERİĞİ (macro-focus) */
export function PsScene17ElementBox(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const zoomT = easeOutCubic(cueProgress(props, 'kendine ait bir kutucuğu', 0.08, 0.3, 0.9));
  const atomicShow = hasReachedCue(props, 'atom numarası', 0.32);
  const symbolShow = hasReachedCue(props, 'kimyasal sembolü', 0.48);
  const goldShow = hasReachedCue(props, 'altın elementinin', 0.62);

  usePsSfx(goldShow, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Bir Elementin Kimlik Kartı" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 flex flex-col items-center justify-center">
            <span className="text-[28px] font-black text-blue-950">79</span>
            <span className="text-[64px] font-black text-sky-900 leading-none">Au</span>
            <span className="text-[24px] font-bold text-slate-800 mt-2">Altın</span>
          </div>
          <PhotoCard src={`${ASSET_BASE}/gold-metal.jpg`} alt="Altın" label="Altın (Au)" />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Bir Elementin Kimlik Kartı"
      eyebrow="Element Kutucuğu"
      title="Bir Elementin Kimlik Kartı"
      tag="79 – Au – Altın"
      caption={goldShow ? 'Her element kutucuğunda atom numarası, kimyasal sembol ve element adı bulunur.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Büyütülen Element Kutucuğu */}
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex items-center justify-center">
          <div
            className="w-[300px] h-[320px] rounded-3xl bg-sky-50 border-4 border-sky-500 shadow-lg p-6 flex flex-col justify-between"
            style={{ transform: `scale(${r2(lerp(0.92, 1.0, zoomT))})` }}
          >
            <div className="flex items-center justify-between">
              <div
                className={`px-3.5 py-1 rounded-xl font-black text-[28px] transition-all ${
                  atomicShow ? 'bg-blue-900 text-white' : 'bg-white text-blue-900 border border-blue-200'
                }`}
              >
                79
              </div>
              <span className="text-[14px] font-bold text-sky-900">Atom Numarası</span>
            </div>

            <div className="text-center">
              <div
                className={`text-[92px] font-black leading-none transition-colors ${
                  symbolShow ? 'text-sky-700' : 'text-slate-900'
                }`}
              >
                Au
              </div>
              <div className="text-[15px] font-bold text-slate-600 mt-1">Kimyasal Sembol</div>
            </div>

            <div
              className={`rounded-xl py-2.5 text-center text-[26px] font-black transition-colors ${
                goldShow ? 'bg-amber-100 text-amber-950 border border-amber-400' : 'bg-white text-slate-900 border border-slate-200'
              }`}
            >
              Altın
            </div>
          </div>
        </div>

        {/* Gerçek Altın Fotoğrafı */}
        <div className={`col-span-6 min-h-0 flex transition-opacity duration-500 ${goldShow ? 'opacity-100' : 'opacity-30'}`}>
          <PhotoCard
            src={`${ASSET_BASE}/gold-metal.jpg`}
            alt="Gerçek altın metali"
            headerTag="Element Örneği"
            label="Altın (Au)"
            sublabel="Atom Numarası: 79 • Metal"
            className="w-full"
          />
        </div>
      </div>
    </PsStage>
  );
}
