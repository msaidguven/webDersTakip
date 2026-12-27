'use client';

import React from 'react';
import { ArrowRight, Ban, CheckCircle2 } from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  ChemStage,
  CueReveal,
  n2,
  PhotoCard,
  useChemSfx,
} from './shared';

/** SAHNE 22 — İYONİK BİLEŞİKLERİN ADLANDIRILMASI (interface-simulation) */
export function BagScene22IonicNaming(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const cationPart = hasReachedCue(props, 'sodyum katyonunu', 0.3);
  const anionPart = hasReachedCue(props, 'klorür anyonunu', 0.48);
  const fullName = hasReachedCue(props, 'sodyum klorürdür', 0.64);
  const noPrefix = hasReachedCue(props, 'Latince ön ekler kullanılmaz', 0.8);

  useChemSfx(fullName, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="İyonik Bileşiklerin Adlandırılması" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center text-[30px] font-black text-slate-900">
          NaCl → Sodyum Klorür (Ön Ek Yok)
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="İyonik Bileşiklerin Adlandırılması"
      eyebrow="Adlandırma • İyonik Bileşikler"
      title="İyonik Bileşiklerin Adlandırılması"
      tag="Katyon + Anyon"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden flex flex-col justify-center gap-6">
        <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-8 flex items-center justify-center gap-6">
          <div className="px-7 py-5 rounded-2xl bg-orange-50 border-2 border-orange-300 text-center">
            <div className="text-[42px] font-black text-orange-900">Na</div>
            <div className="text-[18px] font-bold text-orange-800">
              {cationPart ? 'Sodyum (Katyon)' : '1. Katyon'}
            </div>
          </div>
          <span className="text-[36px] font-black text-slate-500">+</span>
          <div className="px-7 py-5 rounded-2xl bg-blue-50 border-2 border-blue-300 text-center">
            <div className="text-[42px] font-black text-blue-900">Cl</div>
            <div className="text-[18px] font-bold text-blue-800">
              {anionPart ? 'Klorür (Anyon)' : '2. Anyon'}
            </div>
          </div>
          <ArrowRight className="w-10 h-10 text-amber-700" />
          <div
            className={`px-8 py-5 rounded-2xl border-2 text-center transition-all duration-300 ${
              fullName ? 'bg-amber-50 border-amber-400 opacity-100' : 'bg-slate-50 border-slate-200 opacity-40'
            }`}
          >
            <div className="text-[34px] font-black text-amber-950">Sodyum Klorür</div>
            <div className="text-[17px] font-bold text-amber-800">NaCl</div>
          </div>
        </div>

        <CueReveal visible={noPrefix}>
          <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 px-6 py-4 flex items-center justify-center gap-4 shadow-sm">
            <Ban className="w-7 h-7 text-rose-700 shrink-0" />
            <div className="text-[20px] font-extrabold text-rose-950">
              İyonik bileşiklerde <span className="line-through">mono, di, tri</span> gibi Latince ön ekler kullanılmaz.
            </div>
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 23 — DEĞİŞKEN DEĞERLİK: DEMİR(II) VE DEMİR(III) (before-after) */
export function BagScene23IronRomanNumerals(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const romanHint = hasReachedCue(props, 'Romen rakamıyla belirtilir', 0.25);
  const fe2 = hasReachedCue(props, 'demir artı iki yüklüdür', 0.52);
  const fe3 = hasReachedCue(props, 'artı üç yüklüdür', 0.8);

  useChemSfx(fe2 || fe3, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Değişken Değerlik: Demir(II) ve Demir(III)" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center text-[24px] font-black text-slate-900">
            FeCl₂ → Demir(II) klorür
          </div>
          <PhotoCard src={`${ASSET_BASE}/demir-klorur.jpg`} alt="Demir(III) klorür" label="FeCl₃ → Demir(III) klorür" />
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Değişken Değerlik: Demir(II) ve Demir(III)"
      eyebrow="Adlandırma • Romen Rakamı"
      title="Değişken Değerlik: Demir(II) ve Demir(III)"
      tag="Metalin Yükü"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* FeCl2 */}
        <div className="col-span-4 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-orange-300 p-5 flex flex-col justify-center gap-3 shadow-sm">
          <div className="text-[28px] font-black text-slate-900">FeCl₂</div>
          <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-2.5 text-[17px] font-bold text-blue-900">
            2 × Cl⁻ = −2 toplam yük
          </div>
          <CueReveal visible={fe2}>
            <div className="rounded-xl bg-orange-50 border border-orange-300 px-4 py-2.5 text-[17px] font-bold text-orange-950">
              Fe²⁺ (+2 yük) dengeler
            </div>
            <div className="mt-3 rounded-xl bg-amber-100 border border-amber-300 px-4 py-3 text-center text-[20px] font-black text-amber-950">
              Demir(II) klorür
            </div>
          </CueReveal>
        </div>

        {/* FeCl3 */}
        <CueReveal visible={romanHint} className="col-span-4 min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-400 p-5 flex flex-col justify-center gap-3 shadow-sm">
            <div className="text-[28px] font-black text-slate-900">FeCl₃</div>
            <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-2.5 text-[17px] font-bold text-blue-900">
              3 × Cl⁻ = −3 toplam yük
            </div>
            <CueReveal visible={fe3}>
              <div className="rounded-xl bg-orange-50 border border-orange-300 px-4 py-2.5 text-[17px] font-bold text-orange-950">
                Fe³⁺ (+3 yük) dengeler
              </div>
              <div className="mt-3 rounded-xl bg-amber-100 border border-amber-300 px-4 py-3 text-center text-[20px] font-black text-amber-950">
                Demir(III) klorür
              </div>
            </CueReveal>
          </div>
        </CueReveal>

        {/* Gerçek Demir(III) klorür numunesi */}
        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/demir-klorur.jpg`}
            alt="Gerçek demir(III) klorür numunesi"
            label="Demir(III) Klorür"
            sublabel="Gerçek numune"
            className="w-full"
          />
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 24 — KOVALENT BİLEŞİKLERİN ADLANDIRILMASI (process-flow) */
export function BagScene24CovalentNaming(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const monoShow = hasReachedCue(props, 'mono bir', 0.25);
  const diShow = hasReachedCue(props, 'di iki', 0.34);
  const triShow = hasReachedCue(props, 'tri üç', 0.42);
  const tetraShow = hasReachedCue(props, 'tetra dört', 0.5);
  const firstRule = hasReachedCue(props, 'birinci ametalden', 0.62);
  const secondRule = hasReachedCue(props, 'ikinci ametalden', 0.78);

  useChemSfx(secondRule, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Kovalent Bileşiklerin Adlandırılması" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-emerald-300 flex items-center justify-center text-[26px] font-black text-slate-900">
          Mono (1) • Di (2) • Tri (3) • Tetra (4)
        </div>
      </ChemStage>
    );
  }

  const prefixes = [
    { num: '1', name: 'Mono', visible: monoShow },
    { num: '2', name: 'Di', visible: diShow },
    { num: '3', name: 'Tri', visible: triShow },
    { num: '4', name: 'Tetra', visible: tetraShow },
  ];

  return (
    <ChemStage
      ariaLabel="Kovalent Bileşiklerin Adlandırılması"
      eyebrow="Adlandırma • Kovalent Bileşikler"
      title="Kovalent Bileşiklerin Adlandırılması"
      tag="Latince Sayı Ön Ekleri"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden flex flex-col justify-center gap-5">
        {/* Ön ekler */}
        <div className="grid grid-cols-4 gap-4">
          {prefixes.map((p) => (
            <CueReveal key={p.num} visible={p.visible}>
              <div className="rounded-2xl bg-white border-2 border-emerald-300 p-5 text-center shadow-sm">
                <div className="text-[32px] font-black text-emerald-700">{p.num}</div>
                <div className="text-[22px] font-black text-slate-900">{p.name}</div>
              </div>
            </CueReveal>
          ))}
        </div>

        {/* Mono kuralı */}
        <div className="grid grid-cols-2 gap-5">
          <CueReveal visible={firstRule}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 shadow-sm">
              <div className="text-[19px] font-black text-rose-950">1. Ametalde 1 Atom Varsa</div>
              <p className="mt-1 text-[18px] font-bold text-rose-900">
                <span className="line-through">mono</span> ön eki kullanılmaz.
              </p>
            </div>
          </CueReveal>
          <CueReveal visible={secondRule}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 shadow-sm">
              <div className="text-[19px] font-black text-emerald-950">2. Ametalde 1 Atom Varsa</div>
              <p className="mt-1 text-[18px] font-bold text-emerald-900">
                <strong>mono</strong> ön eki mutlaka kullanılır.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 25 — YAYGIN ADLAR: SU VE AMONYAK (macro-focus) */
export function BagScene25CommonNames(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const waterSys = hasReachedCue(props, 'dihidrojen monoksittir', 0.25);
  const waterCom = hasReachedCue(props, 'su olarak tanırız', 0.42);
  const ammSys = hasReachedCue(props, 'trihidrojen mononitrürdür', 0.62);
  const ammCom = hasReachedCue(props, 'amonyaktır', 0.78);

  useChemSfx(waterCom || ammCom, props.isPlaying, 'soft-pop', 0.15);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Yaygın Adlar: Su ve Amonyak" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/su-molekulu.png`} alt="Su molekülü" label="H₂O → Su" />
          <PhotoCard src={`${ASSET_BASE}/amonyak-molekulu.png`} alt="Amonyak molekülü" label="NH₃ → Amonyak" />
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Yaygın Adlar: Su ve Amonyak"
      eyebrow="Adlandırma • Yaygın Adlar"
      title="Yaygın Adlar: Su ve Amonyak"
      tag="H₂O ve NH₃"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: H2O */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 p-5 flex flex-col gap-3 shadow-sm">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[26px] font-black text-slate-900">H₂O</span>
            <span className="px-3.5 py-1 rounded-full bg-sky-100 text-sky-900 text-[16px] font-bold">
              {waterCom ? 'Yaygın Ad: Su' : 'Su Molekülü'}
            </span>
          </div>
          <div className="flex-1 min-h-0 flex">
            <PhotoCard src={`${ASSET_BASE}/su-molekulu.png`} alt="Su molekülü 3B modeli" className="w-full" />
          </div>
          <CueReveal visible={waterSys} className="shrink-0">
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-2.5 flex items-center justify-between">
              <span className="text-[16px] font-bold text-slate-700">Sistematik: Dihidrojen monoksit</span>
              {waterCom ? <span className="text-[19px] font-black text-sky-900">→ Su</span> : null}
            </div>
          </CueReveal>
        </div>

        {/* Sağ: NH3 */}
        <CueReveal visible={ammSys} className="col-span-6 min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-300 p-5 flex flex-col gap-3 shadow-sm">
            <div className="shrink-0 flex items-center justify-between">
              <span className="text-[26px] font-black text-slate-900">NH₃</span>
              <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[16px] font-bold">
                {ammCom ? 'Yaygın Ad: Amonyak' : 'Amonyak Molekülü'}
              </span>
            </div>
            <div className="flex-1 min-h-0 flex">
              <PhotoCard src={`${ASSET_BASE}/amonyak-molekulu.png`} alt="Amonyak molekülü 3B modeli" className="w-full" />
            </div>
            <div className="shrink-0 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 flex items-center justify-between">
              <span className="text-[16px] font-bold text-slate-700">Sistematik: Trihidrojen mononitrür</span>
              {ammCom ? <span className="text-[19px] font-black text-emerald-900">→ Amonyak</span> : null}
            </div>
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 26 — ÜÇ BAĞ TÜRÜNÜN KARŞILAŞTIRILMASI (data-visualization) */
export function BagScene26ThreeBondsComparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showMet = hasReachedCue(props, 'metalik bağda', 0.16);
  const showIon = hasReachedCue(props, 'iyonik bağda', 0.36);
  const showCov = hasReachedCue(props, 'kovalent bağda', 0.56);
  const commonPt = hasReachedCue(props, 'elektrostatik etkileşimlerdir', 0.78);

  useChemSfx(commonPt, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Üç Bağ Türünün Karşılaştırılması" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-3 gap-4">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 flex items-center justify-center text-[22px] font-black text-sky-900">
            Metalik: Elektron Denizi
          </div>
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 flex items-center justify-center text-[22px] font-black text-amber-900">
            İyonik: Elektron Transferi
          </div>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex items-center justify-center text-[22px] font-black text-emerald-900">
            Kovalent: Ortaklaşma
          </div>
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Üç Bağ Türünün Karşılaştırılması"
      eyebrow="Bütüncül Sentez"
      title="Üç Bağ Türünün Karşılaştırılması"
      tag="Elektron Davranışı"
      caption={commonPt ? 'Ortak nokta: Elektrostatik etkileşim • Farklılık: Elektronların davranışı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div
          className={`min-h-0 overflow-hidden rounded-2xl bg-white border-2 p-5 flex flex-col justify-between shadow-sm ${
            showMet ? 'border-sky-400' : 'border-slate-200'
          }`}
        >
          <div className="text-[22px] font-black text-sky-900">1. Metalik Bağ</div>
          <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-[18px] font-bold text-sky-950">
            Pozitif metal katyonları ile serbest elektron denizi arasındaki çekim.
          </div>
          <div className="text-[16px] font-bold text-slate-700">Elektronlar tüm kristalde serbest.</div>
        </div>

        <CueReveal visible={showIon} className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-400 p-5 flex flex-col justify-between shadow-sm">
            <div className="text-[22px] font-black text-amber-900">2. İyonik Bağ</div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-[18px] font-bold text-amber-950">
              Metalden ametele elektron transferi ve zıt yüklü iyonların çekimi.
            </div>
            <div className="text-[16px] font-bold text-slate-700">3B kristal örgü oluşturur.</div>
          </div>
        </CueReveal>

        <CueReveal visible={showCov} className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-400 p-5 flex flex-col justify-between shadow-sm">
            <div className="text-[22px] font-black text-emerald-900">3. Kovalent Bağ</div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-[18px] font-bold text-emerald-950">
              Ametal atomlarının valans elektronlarını ortaklaşa kullanması.
            </div>
            <div className="text-[16px] font-bold text-slate-700">Molekül yapıları oluşturur.</div>
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 27 — KAPANIŞ ETKİNLİĞİ: METAL NEDEN İLETKEN, TUZ NEDEN KIRILGANDIR? (knowledge-challenge) */
export function BagScene27MetalVsSaltProperties(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const metalSlide = easeInOutCubic(
    cueProgress(props, 'katmanların belirli koşullarda kaymasına', 0.42, 0.62, 1.5)
  );
  const saltShift = easeInOutCubic(
    cueProgress(props, 'aynı yüklü iyonlar karşı karşıya gelebilir', 0.6, 0.8, 1.4)
  );
  const shatter = hasReachedCue(props, 'kristal yapı kırılabilir', 0.78);

  useChemSfx(shatter, props.isPlaying, 'soft-alert', 0.16);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Metal İletken, Tuz Kırılgan" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/metal-numunesi.jpg`} alt="Metal numunesi" label="Metal: İletken & Şekillenir" />
          <PhotoCard src={`${ASSET_BASE}/nacl-kristali.jpg`} alt="Tuz kristali" label="Tuz: İtme İle Kırılır" />
        </div>
      </ChemStage>
    );
  }

  return (
    <ChemStage
      ariaLabel="Metal Neden İletken, Tuz Neden Kırılgandır?"
      eyebrow="Bağ Türü → Fiziksel Özellik"
      title="Metal İletken, Tuz Neden Kırılgan?"
      tag="Yapı–Özellik İlişkisi"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Metal */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 p-4 flex flex-col gap-3 shadow-sm">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[20px] font-black text-sky-950">Metal: Şekillenebilir &amp; İletken</span>
            <CheckCircle2 className="w-6 h-6 text-sky-600" />
          </div>
          <div className="h-[175px] shrink-0 flex">
            <PhotoCard src={`${ASSET_BASE}/metal-numunesi.jpg`} alt="Metal numunesi" className="w-full" />
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center">
            <svg viewBox="0 0 420 150" className="w-full h-full">
              {[0, 1, 2, 3].map((i) => (
                <circle key={`t-${i}`} cx={n2(85 + i * 75 + metalSlide * 36)} cy={52} r={19} fill="#FFEDD5" stroke="#EA580C" strokeWidth={2.5} />
              ))}
              {[0, 1, 2, 3].map((i) => (
                <circle key={`b-${i}`} cx={85 + i * 75} cy={104} r={19} fill="#FFEDD5" stroke="#EA580C" strokeWidth={2.5} />
              ))}
              <text x={210} y={142} textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369A1">
                Katmanlar kaysa da elektron denizi yapıyı bir arada tutar.
              </text>
            </svg>
          </div>
        </div>

        {/* Sağ: Tuz Kristali */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-300 p-4 flex flex-col gap-3 shadow-sm">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[20px] font-black text-amber-950">Tuz Kristali: Kırılgan</span>
            <span className="px-3 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[14px] font-bold">
              {shatter ? 'Aynı Yük İtmesi!' : 'İyonik Örgü'}
            </span>
          </div>
          <div className="h-[175px] shrink-0 flex">
            <PhotoCard src={`${ASSET_BASE}/nacl-kristali.jpg`} alt="Sodyum klorür kristali" className="w-full" />
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center">
            <svg viewBox="0 0 420 150" className="w-full h-full">
              {[0, 1, 2, 3].map((i) => {
                const isPos = i % 2 === 0;
                const shiftX = n2(saltShift * 68);
                return (
                  <circle
                    key={`st-${i}`}
                    cx={85 + i * 68 + shiftX}
                    cy={50}
                    r={19}
                    fill={isPos ? '#FFEDD5' : '#DBEAFE'}
                    stroke={shatter ? '#E11D48' : isPos ? '#EA580C' : '#2563EB'}
                    strokeWidth={2.5}
                  />
                );
              })}
              {[0, 1, 2, 3].map((i) => {
                const isPos = i % 2 === 1;
                return (
                  <circle
                    key={`sb-${i}`}
                    cx={85 + i * 68}
                    cy={102}
                    r={19}
                    fill={isPos ? '#FFEDD5' : '#DBEAFE'}
                    stroke={isPos ? '#EA580C' : '#2563EB'}
                    strokeWidth={2.5}
                  />
                );
              })}
              <text x={210} y={142} textAnchor="middle" fontSize="14" fontWeight="800" fill="#9A3412">
                {shatter ? 'Aynı yükler karşılaşınca birbirini iter ve kırılır.' : 'Düzenli zıt yüklü katmanlar'}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </ChemStage>
  );
}
