'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Heart,
  HeartHandshake,
  Package,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
  Wrench,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, r2, useSceneSfx } from './shared';

/** SAHNE 06 — GÜNLÜK HAYATTA MAUN ÖRNEKLERİ (process-flow) */
export function MaunScene06GunlukOrnekler(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'eksik malzemesini paylaşmak', fallbackProgress: 0.1 },
    { phrase: 'matkabı ihtiyacı olan komşuya', fallbackProgress: 0.42 },
    { phrase: 'merdiven gibi ev araç gereçlerini', fallbackProgress: 0.72 },
  ]);

  const step1T = easeInOutCubic(cueProgress(props, 'eksik malzemesini paylaşmak', 0.05, 0.36, 1.4));
  const step2T = easeInOutCubic(cueProgress(props, 'matkabı ihtiyacı olan komşuya', 0.38, 0.68, 1.4));
  const step3T = easeInOutCubic(cueProgress(props, 'merdiven gibi ev araç gereçlerini', 0.7, 0.96, 1.4));

  useSceneSfx(stage >= 1, props.isPlaying, 'pop', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Günlük Hayatta Maun Örnekleri" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden bg-white border border-stone-300">
          <img src={`${ASSET_BASE}/household-items.jpg`} alt="Günlük ev eşyaları" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Günlük Hayatta Maun Örnekleri"
      eyebrow="06 • Günlük Yaşam"
      title="Günlük Hayatta Maun Örnekleri"
      rightTag="3 Somut Paylaşım"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        {/* Progress flow bar */}
        <div className="h-3 rounded-full bg-stone-200 overflow-hidden shrink-0 border border-stone-300">
          <div
            className="h-full bg-teal-700 transition-all duration-300"
            style={{ width: `${Math.round((stage === 0 ? 0.33 : stage === 1 ? 0.66 : 1) * 100)}%` }}
          />
        </div>

        {/* 3 Sequential Stations */}
        <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
          {/* Station 1: Mutfak Malzemesi (visible at t=0) */}
          <div className="min-h-0 rounded-2xl bg-white border-2 border-teal-700/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between shrink-0">
              <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-bold">
                1. Örnek
              </span>
              <Utensils className="w-6 h-6 text-teal-700" />
            </div>
            <div className="h-[170px] shrink-0 rounded-xl overflow-hidden border border-stone-200 my-2">
              <img src={`${ASSET_BASE}/household-items.jpg`} alt="Mutfak malzemesi" className="w-full h-full object-cover" />
            </div>
            <div className="relative h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center px-3 overflow-hidden shrink-0">
              <div
                className="flex items-center gap-2 px-3 py-1 rounded-lg bg-teal-700 text-white text-[14px] font-bold"
                style={{ transform: `translateX(${r2(lerp(0, 110, step1T))}px)` }}
              >
                <Utensils className="w-4 h-4" />
                <span>Malzeme</span>
              </div>
            </div>
            <div className="text-[20px] font-black text-slate-900 mt-1">Mutfak Malzemesi Paylaşımı</div>
          </div>

          {/* Station 2: Matkap Ödünç Verme */}
          <CueReveal visible={stage >= 1} className="min-h-0 flex">
            <div className="w-full min-h-0 rounded-2xl bg-white border-2 border-amber-600/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between shrink-0">
                <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-950 text-[14px] font-bold">
                  2. Örnek
                </span>
                <Wrench className="w-6 h-6 text-amber-700" />
              </div>
              <div className="h-[170px] shrink-0 rounded-xl bg-amber-50/70 border border-amber-200 my-2 relative flex items-center justify-center overflow-hidden">
                <div
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border-2 border-amber-600 shadow-md"
                  style={{ transform: `translateX(${r2(lerp(-65, 65, step2T))}px)` }}
                >
                  <Wrench className="w-6 h-6 text-amber-700" />
                  <span className="text-[16px] font-extrabold text-slate-900">Matkap</span>
                </div>
              </div>
              <div className="text-[15px] font-semibold text-slate-600">Komşudan komşuya el değiştirir</div>
              <div className="text-[20px] font-black text-slate-900 mt-1">Matkap Ödünç Verme</div>
            </div>
          </CueReveal>

          {/* Station 3: Merdiven Paylaşımı */}
          <CueReveal visible={stage >= 2} className="min-h-0 flex">
            <div className="w-full min-h-0 rounded-2xl bg-white border-2 border-teal-700/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between shrink-0">
                <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-bold">
                  3. Örnek
                </span>
                <HeartHandshake className="w-6 h-6 text-teal-700" />
              </div>
              <div className="h-[170px] shrink-0 rounded-xl overflow-hidden border border-stone-200 my-2 relative">
                <img
                  src={`${ASSET_BASE}/neighbor-helping.jpg`}
                  alt="Komşular arası yardımlaşma"
                  className="w-full h-full object-cover"
                  style={{ transform: `scale(${r2(lerp(1.06, 1.0, step3T))})` }}
                />
              </div>
              <div className="text-[15px] font-semibold text-slate-600">Ev araç gereçlerini paylaşmak</div>
              <div className="text-[20px] font-black text-slate-900 mt-1">Merdiven Paylaşımı</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07 — SURENİN TEMEL KONUSU (timeline-map) */
export function MaunScene07TemelKonu(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const lineT = easeInOutCubic(cueProgress(props, 'ahiret gününü yalanlayan', 0.08, 0.42, 1.2));
  const showSecond = hasReachedCue(props, 'ibadetlerinde gösteriş yapan', 0.45);
  const showBridge = hasReachedCue(props, 'diğer insanlara karşı davranışlarına', 0.72);

  useSceneSfx(showSecond, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Surenin Temel Konusu" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center">
          <div className="text-[28px] font-black text-slate-900">Surenin İki Temel Ekseni</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Surenin Temel Konusu"
      eyebrow="07 • Ana Çerçeve"
      title="Surenin Temel Konusu"
      rightTag="İnanç ve Davranış Bütünlüğü"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 flex-1 min-h-0">
          {/* Panel 1: Ahiret Bilinci Timeline (visible at t=0) */}
          <div className="min-h-0 rounded-2xl bg-white border-2 border-teal-700/80 shadow-lg p-6 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center">
                <Clock className="w-6 h-6 text-teal-700" />
              </div>
              <div>
                <div className="text-[13px] font-extrabold uppercase tracking-wider text-teal-800">1. Eksen</div>
                <div className="text-[24px] font-black text-slate-900">Ahiret Gününü Yalanlamak</div>
              </div>
            </div>

            <div className="my-4 p-5 rounded-xl bg-stone-50 border border-stone-200">
              <div className="flex justify-between text-[15px] font-bold text-slate-700 mb-3">
                <span>Dünya Hayatı</span>
                <span>Hesap Bilinci</span>
              </div>
              <div className="h-3 rounded-full bg-stone-200 relative overflow-hidden">
                <div className="h-full bg-teal-700" style={{ width: `${Math.round(lineT * 100)}%` }} />
              </div>
            </div>

            <div className="text-[17px] font-semibold text-slate-700">
              Sorumluluk bilincinden uzaklaşan tutumlar eleştirilir.
            </div>
          </div>

          {/* Panel 2: Gösteriş vs Samimiyet */}
          <CueReveal visible={showSecond} className="min-h-0 flex">
            <div className="w-full min-h-0 rounded-2xl bg-white border-2 border-amber-600/80 shadow-lg p-6 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-amber-700" />
                </div>
                <div>
                  <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">2. Eksen</div>
                  <div className="text-[24px] font-black text-slate-900">İbadette Gösteriş</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 my-4">
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-center">
                  <div className="text-[18px] font-black text-rose-900">Gösteriş</div>
                  <div className="text-[14px] font-semibold text-rose-700 mt-1">İnsan övgüsü odaklı</div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                  <div className="text-[18px] font-black text-emerald-900">Samimiyet</div>
                  <div className="text-[14px] font-semibold text-emerald-700 mt-1">Allah rızası odaklı</div>
                </div>
              </div>

              <div className="text-[17px] font-semibold text-slate-700">
                İbadetlerde içtenlik ve ciddiyet esastır.
              </div>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={showBridge}>
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-600 px-6 py-3.5 flex items-center justify-center gap-3 shadow-sm">
            <Users className="w-6 h-6 text-teal-800" />
            <span className="text-[20px] font-black text-teal-950">
              İbadet ve insanlara karşı davranışlar bir bütündür.
            </span>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 08 — AHİRET GÜNÜNÜ YALANLAMAK (macro-focus) */
export function MaunScene08AhiretGunu(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const travelT = easeInOutCubic(cueProgress(props, 'hesap ve ceza gününü yalanlamaktır.', 0.08, 0.45, 1.2));
  const zoomT = easeOutCubic(cueProgress(props, 'Ahiret bilinci', 0.46, 0.72, 1.0));
  const showResp = hasReachedCue(props, 'davranışlarından sorumlu olduğunu', 0.7);

  useSceneSfx(showResp, props.isPlaying, 'whoosh', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ahiret Gününü Yalanlamak" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center">
          <div className="text-[28px] font-black text-slate-900">Ahiret ve Sorumluluk Bilinci</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ahiret Gününü Yalanlamak"
      eyebrow="08 • İnanç ve Sorumluluk"
      title="Ahiret Gününü Yalanlamak"
      rightTag="Hesap Bilinci"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] rounded-2xl bg-white border border-stone-300 shadow-lg p-8 flex flex-col justify-between overflow-hidden">
        {/* Symbolic Timeline */}
        <div
          className="flex-1 flex flex-col justify-center gap-8"
          style={{
            transform: `scale(${r2(lerp(1.0, 1.06, zoomT))})`,
            transformOrigin: '68% 50%',
          }}
        >
          <div className="flex items-center justify-between gap-6">
            <div className="w-[280px] p-5 rounded-2xl bg-stone-50 border-2 border-stone-300 text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-slate-600">1. Bölüm</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">Dünya Hayatı</div>
            </div>

            {/* Moving timeline track */}
            <div className="flex-1 relative h-4 rounded-full bg-stone-200 overflow-hidden">
              <div className="h-full bg-teal-700" style={{ width: `${Math.round(travelT * 100)}%` }} />
            </div>

            <div className="w-[280px] p-5 rounded-2xl bg-amber-50 border-2 border-amber-500 text-center relative">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-800">2. Bölüm</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">Hesap Günü</div>
            </div>
          </div>

          {/* Disconnection warning vs Responsibility */}
          <div className="grid grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-rose-50 border-2 border-rose-300 flex items-center gap-4">
              <AlertTriangle className="w-8 h-8 text-rose-700 shrink-0" />
              <div>
                <div className="text-[20px] font-black text-rose-950">Bilincin Kopması</div>
                <div className="text-[16px] font-medium text-rose-800">Hesap gününü inkâr etmek</div>
              </div>
            </div>

            <CueReveal visible={showResp}>
              <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-500 flex items-center gap-4">
                <ShieldCheck className="w-8 h-8 text-emerald-700 shrink-0" />
                <div>
                  <div className="text-[20px] font-black text-emerald-950">Sorumluluk Bilinci</div>
                  <div className="text-[16px] font-medium text-emerald-800">Davranışlarının hesabını bilmek</div>
                </div>
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — YETİMİ İTİP KAKMAK (before-after) */
export function MaunScene09YetimiGozetmek(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const arrowT = easeInOutCubic(cueProgress(props, 'yetimlerin korunması, ihtiyaçlarının gözetilmesi', 0.36, 0.72, 1.2));
  const showCare = hasReachedCue(props, 'yetimlerin korunması, ihtiyaçlarının gözetilmesi', 0.42);
  const showBadge = hasReachedCue(props, 'şefkatle yaklaşılması', 0.74);

  useSceneSfx(showCare, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Yetimi Gözetmek" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden bg-white border border-stone-300">
          <img src={`${ASSET_BASE}/orphan-support.jpg`} alt="Çocuklara destek ve eğitim" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Yetimi İtip Kakmak"
      eyebrow="09 • Ahlaki Sorumluluk"
      title="Yetimi İtip Kakmak Eleştirilir"
      rightTag="Koruma ve Şefkat"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Left: Eleştirilen tutum (t=0) */}
        <div className="col-span-4 min-h-0 rounded-2xl bg-white border-2 border-rose-300 shadow-lg p-6 flex flex-col justify-between overflow-hidden">
          <div className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-900 text-[14px] font-bold self-start">
            Eleştirilen Tutum
          </div>
          <div className="my-auto text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-rose-100 border border-rose-300 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-8 h-8 text-rose-700" />
            </div>
            <div className="text-[24px] font-black text-slate-900">İtip Kakmak ve Dışlamak</div>
            <div className="text-[16px] font-medium text-slate-600">
              Yetimin hakkını ve duygularını gözetmemek
            </div>
          </div>
          <div className="text-[15px] font-bold text-rose-800 text-center">Surede kınanan davranış</div>
        </div>

        {/* Center Arrow */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-2">
          <div className="w-full h-1.5 rounded-full bg-stone-300 overflow-hidden">
            <div className="h-full bg-teal-700" style={{ width: `${Math.round(arrowT * 100)}%` }} />
          </div>
          <div className="w-12 h-12 rounded-full bg-teal-700 text-white flex items-center justify-center shadow-md">
            <ArrowRight className="w-6 h-6" />
          </div>
          <span className="text-[14px] font-extrabold text-teal-900 text-center">Şefkat ve Destek</span>
        </div>

        {/* Right: Respectful real photo */}
        <div
          className="col-span-6 min-h-0 rounded-2xl bg-white border-2 border-teal-700/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden transition-all duration-500"
          style={{ opacity: showCare ? 1 : 0.35 }}
        >
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-bold">
              Olması Gereken
            </span>
            <Heart className="w-6 h-6 text-teal-700" />
          </div>
          <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-stone-200">
            <img
              src={`${ASSET_BASE}/orphan-support.jpg`}
              alt="Çocuklara şefkat ve destek"
              className="w-full h-full object-cover"
            />
          </div>
          <CueReveal visible={showBadge}>
            <div className="mt-3 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-[18px] font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>Koruma, İhtiyaçları Gözetme ve Şefkat</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — YOKSULU DOYURMAYI TEŞVİK ETMEMEK (interface-simulation) */
export function MaunScene10YoksuluDoyurmak(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const packT = easeInOutCubic(cueProgress(props, 'doyurmaya teşvik etmemektir.', 0.25, 0.58, 1.4));
  const showEncourage = hasReachedCue(props, 'Başkalarını da yardımlaşmaya özendirmek', 0.62);

  useSceneSfx(showEncourage, props.isPlaying, 'tick', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Yoksulu Doyurmak ve Teşvik" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden bg-white border border-stone-300">
          <img src={`${ASSET_BASE}/food-sharing.jpg`} alt="Gıda paylaşımı" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Yoksulu Doyurmayı Teşvik Etmemek"
      eyebrow="10 • Sosyal Dayanışma"
      title="Paylaşmak ve Yardıma Teşvik Etmek"
      rightTag="Toplumsal Sorumluluk"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Food sharing photo + moving parcel simulation */}
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border-2 border-teal-700/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden">
          <div className="text-[20px] font-black text-slate-900 shrink-0">1. Adım: Yoksulu Doyurmak</div>
          <div className="flex-1 min-h-0 my-3 rounded-xl overflow-hidden border border-stone-200">
            <img src={`${ASSET_BASE}/food-sharing.jpg`} alt="Gıda yardımı hazırlığı" className="w-full h-full object-cover" />
          </div>
          <div className="relative h-14 rounded-xl bg-teal-50 border border-teal-200 px-4 flex items-center justify-between shrink-0">
            <span className="text-[15px] font-bold text-teal-900">Gıda Paketi</span>
            <div
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal-700 text-white text-[14px] font-bold shadow"
              style={{ transform: `translateX(${r2(lerp(-35, 35, packT))}px)` }}
            >
              <Package className="w-4 h-4" />
              <span>Paylaşım</span>
            </div>
            <span className="text-[15px] font-bold text-teal-900">İhtiyaç Sahibi</span>
          </div>
        </div>

        {/* Right: Encouraging others */}
        <CueReveal visible={showEncourage} className="col-span-6 min-h-0 flex">
          <div className="w-full min-h-0 rounded-2xl bg-white border-2 border-amber-600/80 shadow-lg p-5 flex flex-col justify-between overflow-hidden">
            <div className="text-[20px] font-black text-slate-900 shrink-0">2. Adım: Başkalarını Özendirmek</div>
            <div className="flex-1 min-h-0 my-3 rounded-xl overflow-hidden border border-stone-200">
              <img src={`${ASSET_BASE}/helping-needy.jpg`} alt="İhtiyaç sahibine yardım" className="w-full h-full object-cover" />
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-[17px] font-bold flex items-center gap-2 shrink-0">
              <Users className="w-5 h-5 text-amber-700 shrink-0" />
              <span>Çevreyi de iyiliğe teşvik etmek gerekir</span>
            </div>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}
