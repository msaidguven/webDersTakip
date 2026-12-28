'use client';

import React from 'react';
import { ArrowDown, ArrowRight, Flame, ShieldCheck, Zap } from 'lucide-react';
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

/** SAHNE 18 — AYNI GRUPTAKİ ELEMENTLER (process-flow) */
export function PsScene18SameGroup(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const similarShow = hasReachedCue(props, 'benzer kimyasal özellikler', 0.28);
  const shellsT = easeOutCubic(cueProgress(props, 'son katmanlarındaki elektron', 0.45, 0.72, 1.0));
  const rxnShow = hasReachedCue(props, 'kimyasal tepkimelerinde', 0.76);

  usePsSfx(shellsT > 0.5, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Benzer Kimyasal Davranışlar" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-center text-[26px] font-black text-teal-900">
          Aynı Grup → Benzer Kimyasal Özellik
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Benzer Kimyasal Davranışlar"
      eyebrow="Grup Benzerliği"
      title="Benzer Kimyasal Davranışlar"
      tag="Aynı Grup → Benzer Kimyasal Özellik"
      caption={rxnShow ? 'Benzer son katman elektron düzeni, benzer kimyasal tepkimelere yol açar.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex items-center justify-center">
          <PeriodicTableDiagram highlightGroups={[1]} highlightSymbols={['Li', 'Na']} />
        </div>

        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 grid grid-cols-2 gap-5 items-center">
          {/* Lityum (2, 1) */}
          <div className="rounded-2xl bg-sky-50/70 border-2 border-sky-300 p-4 flex flex-col items-center">
            <div className="text-[19px] font-black text-slate-900">Lityum (3 Li)</div>
            <svg viewBox="0 0 180 180" className="w-[165px] h-[165px] my-1">
              <circle cx={90} cy={90} r={18} fill="#1E3A8A" />
              <text x={90} y={95} textAnchor="middle" fontSize={12} fontWeight={900} fill="#FFF">3+</text>
              <circle cx={90} cy={90} r={42} fill="none" stroke="#94A3B8" strokeWidth={2} />
              <circle cx={90} cy={90} r={72} fill="none" stroke={shellsT > 0.2 ? '#0D9488' : '#94A3B8'} strokeWidth={shellsT > 0.2 ? 3 : 2} />
              {/* İç katman 2e */}
              <circle cx={90} cy={48} r={5} fill="#0284C7" />
              <circle cx={90} cy={132} r={5} fill="#0284C7" />
              {/* Son katman 1e */}
              <circle cx={162} cy={90} r={8} fill="#0D9488" />
            </svg>
            <div className="px-3 py-1 rounded-full bg-teal-100 text-teal-950 text-[14px] font-extrabold">
              Son Katman: 1 Elektron
            </div>
          </div>

          {/* Sodyum (2, 8, 1) */}
          <div className="rounded-2xl bg-sky-50/70 border-2 border-sky-300 p-4 flex flex-col items-center">
            <div className="text-[19px] font-black text-slate-900">Sodyum (11 Na)</div>
            <svg viewBox="0 0 180 180" className="w-[165px] h-[165px] my-1">
              <circle cx={90} cy={90} r={18} fill="#1E3A8A" />
              <text x={90} y={95} textAnchor="middle" fontSize={12} fontWeight={900} fill="#FFF">11+</text>
              <circle cx={90} cy={90} r={34} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
              <circle cx={90} cy={90} r={54} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
              <circle cx={90} cy={90} r={76} fill="none" stroke={shellsT > 0.2 ? '#0D9488' : '#94A3B8'} strokeWidth={shellsT > 0.2 ? 3 : 2} />
              {/* Son katman 1e */}
              <circle cx={166} cy={90} r={8} fill="#0D9488" />
            </svg>
            <div className="px-3 py-1 rounded-full bg-teal-100 text-teal-950 text-[14px] font-extrabold">
              Son Katman: 1 Elektron
            </div>
          </div>

          {similarShow && (
            <div className="col-span-2 rounded-xl bg-teal-50 border border-teal-300 px-4 py-2.5 text-center text-[16px] font-extrabold text-teal-950">
              Son katmandaki elektron sayıları eşit → Kimyasal özellikler benzer!
            </div>
          )}
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 19 — PERİYODİK EĞİLİM: SOLDAN SAĞA (interface-simulation) */
export function PsScene19HorizontalTrend(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sweepT = easeInOutCubic(cueProgress(props, 'soldan sağa', 0.14, 0.78, 2.2));
  const atomicUp = hasReachedCue(props, 'atom numarası artar', 0.28);
  const metalDown = hasReachedCue(props, 'metalik özellik azalırken', 0.45);
  const ametalUp = hasReachedCue(props, 'ametalik özellik artar', 0.56);

  usePsSfx(ametalUp, props.isPlaying, 'tick', 0.14);

  const period2 = [
    { z: 3, sym: 'Li', cat: 'bg-sky-100 border-sky-500 text-sky-900' },
    { z: 4, sym: 'Be', cat: 'bg-sky-100 border-sky-400 text-sky-900' },
    { z: 5, sym: 'B', cat: 'bg-purple-100 border-purple-400 text-purple-900' },
    { z: 6, sym: 'C', cat: 'bg-orange-100 border-orange-400 text-orange-900' },
    { z: 7, sym: 'N', cat: 'bg-orange-100 border-orange-400 text-orange-900' },
    { z: 8, sym: 'O', cat: 'bg-orange-100 border-orange-500 text-orange-900' },
    { z: 9, sym: 'F', cat: 'bg-orange-100 border-orange-600 text-orange-900' },
    { z: 10, sym: 'Ne', cat: 'bg-emerald-100 border-emerald-500 text-emerald-900' },
  ];

  const activeIdx = Math.min(7, Math.floor(sweepT * 8));

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Tabloda Yatay Değişim" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-center text-[26px] font-black text-slate-900">
          Soldan Sağa: Atom No ↑ • Metalik ↓ • Ametalik ↑
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Tabloda Yatay Değişim"
      eyebrow="Periyodik Eğilimler"
      title="Tabloda Yatay Değişim"
      tag="Soldan Sağa (Aynı Periyot)"
      caption={ametalUp ? 'Aynı periyotta soldan sağa: Atom numarası ↑ • Metalik özellik ↓ • Ametalik özellik ↑' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-center gap-6">
        {/* Yatay yön oku */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-1.5 rounded-full bg-sky-100 text-sky-900 font-black text-[16px]">Metaller</div>
          <div className="flex-1 h-2.5 rounded-full bg-gradient-to-r from-sky-500 via-purple-500 to-orange-500 relative">
            <div
              className="absolute -top-2 w-6 h-6 rounded-full bg-white border-4 border-teal-600 shadow"
              style={{ left: `${r2(sweepT * 96)}%` }}
            />
          </div>
          <div className="px-4 py-1.5 rounded-full bg-orange-100 text-orange-900 font-black text-[16px]">Ametaller</div>
          <ArrowRight className="w-7 h-7 text-orange-600 shrink-0" />
        </div>

        {/* 2. Periyot Elementleri */}
        <div className="grid grid-cols-8 gap-3">
          {period2.map((el, idx) => (
            <div
              key={el.sym}
              className={`rounded-2xl border-2 p-3 flex flex-col items-center transition-transform ${el.cat} ${
                idx === activeIdx ? 'ring-4 ring-teal-400/50 scale-105' : ''
              }`}
            >
              <span className="text-[13px] font-black text-blue-950">{el.z}</span>
              <span className="text-[28px] font-black leading-tight">{el.sym}</span>
            </div>
          ))}
        </div>

        {/* 3 Eğilim Kartı */}
        <div className="grid grid-cols-3 gap-4">
          <CueReveal visible={atomicUp}>
            <div className="rounded-xl bg-blue-50 border-2 border-blue-800 p-3.5 text-center">
              <div className="text-[20px] font-black text-blue-950">Atom Numarası ↑</div>
              <div className="text-[14px] font-semibold text-blue-900">Soldan sağa artar (3 → 10)</div>
            </div>
          </CueReveal>
          <CueReveal visible={metalDown}>
            <div className="rounded-xl bg-sky-50 border-2 border-sky-400 p-3.5 text-center">
              <div className="text-[20px] font-black text-sky-950">Metalik Özellik ↓</div>
              <div className="text-[14px] font-semibold text-sky-900">Sağa gidildikçe azalır</div>
            </div>
          </CueReveal>
          <CueReveal visible={ametalUp}>
            <div className="rounded-xl bg-orange-50 border-2 border-orange-400 p-3.5 text-center">
              <div className="text-[20px] font-black text-orange-950">Ametalik Özellik ↑</div>
              <div className="text-[14px] font-semibold text-orange-900">Sağa gidildikçe artar</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 20 — PERİYODİK EĞİLİM: YUKARIDAN AŞAĞIYA (data-visualization) */
export function PsScene20VerticalTrend(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sweepT = easeInOutCubic(cueProgress(props, 'yukarıdan aşağıya', 0.14, 0.78, 2.0));
  const atomicUp = hasReachedCue(props, 'atom numarası artar', 0.28);
  const metalUp = hasReachedCue(props, 'metalik özellik de artış', 0.45);
  const ametalDown = hasReachedCue(props, 'ametalik özellik azalır', 0.62);

  usePsSfx(metalUp, props.isPlaying, 'tick', 0.14);

  const group1 = [
    { z: 3, sym: 'Li', name: 'Lityum' },
    { z: 11, sym: 'Na', name: 'Sodyum' },
    { z: 19, sym: 'K', name: 'Potasyum' },
    { z: 37, sym: 'Rb', name: 'Rubidyum' },
    { z: 55, sym: 'Cs', name: 'Sezyum' },
  ];

  const activeIdx = Math.min(4, Math.floor(sweepT * 5));

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Tabloda Dikey Değişim" thumbnail>
        <div className="absolute inset-[28px] bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-center text-[26px] font-black text-slate-900">
          Yukarıdan Aşağıya: Atom No ↑ • Metalik ↑ • Ametalik ↓
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Tabloda Dikey Değişim"
      eyebrow="Periyodik Eğilimler"
      title="Tabloda Dikey Değişim"
      tag="Yukarıdan Aşağıya (Aynı Grup)"
      caption={ametalDown ? 'Aynı grupta yukarıdan aşağıya: Atom numarası ↑ • Metalik özellik ↑ • Ametalik özellik ↓' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Dikey Grup Sütunu */}
        <div className="col-span-5 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex items-center justify-center gap-5">
          <div className="flex flex-col items-center h-full justify-between py-2">
            <span className="text-[14px] font-bold text-slate-600">Yukarı</span>
            <div className="w-2.5 flex-1 my-2 rounded-full bg-gradient-to-b from-sky-200 to-sky-700" />
            <ArrowDown className="w-7 h-7 text-sky-700" />
          </div>

          <div className="flex flex-col gap-2.5 flex-1">
            {group1.map((el, idx) => (
              <div
                key={el.sym}
                className={`rounded-xl border-2 px-4 py-2 flex items-center justify-between transition-all ${
                  idx === activeIdx
                    ? 'bg-sky-100 border-sky-600 shadow-sm'
                    : 'bg-sky-50/60 border-sky-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[14px] font-black text-blue-950 w-7">{el.z}</span>
                  <span className="text-[22px] font-black text-sky-900">{el.sym}</span>
                </div>
                <span className="text-[15px] font-bold text-slate-700">{el.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sağ: 3 Eğilim Kartı */}
        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={atomicUp}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-800 p-4 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[22px] font-black text-blue-950">Atom Numarası Artar (↑)</div>
                <div className="text-[15px] font-semibold text-blue-900">Aşağı indikçe katman ve proton sayısı artar.</div>
              </div>
              <span className="text-[28px] font-black text-blue-900">3 → 55</span>
            </div>
          </CueReveal>

          <CueReveal visible={metalUp}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 p-4 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[22px] font-black text-sky-950">Metalik Özellik Artar (↑)</div>
                <div className="text-[15px] font-semibold text-sky-900">Metalik karakter aşağı doğru güçlenir.</div>
              </div>
              <span className="px-3.5 py-1 rounded-full bg-sky-600 text-white text-[15px] font-black">Güçlenir</span>
            </div>
          </CueReveal>

          <CueReveal visible={ametalDown}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-400 p-4 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[22px] font-black text-orange-950">Ametalik Özellik Azalır (↓)</div>
                <div className="text-[15px] font-semibold text-orange-900">Ametalik karakter zayıflar.</div>
              </div>
              <span className="px-3.5 py-1 rounded-full bg-orange-600 text-white text-[15px] font-black">Azalır</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 21 — METAL NEDİR? (macro-focus) */
export function PsScene21Metals(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const shiny = hasReachedCue(props, 'parlaktır', 0.25);
  const conduct = hasReachedCue(props, 'ısıyı ve elektriği', 0.38);
  const wire = hasReachedCue(props, 'tel ve levha', 0.54);
  const copperShow = hasReachedCue(props, 'Bakır', 0.68);
  const aluShow = hasReachedCue(props, 'alüminyum', 0.74);
  const goldShow = hasReachedCue(props, 'altın', 0.8);
  const silverShow = hasReachedCue(props, 'gümüş', 0.86);

  usePsSfx(conduct, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Metallerin Genel Özellikleri" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/copper-metal.jpg`} alt="Bakır" label="Bakır (Cu)" />
          <PhotoCard src={`${ASSET_BASE}/gold-metal.jpg`} alt="Altın" label="Altın (Au)" />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Metallerin Genel Özellikleri"
      eyebrow="Element Sınıfları • Metaller"
      title="Metallerin Genel Özellikleri"
      tag="Parlak • İletken • İşlenebilir"
      caption={wire ? 'Metaller parlaktır, ısı ve elektriği iletir, tel ve levha hâline getirilebilir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Tablo + Özellikler */}
        <div className="col-span-5 min-h-0 flex flex-col gap-3">
          <div className="flex-1 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-2.5 flex items-center justify-center">
            <PeriodicTableDiagram highlightCategory="metal" />
          </div>
          <div className="shrink-0 grid grid-cols-3 gap-2">
            <div className={`rounded-xl border p-2.5 text-center text-[14px] font-extrabold ${shiny ? 'bg-sky-50 border-sky-400 text-sky-950' : 'bg-white border-slate-200 text-slate-600'}`}>
              Parlak Yüzey
            </div>
            <div className={`rounded-xl border p-2.5 text-center text-[14px] font-extrabold ${conduct ? 'bg-sky-50 border-sky-400 text-sky-950' : 'bg-white border-slate-200 text-slate-600'}`}>
              İyi İletken
            </div>
            <div className={`rounded-xl border p-2.5 text-center text-[14px] font-extrabold ${wire ? 'bg-sky-50 border-sky-400 text-sky-950' : 'bg-white border-slate-200 text-slate-600'}`}>
              Tel & Levha
            </div>
          </div>
        </div>

        {/* Sağ: 4 Gerçek Metal Fotoğrafı */}
        <div className="col-span-7 min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-3.5 items-stretch">
          <PhotoCard
            src={`${ASSET_BASE}/copper-metal.jpg`}
            alt="Bakır metali"
            label="Bakır (Cu)"
            sublabel="Elektrik kablolarında kullanılır"
            className={`transition-opacity duration-500 ${copperShow ? 'opacity-100 border-2 border-sky-400' : 'opacity-100'}`}
          />
          <CueReveal visible={aluShow} className="min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/aluminium-foil.jpg`}
              alt="Alüminyum folyo"
              label="Alüminyum (Al)"
              sublabel="Levha hâline getirilebilir"
              className="w-full"
            />
          </CueReveal>
          <CueReveal visible={goldShow} className="min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/gold-metal.jpg`}
              alt="Altın metali"
              label="Altın (Au)"
              sublabel="Parlak ve kolay işlenir"
              className="w-full"
            />
          </CueReveal>
          <CueReveal visible={silverShow} className="min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/silver-metal.jpg`}
              alt="Gümüş metali"
              label="Gümüş (Ag)"
              sublabel="En iyi elektrik iletkenlerinden"
              className="w-full"
            />
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 22 — METALLERİN HÂLİ VE ALAŞIMLAR (before-after) */
export function PsScene22MercuryAlloy(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mercuryShow = hasReachedCue(props, 'Cıva', 0.34);
  const alloyShow = hasReachedCue(props, 'alaşım adı verilen', 0.62);
  const compoundShow = hasReachedCue(props, 'Ametallerle ise bileşik', 0.82);

  usePsSfx(mercuryShow, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Metallerin İstisnası: Cıva" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/mercury-liquid.jpg`} alt="Sıvı cıva" label="Cıva: Sıvı Metal" />
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 flex items-center justify-center text-[26px] font-black text-sky-900">
            Metal + Metal = Alaşım
          </div>
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Metallerin İstisnası: Cıva"
      eyebrow="Metaller • İstisna & Alaşım"
      title="Metallerin İstisnası: Cıva"
      tag="Cıva: Sıvı Metal • Alaşım"
      caption={compoundShow ? 'Metaller kendi aralarında alaşım (karışım), ametallerle ise bileşik oluşturur.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/copper-metal.jpg`}
            alt="Katı metal örneği bakır"
            headerTag="Genel Kural"
            label="Çoğu Metal Katıdır"
            sublabel="Oda sıcaklığında katı hâlde"
            className="w-full"
          />
        </div>

        <div className={`col-span-4 min-h-0 flex transition-opacity duration-500 ${mercuryShow ? 'opacity-100' : 'opacity-30'}`}>
          <PhotoCard
            src={`${ASSET_BASE}/mercury-liquid.jpg`}
            alt="Oda sıcaklığında sıvı cıva"
            headerTag="Önemli İstisna"
            label="Cıva (Hg) Sıvıdır"
            sublabel="Oda sıcaklığında sıvı tek metal"
            className={`w-full ${mercuryShow ? 'border-2 border-sky-500' : ''}`}
          />
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-3.5">
          <CueReveal visible={alloyShow}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-4 shadow-sm">
              <div className="text-[19px] font-black text-sky-950">Metal + Metal = Alaşım</div>
              <p className="text-[15px] font-medium text-sky-900 mt-1">
                Metaller kendi aralarında bileşik değil, <strong>alaşım</strong> adı verilen karışımlar oluşturur.
              </p>
            </div>
          </CueReveal>
          <CueReveal visible={compoundShow}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-400 p-4 shadow-sm">
              <div className="text-[19px] font-black text-orange-950">Metal + Ametal = Bileşik</div>
              <p className="text-[15px] font-medium text-orange-900 mt-1">
                Ametallerle kimyasal bağ kurarak bileşik oluşturabilirler.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 23 — AMETALLER (macro-focus) */
export function PsScene23Nonmetals(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const hException = hasReachedCue(props, 'Hidrojen', 0.25);
  const dullBrittle = hasReachedCue(props, 'mat ve kırılgandır', 0.48);
  const graphiteShow = hasReachedCue(props, 'grafit, elektriği iletebilir', 0.78);

  usePsSfx(hException, props.isPlaying, 'soft-alert', 0.14);
  usePsSfx(graphiteShow, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Ametallerin Özellikleri" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/sulfur.jpg`} alt="Kükürt" label="Kükürt (Mat ve Kırılgan)" />
          <PhotoCard src={`${ASSET_BASE}/graphite.jpg`} alt="Grafit" label="Grafit (Elektriği İletir)" />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Ametallerin Özellikleri"
      eyebrow="Element Sınıfları • Ametaller"
      title="Ametallerin Özellikleri"
      tag="Hidrojen: Ametal • Grafit: İletken"
      caption={graphiteShow ? 'Grafit (karbon), ametal olmasına rağmen elektriği iletebilen istisnadır.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-4 min-h-0 flex flex-col gap-3">
          <div className="flex-1 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-2.5 flex items-center justify-center">
            <PeriodicTableDiagram highlightCategory="ametal" highlightSymbols={hException ? ['H'] : undefined} />
          </div>
          {hException && (
            <div className="shrink-0 rounded-xl bg-orange-50 border-2 border-orange-400 px-3.5 py-2.5 text-[15px] font-extrabold text-orange-950">
              İstisna 1: Hidrojen (H) 1. gruptadır ama ametaldir!
            </div>
          )}
        </div>

        <div className={`col-span-4 min-h-0 flex transition-opacity duration-500 ${dullBrittle ? 'opacity-100' : 'opacity-40'}`}>
          <PhotoCard
            src={`${ASSET_BASE}/sulfur.jpg`}
            alt="Kükürt kristali"
            headerTag="Genel Özellik"
            label="Kükürt (S)"
            sublabel="Mat, kırılgan ve yalıtkandır"
            className="w-full"
          />
        </div>

        <div className={`col-span-4 min-h-0 flex transition-opacity duration-500 ${graphiteShow ? 'opacity-100' : 'opacity-30'}`}>
          <PhotoCard
            src={`${ASSET_BASE}/graphite.jpg`}
            alt="Grafit örneği"
            headerTag="İstisna 2 • İletkenlik"
            label="Grafit (Karbon)"
            sublabel="Elektriği iletebilir"
            className={`w-full ${graphiteShow ? 'border-2 border-teal-500' : ''}`}
          />
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 24 — AMETALLERİN FİZİKSEL HÂLLERİ (data-visualization) */
export function PsScene24NonmetalStates(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const solidCue = hasReachedCue(props, 'katı', 0.12);
  const liquidCue = hasReachedCue(props, 'sıvı', 0.18);
  const gasCue = hasReachedCue(props, 'gaz', 0.24);
  const compareCue = hasReachedCue(props, 'aynı fiziksel durumda değildir', 0.45);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Üç Farklı Fiziksel Hâl" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-3 gap-4">
          <PhotoCard src={`${ASSET_BASE}/sulfur.jpg`} alt="Katı Kükürt" label="Katı: Kükürt" />
          <div className="rounded-2xl bg-red-50 border-2 border-red-400 flex items-center justify-center text-[24px] font-black text-red-900">Sıvı: Brom</div>
          <PhotoCard src={`${ASSET_BASE}/oxygen.jpg`} alt="Oksijen" label="Gaz: Oksijen" />
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Üç Farklı Fiziksel Hâl"
      eyebrow="Ametallerin Fiziksel Hâlleri"
      title="Üç Farklı Fiziksel Hâl"
      tag="Katı • Sıvı • Gaz"
      caption={compareCue ? 'Ametaller oda sıcaklığında katı, sıvı veya gaz hâlde bulunabilir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className={`min-h-0 flex transition-opacity duration-300 ${solidCue ? 'opacity-100' : 'opacity-100'}`}>
          <PhotoCard
            src={`${ASSET_BASE}/sulfur.jpg`}
            alt="Katı kükürt"
            headerTag="Katı Hâl"
            label="Kükürt (S)"
            sublabel="Tanecikler düzenli ve sabit"
            className="w-full border-2 border-orange-300"
          />
        </div>

        <CueReveal visible={liquidCue} className="min-h-0 flex">
          <div className="w-full min-h-0 rounded-2xl bg-white border-2 border-red-300 shadow-sm flex flex-col overflow-hidden">
            <div className="shrink-0 px-3.5 py-1.5 bg-red-50 border-b border-red-200 text-[14px] font-bold text-red-900">
              Sıvı Hâl
            </div>
            <div className="flex-1 min-h-0 bg-gradient-to-b from-amber-50 to-red-100 flex flex-col items-center justify-center p-4">
              <div className="w-24 h-28 rounded-b-3xl border-4 border-slate-400 bg-white/80 relative overflow-hidden flex items-end">
                <div className="w-full h-16 bg-red-800/85" />
              </div>
              <span className="mt-2 text-[14px] font-bold text-red-950">Koyu Kırmızı Sıvı</span>
            </div>
            <div className="shrink-0 px-3.5 py-2 bg-white border-t border-slate-200">
              <div className="text-[17px] font-extrabold text-slate-900">Brom (Br)</div>
              <div className="text-[14px] font-semibold text-slate-600">Oda sıcaklığında sıvı tek ametal</div>
            </div>
          </div>
        </CueReveal>

        <CueReveal visible={gasCue} className="min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/oxygen.jpg`}
            alt="Oksijen"
            headerTag="Gaz Hâl"
            label="Oksijen (O₂)"
            sublabel="Oda koşullarında serbest gaz"
            className="w-full border-2 border-sky-300"
          />
        </CueReveal>
      </div>
    </PsStage>
  );
}

/** SAHNE 25 — SOYGAZLAR (interface-simulation) */
export function PsScene25NobleGases(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const group8A = hasReachedCue(props, '8A grubunda', 0.16);
  const first3 = hasReachedCue(props, 'Helyum, neon, argon', 0.35);
  const next3 = hasReachedCue(props, 'kripton, ksenon ve radon', 0.48);
  const monoatomic = hasReachedCue(props, 'tek atomlu gaz', 0.65);
  const stable = hasReachedCue(props, 'bileşik oluşturmazlar', 0.8);

  usePsSfx(stable, props.isPlaying, 'correct', 0.15);

  const nobles = [
    { z: 2, sym: 'He', name: 'Helyum', show: first3 },
    { z: 10, sym: 'Ne', name: 'Neon', show: first3 },
    { z: 18, sym: 'Ar', name: 'Argon', show: first3 },
    { z: 36, sym: 'Kr', name: 'Kripton', show: next3 },
    { z: 54, sym: 'Xe', name: 'Ksenon', show: next3 },
    { z: 86, sym: 'Rn', name: 'Radon', show: next3 },
  ];

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Soygazlar" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/noble-gases.jpg`} alt="Soygaz tüpleri" label="Soygazlar (8A)" />
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-[24px] font-black text-emerald-900">
            Kararlı • Tek Atomlu Gaz
          </div>
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Soygazlar"
      eyebrow="Özel Ametal Grubu • 8A"
      title="Kararlı Gaz Elementleri"
      tag="Soygazlar = 8A Grubu"
      caption={stable ? 'Soygazlar kararlı yapıları nedeniyle normal koşullarda bileşik oluşturmaz.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/noble-gases.jpg`}
            alt="Parlayan soygaz deşarj tüpleri"
            headerTag={group8A ? '8A Grubu Gazları' : 'Soygazlar'}
            label="He, Ne, Ar, Kr, Xe"
            sublabel="Deşarj tüplerinde farklı renkler"
            className="w-full"
          />
        </div>

        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="grid grid-cols-3 gap-2.5">
            {nobles.map((n) => (
              <div
                key={n.sym}
                className={`rounded-xl border-2 px-3 py-2.5 flex items-center gap-2.5 transition-opacity ${
                  n.show ? 'opacity-100 bg-emerald-50 border-emerald-400' : 'opacity-25 bg-white border-slate-200'
                }`}
              >
                <span className="text-[13px] font-black text-blue-950">{n.z}</span>
                <span className="text-[22px] font-black text-emerald-900">{n.sym}</span>
                <span className="text-[14px] font-bold text-slate-700 truncate">{n.name}</span>
              </div>
            ))}
          </div>

          <CueReveal visible={monoatomic}>
            <div className="rounded-xl bg-white border-2 border-emerald-300 p-3.5 flex items-center justify-between">
              <div>
                <div className="text-[17px] font-black text-slate-900">Tek Atomlu Gaz Hâli</div>
                <div className="text-[14px] font-semibold text-slate-600">Bağımsız tek atomlar halinde hareket ederler.</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-emerald-500" />
                <span className="w-4 h-4 rounded-full bg-emerald-500" />
                <span className="w-4 h-4 rounded-full bg-emerald-500" />
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={stable}>
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-500 p-3.5 flex items-center gap-3">
              <ShieldCheck className="w-7 h-7 text-emerald-700 shrink-0" />
              <div className="text-[16px] font-extrabold text-emerald-950">
                Kararlı yapı: Normal koşullarda bileşik oluşturmazlar.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}

/** SAHNE 26 — ARGONUN KULLANIM ALANI (process-flow) */
export function PsScene26ArgonWelding(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const weldingShow = hasReachedCue(props, 'kaynak işlemleri', 0.35);
  const shieldT = easeInOutCubic(cueProgress(props, 'koruyucu gaz', 0.45, 0.78, 1.2));
  const atmosphereShow = hasReachedCue(props, 'koruyucu bir atmosfer', 0.72);

  usePsSfx(atmosphereShow, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <PsStage ariaLabel="Argon Nerede Kullanılır?" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/argon-welding.jpg`} alt="Argon kaynağı" label="Argon: Koruyucu Gaz" />
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-[26px] font-black text-emerald-900">
            18 Ar — Argon
          </div>
        </div>
      </PsStage>
    );
  }

  return (
    <PsStage
      ariaLabel="Argon Nerede Kullanılır?"
      eyebrow="Soygazların Kullanımı"
      title="Argon Nerede Kullanılır?"
      tag="Argon: Koruyucu Gaz"
      caption={atmosphereShow ? 'Argon, kaynak bölgesinin çevresinde koruyucu bir atmosfer oluşturur.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-6 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/argon-welding.jpg`}
            alt="Argon koruyucu gazı ile kaynak işlemi"
            headerTag="Sanayi Uygulaması"
            label="TIG / Argon Kaynağı"
            sublabel={weldingShow ? 'Kaynak işleminde koruyucu gaz' : 'Argon gazı kullanımı'}
            className="w-full"
          />
        </div>

        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-emerald-50 border-2 border-emerald-500 flex flex-col items-center justify-center shrink-0">
              <span className="text-[13px] font-black text-blue-950">18</span>
              <span className="text-[32px] font-black text-emerald-900 leading-none">Ar</span>
            </div>
            <div>
              <div className="text-[22px] font-black text-slate-900">Argon Gazı</div>
              <div className="text-[15px] font-semibold text-slate-600">8A Grubu • Kararlı Soygaz</div>
            </div>
          </div>

          {/* Koruyucu gaz akış şeması */}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Flame className="w-7 h-7 text-amber-600" />
              <span className="text-[16px] font-extrabold text-slate-900">Kaynak Bölgesi</span>
            </div>
            <ArrowRight className="w-6 h-6 text-emerald-600" />
            <div
              className="px-4 py-2 rounded-xl bg-emerald-100 border-2 border-emerald-500 text-emerald-950 text-[15px] font-black transition-opacity"
              style={{ opacity: r2(lerp(0.35, 1, shieldT)) }}
            >
              Koruyucu Atmosfer
            </div>
          </div>

          <CueReveal visible={atmosphereShow}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-3.5 flex items-center gap-3">
              <Zap className="w-6 h-6 text-emerald-700 shrink-0" />
              <span className="text-[15px] font-bold text-emerald-950">
                Tepkimeye girmediği için kaynak yapılan metali korur.
              </span>
            </div>
          </CueReveal>
        </div>
      </div>
    </PsStage>
  );
}
