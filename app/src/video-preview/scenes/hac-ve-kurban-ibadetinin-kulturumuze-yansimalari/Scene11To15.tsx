'use client';

import React from 'react';
import { ArrowRight, Ban, CheckCircle2, HeartHandshake, Sparkles } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, HK_COLORS, r2, useSceneSfx } from './shared';

/** SAHNE 11 — BAYRAMDA PAYLAŞMA VE YARDIMLAŞMA (process-flow) */
export function HkScene11PaylasmaYardimlasma(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'harçlık ve şeker', fallbackProgress: 0.16 },
    { phrase: 'baklavalar hazırlanır', fallbackProgress: 0.36 },
    { phrase: 'ihtiyaç sahiplerine, komşulara', fallbackProgress: 0.58 },
    { phrase: 'Kızılay gibi yardım kuruluşları', fallbackProgress: 0.78 },
  ]);

  const c2 = easeOutCubic(cueProgress(props, 'baklavalar hazırlanır', 0.32, 0.54, 0.75));
  const c3 = easeOutCubic(cueProgress(props, 'ihtiyaç sahiplerine, komşulara', 0.54, 0.76, 0.75));
  const c4 = easeOutCubic(cueProgress(props, 'Kızılay gibi yardım kuruluşları', 0.76, 0.94, 0.75));

  useSceneSfx(stage >= 1, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bayramın Paylaşma Ruhu" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-200 bg-white">
          <img src={`${ASSET_BASE}/turk-baklava.jpg`} alt="Türk baklavası" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  const cards = [
    {
      title: 'Harçlık ve Şeker',
      img: 'lokum-seker-ikrami.jpg',
      alt: 'Bayram şekeri olarak ikram edilen lokum',
      border: 'border-amber-600',
      bg: 'bg-amber-50 text-amber-950',
      t: 1,
    },
    {
      title: 'Bayram Yemekleri',
      img: 'turk-baklava.jpg',
      alt: 'Bayram baklavası',
      border: 'border-teal-700',
      bg: 'bg-teal-50 text-teal-950',
      t: c2,
    },
    {
      title: 'Et Paylaşımı',
      img: 'kurban-eti-dagitim.jpg',
      alt: 'Kurban etlerinin paylaşılması',
      border: 'border-emerald-700',
      bg: 'bg-emerald-50 text-emerald-950',
      t: c3,
    },
    {
      title: 'Yardım Kuruluşları',
      img: 'kizilay-yardim.jpg',
      alt: 'Kızılay gibi yardım kuruluşları',
      border: 'border-rose-700',
      bg: 'bg-rose-50 text-rose-950',
      t: c4,
    },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bayramın Paylaşma Ruhu"
      eyebrow="Dayanışma Akışı"
      title="Bayramın Paylaşma Ruhu"
      rightTag="DKAB.7.2.3.b"
      caption={c4 > 0.2 ? 'Bayram ikramlarından kurumsal yardımlaşmaya uzanan paylaşma kültürü' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px]">
        {/* Yatay akış oku */}
        <svg viewBox="0 0 1168 430" className="absolute inset-0 w-full h-full pointer-events-none z-10">
          <path
            d="M 140 398 L 1030 398"
            fill="none"
            stroke={HK_COLORS.teal}
            strokeWidth="4"
            strokeDasharray="900"
            strokeDashoffset={r2(900 * (1 - clamp01((c2 + c3 + c4) / 3)))}
            strokeLinecap="round"
          />
        </svg>

        <div className="grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-5 h-[365px] min-h-0 overflow-hidden">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              className={`rounded-2xl bg-white border-2 ${card.border} shadow-lg overflow-hidden flex flex-col min-h-0`}
              style={{
                opacity: idx === 0 ? 1 : clamp01(card.t),
                transform: `translateY(${r2(lerp(16, 0, idx === 0 ? 1 : card.t))}px)`,
              }}
            >
              <div className="h-[260px] w-full shrink-0 overflow-hidden bg-slate-100">
                <img src={`${ASSET_BASE}/${card.img}`} alt={card.alt} className="w-full h-full object-cover" />
              </div>
              <div className={`flex-1 px-3 ${card.bg} flex items-center justify-center font-black text-[18px] text-center`}>
                {card.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — AKİKA KURBANI (macro-focus) */
export function HkScene12AkikaKurbani(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'yeni bir bebeğin', fallbackProgress: 0.14 },
    { phrase: 'akika kurbanı denir', fallbackProgress: 0.38 },
    { phrase: 'hükmü sünnettir', fallbackProgress: 0.62 },
    { phrase: 'herkes yiyebilir', fallbackProgress: 0.8 },
  ]);

  const titleT = easeOutCubic(cueProgress(props, 'akika kurbanı denir', 0.34, 0.56, 0.75));
  const hukumT = easeOutCubic(cueProgress(props, 'hükmü sünnettir', 0.58, 0.78, 0.75));
  const eatT = easeOutCubic(cueProgress(props, 'herkes yiyebilir', 0.76, 0.94, 0.75));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Akika Kurbanı Nedir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/yenidogan-bebek-aile.jpg`} alt="Yeni doğan bebek ve aile" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Akika Kurbanı Nedir"
      eyebrow="Kurban Çeşitleri"
      title="Akika Kurbanı Nedir?"
      rightTag="Hükmü: Sünnet"
      caption={eatT > 0.2 ? 'Akika kurbanının etinden aile fertleri dâhil herkes yiyebilir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol Fotoğraf: Yeni Doğan Bebek ve Aile (t=0 net) */}
        <div className="col-span-6 rounded-2xl bg-white border-2 border-teal-700 shadow-lg overflow-hidden flex flex-col min-h-0">
          <div className="h-[310px] w-full shrink-0 overflow-hidden bg-amber-50">
            <img
              src={`${ASSET_BASE}/yenidogan-bebek-aile.jpg`}
              alt="Yeni doğan bebek ve annesi"
              className="w-full h-full object-cover"
              style={{ transform: `scale(${r2(lerp(1.0, 1.08, titleT))})` }}
            />
          </div>
          <div className="flex-1 px-5 bg-teal-50 flex items-center justify-between text-teal-950 font-black text-[19px]">
            <span>Yeni Doğan Çocuk İçin Şükür</span>
            <Sparkles className="w-5 h-5 text-teal-700" />
          </div>
        </div>

        {/* Sağ 3 Bilgi Kartı */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div
            className="rounded-2xl bg-white border-2 border-teal-700 p-5 shadow"
            style={{ opacity: clamp01(titleT), transform: `translateY(${r2(lerp(12, 0, titleT))}px)` }}
          >
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-800">Kavram</div>
            <div className="text-[28px] font-black text-slate-900">Akika Kurbanı</div>
            <div className="text-[17px] font-semibold text-slate-600 mt-1">
              Yeni doğan çocuk için Allah’a şükür amacıyla kesilir.
            </div>
          </div>

          <div
            className="rounded-2xl bg-amber-50 border-2 border-amber-600 px-5 py-4 shadow flex items-center justify-between"
            style={{ opacity: clamp01(hukumT), transform: `translateY(${r2(lerp(12, 0, hukumT))}px)` }}
          >
            <span className="text-[20px] font-black text-amber-950">Hükmü: Sünnet</span>
            <span className="px-3.5 py-1 rounded-full bg-amber-200 text-amber-950 font-extrabold text-[15px]">Sünnet</span>
          </div>

          <div
            className="rounded-2xl bg-emerald-50 border-2 border-emerald-700 px-5 py-4 shadow flex items-center gap-3"
            style={{ opacity: clamp01(eatT), transform: `translateY(${r2(lerp(12, 0, eatT))}px)` }}
          >
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
            <span className="text-[20px] font-black text-emerald-950">Etini herkes yiyebilir.</span>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 — ADAK KURBANI (process-flow) */
export function HkScene13AdakKurbani(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'şartının gerçekleşmesi', fallbackProgress: 0.14 },
    { phrase: 'adak kurbanı denir', fallbackProgress: 0.34 },
    { phrase: 'vacip hâle gelir', fallbackProgress: 0.52 },
    { phrase: 'etinden yiyemez', fallbackProgress: 0.72 },
    { phrase: 'ihtiyaç sahiplerine dağıtılır', fallbackProgress: 0.88 },
  ]);

  const condT = easeOutCubic(cueProgress(props, 'şartının gerçekleşmesi', 0.06, 0.3, 0.75));
  const adakT = easeOutCubic(cueProgress(props, 'adak kurbanı denir', 0.3, 0.48, 0.75));
  const vacipT = easeOutCubic(cueProgress(props, 'vacip hâle gelir', 0.48, 0.66, 0.75));
  const banT = easeOutCubic(cueProgress(props, 'etinden yiyemez', 0.68, 0.84, 0.75));
  const distT = easeInOutCubic(cueProgress(props, 'ihtiyaç sahiplerine dağıtılır', 0.84, 0.96, 0.75));

  useSceneSfx(stage >= 3, props.isPlaying, 'impact', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Adak Kurbanı Nedir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-rose-200 flex items-center justify-center">
          <span className="text-[32px] font-black text-rose-900">Adak Kurbanı • Vacip</span>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Adak Kurbanı Nedir"
      eyebrow="Kurban Çeşitleri"
      title="Adak Kurbanı Nedir?"
      rightTag="Hükmü: Vacip"
      caption={distT > 0.2 ? 'Etin tamamı ihtiyaç sahiplerine dağıtılır; adak sahibi ve ailesi yiyemez' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px]">
        <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-6 h-[380px] min-h-0 overflow-hidden">
          {/* 1. Şart & Kavram (t=0 görünür) */}
          <div className="rounded-2xl bg-white border-2 border-teal-700 shadow-lg p-5 flex flex-col justify-between min-h-0 overflow-hidden">
            <div>
              <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-900 font-extrabold text-[14px]">
                1. Şart ve Söz
              </span>
              <h3 className="text-[24px] font-black text-slate-900 mt-3">Şart Gerçekleşirse</h3>
              <p className="text-[17px] font-semibold text-slate-600 mt-1">
                Kişi bir dileğinin gerçekleşmesi hâlinde kurban kesmeye söz verir.
              </p>
            </div>

            <div className="rounded-xl bg-teal-50 border border-teal-200 p-3 flex items-center justify-between">
              <svg viewBox="0 0 120 44" className="w-[100px] h-[36px] shrink-0">
                <circle cx="22" cy="22" r="14" fill="#0F766E" />
                <path d="M 16 22 L 20 26 L 28 17" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                <line x1="40" y1="22" x2="80" y2="22" stroke="#0F766E" strokeWidth="3" strokeDasharray="5 4" />
                <circle cx="98" cy="22" r="14" fill={condT > 0.4 ? '#D97706' : '#CBD5E1'} />
              </svg>
              <span className="text-[17px] font-black text-teal-950">
                {condT > 0.4 ? 'Şart Tamamlandı' : 'Söz Verildi'}
              </span>
            </div>

            <div
              className="rounded-xl bg-amber-100 border border-amber-400 px-4 py-3 text-center"
              style={{ opacity: clamp01(adakT) }}
            >
              <div className="text-[20px] font-black text-amber-950">Adak Kurbanı</div>
              <div className="text-[16px] font-extrabold text-amber-900" style={{ opacity: clamp01(vacipT) }}>
                Hükmü: Vacip
              </div>
            </div>
          </div>

          {/* 2. Tüketim Kuralı (Yasak) */}
          <div
            className="rounded-2xl bg-white border-2 border-rose-600 shadow-lg p-5 flex flex-col justify-between min-h-0 overflow-hidden"
            style={{ opacity: clamp01(banT), transform: `translateY(${r2(lerp(16, 0, banT))}px)` }}
          >
            <div>
              <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-900 font-extrabold text-[14px]">
                2. Kritik Kural
              </span>
              <h3 className="text-[24px] font-black text-rose-950 mt-3">Adak Sahibi Yiyemez</h3>
              <p className="text-[17px] font-semibold text-slate-700 mt-2">
                Adak sahibi ve bakmakla yükümlü olduğu aile fertleri bu kurbanın etinden yiyemez.
              </p>
            </div>

            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4 flex items-center justify-center gap-3">
              <svg viewBox="0 0 56 56" className="w-[46px] h-[46px] shrink-0">
                <circle cx="28" cy="28" r="22" fill="#FFF1F2" stroke="#E11D48" strokeWidth="4" />
                <line x1="14" y1="42" x2="42" y2="14" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <span className="text-[19px] font-black text-rose-950">Aile Tüketemez</span>
            </div>
          </div>

          {/* 3. İhtiyaç Sahiplerine Dağıtım */}
          <div
            className="rounded-2xl bg-white border-2 border-emerald-700 shadow-lg overflow-hidden flex flex-col min-h-0"
            style={{ opacity: clamp01(distT), transform: `translateY(${r2(lerp(16, 0, distT))}px)` }}
          >
            <div className="h-[245px] w-full shrink-0 overflow-hidden bg-emerald-50">
              <img
                src={`${ASSET_BASE}/kizilay-yardim.jpg`}
                alt="İhtiyaç sahiplerine dağıtım"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 p-4 bg-emerald-50 flex items-center justify-center gap-2 text-emerald-950 font-black text-[18px] text-center">
              <ArrowRight className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>Etin tamamı ihtiyaç sahiplerine dağıtılır.</span>
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — ŞÜKÜR KURBANI (before-after) */
export function HkScene14SukurKurbani(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'güzel bir haber alır', fallbackProgress: 0.16 },
    { phrase: 'şükür kurbanı denir', fallbackProgress: 0.42 },
    { phrase: 'hükmü müstehaptır', fallbackProgress: 0.64 },
    { phrase: 'herkes faydalanabilir', fallbackProgress: 0.82 },
  ]);

  const sukurT = easeOutCubic(cueProgress(props, 'şükür kurbanı denir', 0.36, 0.58, 0.75));
  const mustehapT = easeOutCubic(cueProgress(props, 'hükmü müstehaptır', 0.58, 0.78, 0.75));
  const eatT = easeOutCubic(cueProgress(props, 'herkes faydalanabilir', 0.78, 0.94, 0.75));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Şükür Kurbanı Nedir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-emerald-200 bg-white">
          <img src={`${ASSET_BASE}/turk-baklava.jpg`} alt="Sevinç ve şükür ikramı" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Şükür Kurbanı Nedir"
      eyebrow="Kurban Çeşitleri"
      title="Şükür Kurbanı Nedir?"
      rightTag="Hükmü: Müstehap"
      caption={eatT > 0.2 ? 'Etinden kurbanı kesen kişi ve ailesi dâhil herkes faydalanabilir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol Fotoğraf (t=0 net) */}
        <div className="col-span-6 rounded-2xl bg-white border-2 border-amber-600 shadow-lg overflow-hidden flex flex-col min-h-0">
          <div className="h-[310px] w-full shrink-0 overflow-hidden bg-amber-50">
            <img
              src={`${ASSET_BASE}/bayram-ziyaret-sofra.jpg`}
              alt="Sevindirici haber sonrası aile buluşması"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1 px-5 bg-amber-50 flex items-center justify-between text-amber-950 font-black text-[19px]">
            <span>Güzel Bir Haber ve Nimet</span>
            <HeartHandshake className="w-5 h-5 text-amber-700" />
          </div>
        </div>

        {/* Sağ 3 Bilgi Kartı */}
        <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0">
          <div
            className="rounded-2xl bg-white border-2 border-teal-700 p-5 shadow"
            style={{ opacity: clamp01(sukurT), transform: `translateY(${r2(lerp(12, 0, sukurT))}px)` }}
          >
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-800">Kavram</div>
            <div className="text-[28px] font-black text-slate-900">Şükür Kurbanı</div>
            <div className="text-[17px] font-semibold text-slate-600 mt-1">
              Kavuşulan bir nimet veya güzel haber için Allah’a şükretmek amacıyla kesilir.
            </div>
          </div>

          <div
            className="rounded-2xl bg-sky-50 border-2 border-sky-700 px-5 py-4 shadow flex items-center justify-between"
            style={{ opacity: clamp01(mustehapT), transform: `translateY(${r2(lerp(12, 0, mustehapT))}px)` }}
          >
            <span className="text-[20px] font-black text-sky-950">Hükmü: Müstehap</span>
            <span className="px-3.5 py-1 rounded-full bg-sky-200 text-sky-950 font-extrabold text-[15px]">Müstehap</span>
          </div>

          <div
            className="rounded-2xl bg-emerald-50 border-2 border-emerald-700 px-5 py-4 shadow flex items-center gap-3"
            style={{ opacity: clamp01(eatT), transform: `translateY(${r2(lerp(12, 0, eatT))}px)` }}
          >
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
            <span className="text-[20px] font-black text-emerald-950">Etini herkes yiyebilir.</span>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15 — ÜÇ KURBANI BİRBİRİNDEN AYIRALIM (data-visualization) */
export function HkScene15KurbanKarsilastirma(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'akika kurbanı', fallbackProgress: 0.14 },
    { phrase: 'sünnettir', fallbackProgress: 0.24 },
    { phrase: 'Etini herkes yiyebilir', fallbackProgress: 0.34 },
    { phrase: 'adak kurbanı', fallbackProgress: 0.44 },
    { phrase: 'vaciptir', fallbackProgress: 0.54 },
    { phrase: 'etinden yiyemez', fallbackProgress: 0.64 },
    { phrase: 'şükür kurbanı', fallbackProgress: 0.76 },
    { phrase: 'müstehaptır', fallbackProgress: 0.84 },
    { phrase: 'herkes faydalanabilir', fallbackProgress: 0.92 },
  ]);

  const akikaHukum = hasReachedCue(props, 'sünnettir', 0.24);
  const akikaEat = hasReachedCue(props, 'Etini herkes yiyebilir', 0.34);

  const adakOpen = hasReachedCue(props, 'adak kurbanı', 0.44);
  const adakHukum = hasReachedCue(props, 'vaciptir', 0.54);
  const adakEat = hasReachedCue(props, 'etinden yiyemez', 0.64);

  const sukurOpen = hasReachedCue(props, 'şükür kurbanı', 0.76);
  const sukurHukum = hasReachedCue(props, 'müstehaptır', 0.84);
  const sukurEat = hasReachedCue(props, 'herkes faydalanabilir', 0.92);

  useSceneSfx(stage === 3 || stage === 6, props.isPlaying, 'tick', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Akika, Adak ve Şükür Karşılaştırması" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-200 flex items-center justify-center">
          <span className="text-[30px] font-black text-slate-900">Akika • Adak • Şükür</span>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Akika, Adak ve Şükür"
      eyebrow="Karşılaştırma Tablosu"
      title="Akika, Adak ve Şükür"
      rightTag="DKAB.7.2.3.b"
      caption={sukurEat ? 'Akika (Sünnet), Adak (Vacip) ve Şükür (Müstehap) arasındaki temel farklar' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-3 gap-6">
        {/* Sütun 1: Akika (t=0 görünür) */}
        <div className="rounded-2xl bg-white border-2 border-teal-700 shadow-lg overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 bg-teal-700 text-white font-black text-[22px] text-center">Akika Kurbanı</div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <div className="text-[13px] font-extrabold uppercase text-slate-500">Amaç</div>
              <div className="text-[18px] font-bold text-slate-900 mt-0.5">Yeni doğan çocuk için şükür</div>
            </div>
            <div
              className="rounded-xl bg-teal-50 border border-teal-200 p-3.5"
              style={{ opacity: akikaHukum ? 1 : 0.15 }}
            >
              <div className="text-[13px] font-extrabold uppercase text-teal-800">Hüküm</div>
              <div className="text-[20px] font-black text-teal-950 mt-0.5">Sünnet</div>
            </div>
            <div
              className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5"
              style={{ opacity: akikaEat ? 1 : 0.15 }}
            >
              <div className="text-[13px] font-extrabold uppercase text-emerald-800">Etini Kimler Yiyebilir?</div>
              <div className="text-[18px] font-black text-emerald-950 mt-0.5">Herkes yiyebilir</div>
            </div>
          </div>
        </div>

        {/* Sütun 2: Adak */}
        <div
          className="rounded-2xl bg-white border-2 border-rose-600 shadow-lg overflow-hidden flex flex-col"
          style={{ opacity: adakOpen ? 1 : 0.15 }}
        >
          <div className="px-5 py-3.5 bg-rose-700 text-white font-black text-[22px] text-center">Adak Kurbanı</div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <div className="text-[13px] font-extrabold uppercase text-slate-500">Amaç</div>
              <div className="text-[18px] font-bold text-slate-900 mt-0.5">Şartın gerçekleşmesi</div>
            </div>
            <div
              className="rounded-xl bg-amber-50 border border-amber-200 p-3.5"
              style={{ opacity: adakHukum ? 1 : 0.15 }}
            >
              <div className="text-[13px] font-extrabold uppercase text-amber-800">Hüküm</div>
              <div className="text-[20px] font-black text-amber-950 mt-0.5">Vacip</div>
            </div>
            <div
              className="rounded-xl bg-rose-50 border border-rose-300 p-3.5"
              style={{ opacity: adakEat ? 1 : 0.15 }}
            >
              <div className="text-[13px] font-extrabold uppercase text-rose-800">Etini Kimler Yiyebilir?</div>
              <div className="text-[17px] font-black text-rose-950 mt-0.5">
                Adak sahibi ve bakmakla yükümlü olduğu ailesi yiyemez
              </div>
            </div>
          </div>
        </div>

        {/* Sütun 3: Şükür */}
        <div
          className="rounded-2xl bg-white border-2 border-sky-700 shadow-lg overflow-hidden flex flex-col"
          style={{ opacity: sukurOpen ? 1 : 0.15 }}
        >
          <div className="px-5 py-3.5 bg-sky-700 text-white font-black text-[22px] text-center">Şükür Kurbanı</div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <div className="text-[13px] font-extrabold uppercase text-slate-500">Amaç</div>
              <div className="text-[18px] font-bold text-slate-900 mt-0.5">Kavuşulan nimete şükür</div>
            </div>
            <div
              className="rounded-xl bg-sky-50 border border-sky-200 p-3.5"
              style={{ opacity: sukurHukum ? 1 : 0.15 }}
            >
              <div className="text-[13px] font-extrabold uppercase text-sky-800">Hüküm</div>
              <div className="text-[20px] font-black text-sky-950 mt-0.5">Müstehap</div>
            </div>
            <div
              className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5"
              style={{ opacity: sukurEat ? 1 : 0.15 }}
            >
              <div className="text-[13px] font-extrabold uppercase text-emerald-800">Etini Kimler Yiyebilir?</div>
              <div className="text-[18px] font-black text-emerald-950 mt-0.5">Herkes faydalanabilir</div>
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
