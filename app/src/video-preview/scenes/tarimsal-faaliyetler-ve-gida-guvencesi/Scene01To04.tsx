'use client';

import React from 'react';
import {
  ArrowRight,
  CloudRain,
  Droplets,
  Fish,
  Layers,
  Mountain,
  Sprout,
  Tractor,
  Trees,
  Wheat,
} from 'lucide-react';
import { clamp01, cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { asset, CueReveal, PhotoCard, r2, TarimFrame } from './shared';

/* SAHNE 01 – Dolu Sofralar, Kırılgan Sistem (Merak Kancası) */
export function Scene01Opening(props: PreviewSceneProps) {
  const gapCue = hasReachedCue(props, 'yüz milyonlarca insan', 0.28);
  const accessCue = hasReachedCue(props, 'kimin, ne zaman', 0.56);
  const questionCue = hasReachedCue(props, 'birlikte sorgulayalım', 0.80);

  const zoom = lerp(1, 1.08, easeOutCubic(clamp01(props.progress)));
  const prodWidth = r2(lerp(20, 92, easeOutCubic(clamp01(props.progress * 2.5))));
  const accessGap = r2(lerp(0, 34, easeOutCubic(cueProgress(props, 'yüz milyonlarca', 0.28, 0.52))));

  return (
    <TarimFrame
      eyebrow="11. Sınıf · Coğrafya · COĞ.11.5.1"
      title={accessCue ? 'Tarımsal Faaliyetler ve Gıda Güvencesi' : 'Dolu Sofralar, Kırılgan Sistem'}
      rightTag="Merak Kancası"
      caption={questionCue ? 'Mesele yalnızca üretmek değil; gıdaya herkesin sürekli erişebilmesidir.' : undefined}
      thumbnail={props.thumbnail}
      ariaLabel="Dolu Sofralar, Kırılgan Sistem"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        {/* Left: Real wheat harvest photo with smooth push-in */}
        <div className="col-span-6 min-h-0">
          <div className="min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-white shadow-sm flex flex-col">
            <div className="relative w-full h-[290px] shrink-0 overflow-hidden bg-slate-100">
              <img
                src={asset('wheat-harvest.jpg')}
                alt="Modern buğday hasadı"
                loading="eager"
                className="w-full h-full object-contain"
                style={{ transform: `scale(${r2(zoom)})` }}
              />
            </div>
            <div className="px-4 py-3 bg-white border-t border-slate-100">
              <div className="text-[17px] font-extrabold text-slate-900">Küresel Tarımsal Üretim</div>
              <div className="text-[14px] font-medium text-slate-600 mt-0.5">
                8 milyar insanı besleyecek düzeyde gıda üretiliyor
              </div>
            </div>
          </div>
        </div>

        {/* Right: Hook question + Animated Production vs Access bar */}
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">
              Çarpıcı Çelişki
            </div>
            <p className="text-[22px] font-extrabold text-slate-900 mt-1 leading-snug">
              Dünya yeterince gıda üretiyorsa neden hâlâ açlık yaşanıyor?
            </p>
          </div>

          <CueReveal visible={gapCue}>
            <div className="rounded-2xl bg-white border border-[#D6CCB8] p-4 shadow-sm flex flex-col gap-3">
              <div>
                <div className="flex justify-between text-[14px] font-bold text-slate-800 mb-1">
                  <span>Küresel Gıda Üretimi</span>
                  <span className="text-teal-800">Yeterli Arz</span>
                </div>
                <div className="w-full h-4 rounded-lg bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-lg bg-teal-600" style={{ width: `${prodWidth}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[14px] font-bold text-slate-800 mb-1">
                  <span>Erişim ve Dağılım Açığı</span>
                  <span className="text-rose-700">Yüz Milyonlarca İnsan Risk Altında</span>
                </div>
                <div className="w-full h-4 rounded-lg bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-lg bg-rose-500" style={{ width: `${accessGap}%` }} />
                </div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={accessCue}>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 px-5 py-3.5 text-[17px] font-bold text-teal-950">
              Asıl soru: Gıdaya kimin, ne zaman ve nasıl ulaşabildiği!
            </div>
          </CueReveal>
        </div>
      </div>
    </TarimFrame>
  );
}

/* SAHNE 02 – Tarımsal Faaliyetlerin Kapsamı */
export function Scene02Scope(props: PreviewSceneProps) {
  const cropCue = hasReachedCue(props, 'bitkisel üretim', 0.25);
  const livestockCue = hasReachedCue(props, 'hayvancılık', 0.34);
  const forestCue = hasReachedCue(props, 'ormancılık ve su ürünleri', 0.44);
  const outputCue = hasReachedCue(props, 'temel besinleri sağlar', 0.68);

  const flowDash = r2(props.progress * 220);

  const branches = [
    {
      title: 'Bitkisel Üretim',
      desc: 'Tahıl, sebze, meyve ve sanayi bitkileri',
      Icon: Wheat,
      visible: cropCue,
      cls: 'bg-amber-50 border-amber-300 text-amber-950',
      iconCls: 'bg-amber-100 text-amber-800',
    },
    {
      title: 'Hayvancılık',
      desc: 'Büyükbaş, küçükbaş, kümes ve arıcılık',
      Icon: Sprout,
      visible: livestockCue,
      cls: 'bg-emerald-50 border-emerald-300 text-emerald-950',
      iconCls: 'bg-emerald-100 text-emerald-800',
    },
    {
      title: 'Ormancılık ve Su Ürünleri',
      desc: 'Orman ürünleri, deniz ve tatlı su balıkçılığı',
      Icon: Fish,
      visible: forestCue,
      cls: 'bg-sky-50 border-sky-300 text-sky-950',
      iconCls: 'bg-sky-100 text-sky-800',
    },
  ];

  return (
    <TarimFrame
      eyebrow="Bölüm 1 · Tarımsal Faaliyetler"
      title="Tarımsal Faaliyetlerin Kapsamı"
      rightTag="Üç Ana Kol"
      caption="Tarım; bitkisel üretim, hayvancılık ile ormancılık ve su ürünlerinin bütünüdür."
      thumbnail={props.thumbnail}
      ariaLabel="Tarımsal Faaliyetlerin Kapsamı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 items-center">
        {/* Left: 3 branches */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] px-4 py-3 shadow-sm">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">
              Geniş Tanım
            </div>
            <div className="text-[18px] font-extrabold text-slate-900 mt-0.5">
              Tarım sadece tarla ekimi değildir
            </div>
          </div>

          {branches.map((b) => (
            <CueReveal key={b.title} visible={b.visible} fromY={10}>
              <div className={`rounded-2xl border p-4 shadow-sm flex items-center gap-3.5 ${b.cls}`}>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${b.iconCls}`}>
                  <b.Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[18px] font-extrabold leading-tight">{b.title}</div>
                  <div className="text-[14px] font-semibold opacity-85 mt-0.5">{b.desc}</div>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>

        {/* Center: Animated SVG process flow lines */}
        <div className="col-span-2 min-h-0 h-full flex items-center justify-center">
          <svg viewBox="0 0 180 320" className="w-full h-[300px]" aria-hidden="true">
            <path
              d="M 10 60 C 80 60, 100 160, 170 160"
              fill="none"
              stroke={cropCue ? '#D97706' : '#CBD5E1'}
              strokeWidth="4"
              strokeDasharray="10 8"
              strokeDashoffset={-flowDash}
            />
            <path
              d="M 10 160 L 170 160"
              fill="none"
              stroke={livestockCue ? '#059669' : '#CBD5E1'}
              strokeWidth="4"
              strokeDasharray="10 8"
              strokeDashoffset={-flowDash}
            />
            <path
              d="M 10 260 C 80 260, 100 160, 170 160"
              fill="none"
              stroke={forestCue ? '#0284C7' : '#CBD5E1'}
              strokeWidth="4"
              strokeDasharray="10 8"
              strokeDashoffset={-flowDash}
            />
            <circle cx="166" cy="160" r="8" fill={outputCue ? '#0F766E' : '#94A3B8'} />
          </svg>
        </div>

        {/* Right: Output node */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={outputCue} fromY={10}>
            <div className="rounded-2xl bg-white border-2 border-teal-600 p-6 shadow-md flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-wider text-teal-800">
                <Trees className="w-5 h-5" />
                <span>Ortak Sonuç</span>
              </div>
              <div className="text-[24px] font-black text-slate-900 leading-snug">
                Temel Besin ve Ham Madde Arzı
              </div>
              <p className="text-[16px] font-semibold text-slate-700 leading-relaxed">
                Üç kolun birlikte ürettiği ürünler hem doğrudan sofralara hem de gıda sanayisine kaynak sağlar.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </TarimFrame>
  );
}

/* SAHNE 03 – Doğal Koşulların Tarıma Etkisi */
export function Scene03NaturalFactors(props: PreviewSceneProps) {
  const climateCue = hasReachedCue(props, 'İklim koşulları', 0.25);
  const soilCue = hasReachedCue(props, 'Verimli toprak', 0.52);
  const terraceCue = hasReachedCue(props, 'yamaçları teraslayarak', 0.70);

  const zoom = lerp(1, 1.07, easeOutCubic(cueProgress(props, 'yamaçları teraslayarak', 0.65, 0.95)));

  const factors = [
    {
      title: 'İklim (Sıcaklık ve Yağış)',
      desc: 'Yetişecek ürün çeşidinin temel sınırını çizer.',
      Icon: CloudRain,
      vis: climateCue,
      cls: 'bg-sky-50 border-sky-200 text-sky-950',
    },
    {
      title: 'Toprak Verimliliği',
      desc: 'Mineral ve humus zenginliği üretimi doğrudan artırır.',
      Icon: Layers,
      vis: soilCue,
      cls: 'bg-amber-50 border-amber-200 text-amber-950',
    },
    {
      title: 'Su Kaynakları',
      desc: 'Akarsu ve yer altı suları düzenli sulamayı mümkün kılar.',
      Icon: Droplets,
      vis: soilCue,
      cls: 'bg-teal-50 border-teal-200 text-teal-950',
    },
    {
      title: 'Yer Şekilleri (Eğim ve Yükselti)',
      desc: 'Engebeli yamaçlar teraslama ile tarıma kazandırılır.',
      Icon: Mountain,
      vis: terraceCue,
      cls: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    },
  ];

  return (
    <TarimFrame
      eyebrow="Bölüm 1 · Doğal Koşullar"
      title="Doğal Koşulların Tarıma Etkisi"
      rightTag="Coğrafi Sınırlar"
      caption="İnsanlar dağlık alanlarda eğimi teraslayarak doğal engelleri aşar."
      thumbnail={props.thumbnail}
      ariaLabel="Doğal Koşulların Tarıma Etkisi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        {/* Left: Real terraced agriculture photo */}
        <div className="col-span-6 min-h-0">
          <div className="min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] bg-white shadow-sm flex flex-col">
            <div className="relative w-full h-[290px] shrink-0 overflow-hidden bg-slate-100">
              <img
                src={asset('terraced-agriculture.jpg')}
                alt="Dağlık arazide teras tarımı"
                loading="eager"
                className="w-full h-full object-contain"
                style={{ transform: `scale(${r2(zoom)})` }}
              />
            </div>
            <div className="px-4 py-3 bg-white border-t border-slate-100">
              <div className="text-[16px] font-extrabold text-slate-900">Teras Tarımı (Yamaç Düzenlemesi)</div>
              <div className="text-[14px] font-medium text-slate-600 mt-0.5">
                Eğimli arazilerde erozyonu önleyip tarım alanı oluşturma
              </div>
            </div>
          </div>
        </div>

        {/* Right: 4 natural factors */}
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-3">
          {factors.map((f) => (
            <CueReveal key={f.title} visible={f.vis} fromY={10}>
              <div className={`rounded-xl border px-4 py-3 shadow-sm flex items-center gap-3.5 ${f.cls}`}>
                <f.Icon className="w-6 h-6 shrink-0" />
                <div>
                  <div className="text-[17px] font-extrabold leading-tight">{f.title}</div>
                  <div className="text-[14px] font-semibold opacity-85 mt-0.5">{f.desc}</div>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </TarimFrame>
  );
}

/* SAHNE 04 – Ekstansif ve İntansif Tarım (Before / After) */
export function Scene04IntensiveVsExtensive(props: PreviewSceneProps) {
  const extCue = hasReachedCue(props, 'ekstansif tarımda', 0.25);
  const intCue = hasReachedCue(props, 'intansif, yani modern', 0.56);

  const extYield = r2(lerp(12, 32, easeOutCubic(cueProgress(props, 'ekstansif', 0.25, 0.5))));
  const intYield = r2(lerp(15, 90, easeOutCubic(cueProgress(props, 'intansif', 0.56, 0.9))));

  return (
    <TarimFrame
      eyebrow="Bölüm 1 · Üretim Yöntemleri"
      title="Ekstansif ve İntansif Tarım"
      rightTag="Verimlilik Dönüşümü"
      caption="Modern sulama, gübreleme ve ıslah ile birim alandan alınan verim katlanır."
      thumbnail={props.thumbnail}
      ariaLabel="Ekstansif ve İntansif Tarım"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden items-center">
        {/* Left: Extensive farming */}
        <div className="col-span-5 min-h-0 flex flex-col gap-3">
          <PhotoCard
            src={asset('traditional-plowing.jpg')}
            alt="Geleneksel ekstansif tarım"
            label="Ekstansif (İlkel) Tarım"
            sublabel="Doğaya bağımlı · Sınırlı sulama ve gübreleme"
            heightClass="h-[220px]"
          />
          <div className="rounded-xl bg-white border border-[#D6CCB8] px-4 py-3 shadow-sm">
            <div className="flex justify-between text-[14px] font-bold text-slate-700 mb-1.5">
              <span>Birim Alan Verimi</span>
              <span className="text-amber-800">{extCue ? 'Düşük ve Dalgalı' : 'Ölçülüyor'}</span>
            </div>
            <div className="w-full h-4 rounded-lg bg-slate-100 overflow-hidden">
              <div className="h-full rounded-lg bg-amber-500" style={{ width: `${extYield}%` }} />
            </div>
          </div>
        </div>

        {/* Center arrow */}
        <div className="col-span-2 min-h-0 flex flex-col items-center justify-center gap-2">
          <div
            className={`w-14 h-14 rounded-full border-2 flex items-center justify-center shadow-sm transition-all duration-300 ${
              intCue ? 'bg-teal-600 border-teal-700 text-white' : 'bg-white border-[#D6CCB8] text-slate-500'
            }`}
          >
            <ArrowRight className="w-7 h-7" />
          </div>
          <div className="text-[13px] font-extrabold text-slate-700 text-center flex items-center gap-1">
            <Tractor className="w-4 h-4 text-teal-700" />
            <span>Teknoloji</span>
          </div>
        </div>

        {/* Right: Intensive farming (preview opacity-30 until cue, then opacity-100 per before-after rule) */}
        <div
          className="col-span-5 min-h-0 flex flex-col gap-3 transition-opacity duration-500"
          style={{ opacity: intCue ? 1 : 0.3 }}
        >
          <PhotoCard
            src={asset('drip-irrigation.jpg')}
            alt="Modern sulama ile intansif tarım"
            label="İntansif (Modern) Tarım"
            sublabel="Sulama, tohum ıslahı, gübreleme ve makineleşme"
            heightClass="h-[220px]"
            accent="border-teal-400"
          />
          <div className="rounded-xl bg-white border border-teal-300 px-4 py-3 shadow-sm">
            <div className="flex justify-between text-[14px] font-bold text-slate-700 mb-1.5">
              <span>Birim Alan Verimi</span>
              <span className="text-teal-800">{intCue ? 'Yüksek ve İstikrarlı' : 'Bekleniyor'}</span>
            </div>
            <div className="w-full h-4 rounded-lg bg-slate-100 overflow-hidden">
              <div className="h-full rounded-lg bg-teal-600" style={{ width: `${intYield}%` }} />
            </div>
          </div>
        </div>
      </div>
    </TarimFrame>
  );
}
