'use client';

import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  DoorOpen,
  Hammer,
  Heart,
  HeartHandshake,
  MapPin,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, r2, ThinkTimerPill, useSceneSfx } from './shared';

/** SAHNE 01 — KÜÇÜK BİR YARDIMIN ÖNEMİ (interface-simulation + Cold Open) */
export function MaunScene01Acilis(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Komşunun küçük bir ihtiyacı var.', fallbackProgress: 0.14 },
    { phrase: 'matkabını ödünç vermeni istiyor.', fallbackProgress: 0.34 },
    { phrase: 'küçük iyiliklerin toplum hayatında', fallbackProgress: 0.56 },
    { phrase: 'günlük hayattaki küçük iyilikleri', fallbackProgress: 0.78 },
  ]);

  const zoomT = easeInOutCubic(cueProgress(props, 'Komşunun küçük bir ihtiyacı var.', 0.08, 0.35, 1.2));
  const drillMoveT = easeInOutCubic(cueProgress(props, 'matkabını ödünç vermeni istiyor.', 0.3, 0.58, 1.4));
  const showThink = hasReachedCue(props, 'küçük iyiliklerin toplum hayatında', 0.54) && stage < 3;
  const thinkRem = cueRemainingSec(props, 'günlük hayattaki küçük iyilikleri', 0.78);
  const thinkProg = clamp01(1 - thinkRem / 2.2);
  const showBanner = hasReachedCue(props, 'günlük hayattaki küçük iyilikleri', 0.76);

  useSceneSfx(stage >= 1, props.isPlaying, 'pop', 0.18);
  useSceneSfx(showBanner, props.isPlaying, 'whoosh', 0.2);

  const camScale = lerp(1.0, 1.07, zoomT) - (showBanner ? 0.04 : 0);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Küçük Bir Yardımın Önemi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-amber-200 flex items-center justify-center p-6">
          <div className="text-center">
            <Wrench className="w-16 h-16 text-teal-700 mx-auto mb-3" />
            <div className="text-[28px] font-black text-slate-900">Küçük Bir Yardım Neden Önemlidir?</div>
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Küçük Bir Yardımın Önemi"
      eyebrow="8. Sınıf • Din Kültürü ve Ahlak Bilgisi"
      title="Küçük bir yardım neden önemlidir?"
      rightTag="Maun Suresi • Giriş"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] rounded-2xl overflow-hidden border border-stone-300 bg-white shadow-lg">
        {/* Apartment corridor interactive scene */}
        <div
          className="relative w-full h-full flex flex-col justify-between p-5 gap-3"
          style={{
            background: 'linear-gradient(180deg, #F8FAFC 0%, #F1EFEA 62%, #E5DFD3 100%)',
          }}
        >
          {/* Corridor floor perspective */}
          <div
            className="flex items-center justify-between gap-6 flex-1 min-h-0"
            style={{
              transform: `scale(${r2(camScale)})`,
              transformOrigin: '50% 48%',
            }}
          >
            {/* Left Apartment Door (Neighbor asking) */}
            <div className="w-[270px] h-[270px] rounded-2xl bg-white border-2 border-teal-700/80 shadow-md p-4 flex flex-col justify-between shrink-0">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[15px] font-bold">
                  Daire 4 • Komşu
                </span>
                <DoorOpen className="w-6 h-6 text-teal-700" />
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-16 h-16 rounded-full bg-teal-100 border-2 border-teal-600 flex items-center justify-center">
                  <HeartHandshake className="w-8 h-8 text-teal-800" />
                </div>
                <div className="text-[20px] font-extrabold text-slate-900">Küçük Bir İhtiyaç</div>
                <div className="text-[16px] font-medium text-slate-600">
                  {stage >= 1 ? 'Matkabı ödünç istiyor' : 'Kapıda karşılaşma'}
                </div>
              </div>
              <div className="h-2 rounded-full bg-teal-100 overflow-hidden">
                <div
                  className="h-full bg-teal-600 transition-all duration-500"
                  style={{ width: `${Math.round((stage >= 3 ? 1 : 0.35 + drillMoveT * 0.65) * 100)}%` }}
                />
              </div>
            </div>

            {/* Center Corridor Path + Physically Moving Drill & Ladder */}
            <div className="flex-1 h-[270px] relative flex flex-col items-center justify-center">
              <div className="w-full h-1.5 rounded-full bg-stone-300 relative">
                <div
                  className="h-full rounded-full bg-teal-600"
                  style={{ width: `${Math.round(drillMoveT * 100)}%` }}
                />
              </div>

              {/* Moving Drill */}
              <div
                className="absolute top-[92px] flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-50 border-2 border-amber-500 shadow-lg"
                style={{
                  left: `${r2(lerp(72, 18, drillMoveT))}%`,
                  transform: 'translateX(-50%)',
                }}
              >
                <Wrench className="w-7 h-7 text-amber-800" />
                <span className="text-[18px] font-black text-amber-950 whitespace-nowrap">Matkap</span>
              </div>

              {/* Static Ladder prop in corridor */}
              <div className="mt-16 flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/90 border border-stone-300 text-slate-700 text-[15px] font-bold shadow-sm">
                <Hammer className="w-4 h-4 text-amber-700" />
                <span>Günlük Ev Araç Gereçleri</span>
              </div>
            </div>

            {/* Right Apartment Door (Neighbor sharing) */}
            <div className="w-[270px] h-[270px] rounded-2xl bg-white border-2 border-amber-600/80 shadow-md p-4 flex flex-col justify-between shrink-0">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-950 text-[15px] font-bold">
                  Daire 5 • Komşu
                </span>
                <DoorOpen className="w-6 h-6 text-amber-700" />
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-16 h-16 rounded-full bg-amber-100 border-2 border-amber-600 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-amber-800" />
                </div>
                <div className="text-[20px] font-extrabold text-slate-900">
                  {drillMoveT > 0.6 ? 'Paylaşım Gerçekleşti' : 'Yardım Kararı'}
                </div>
                <div className="text-[16px] font-medium text-slate-600">
                  {drillMoveT > 0.6 ? 'Komşuluk bağı güçlendi' : 'Ödünç verecek mi?'}
                </div>
              </div>
              <div className="text-center text-[15px] font-bold text-teal-800">
                {showBanner ? 'Küçük İyilik • Büyük Anlam' : 'Günlük Yaşam'}
              </div>
            </div>
          </div>

          {/* Bottom Area inside card: ThinkTimer or Maun Suresi Intro Band */}
          <div className="h-[80px] flex items-center justify-center shrink-0">
            {showThink ? (
              <ThinkTimerPill label="Düşün" secondsLeft={Math.ceil(thinkRem)} progress={thinkProg} />
            ) : (
              <div
                className="w-full rounded-2xl bg-white/95 border-l-4 border-teal-700 px-6 py-3.5 shadow-md flex items-center justify-between transition-all duration-500"
                style={{
                  opacity: showBanner ? 1 : 0.92,
                  transform: `translateY(${showBanner ? 0 : 6}px)`,
                }}
              >
                <div>
                  <div className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-teal-800">
                    Ünite: Zekât ve Sadaka
                  </div>
                  <div className="text-[26px] font-black text-slate-900 leading-tight">
                    Bir Sure Tanıyorum: Maun Suresi ve Anlamı
                  </div>
                </div>
                <div className="px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-[16px] font-extrabold shrink-0">
                  8. Sınıf • DKAB
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — MAUN SURESİ İLE TANIŞALIM (macro-focus) */
export function MaunScene02Tanisalim(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const zoomT = easeInOutCubic(cueProgress(props, "Maun Suresi'ni tanıyalım.", 0.06, 0.4, 1.0));
  const show1 = hasReachedCue(props, 'yardımlaşma', 0.42);
  const show2 = hasReachedCue(props, 'merhamet', 0.62);
  const show3 = hasReachedCue(props, 'samimi kulluk', 0.8);

  useSceneSfx(show1, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Maun Suresi ile Tanışalım" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden bg-white border border-stone-300">
          <img
            src={`${ASSET_BASE}/quran-open-mushaf.jpg`}
            alt="Açık Mushaf sayfası"
            className="w-full h-full object-contain"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Maun Suresi ile Tanışalım"
      eyebrow="02 • Surenin Tanıtımı"
      title="Maun Suresi"
      rightTag="Kur'an-ı Kerim"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Real Open Mushaf with macro zoom */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-stone-300 shadow-lg flex flex-col p-4">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="inline-flex items-center gap-2 text-[16px] font-bold text-teal-900">
              <BookOpen className="w-5 h-5 text-teal-700" />
              Kur&apos;an-ı Kerim — Açık Mushaf
            </span>
            <span className="px-3 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-950 text-[14px] font-bold">
              Maun Suresi
            </span>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center">
            <img
              src={`${ASSET_BASE}/quran-open-mushaf.jpg`}
              alt="Kur'an-ı Kerim açık sayfa fotoğrafı"
              className="w-full h-full object-contain transition-transform duration-300"
              style={{
                transform: `scale(${r2(lerp(1.0, 1.12, zoomT))})`,
                transformOrigin: '50% 45%',
              }}
            />
          </div>
        </div>

        {/* Right: 3 sequential core themes */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={show1}>
            <div className="rounded-2xl bg-white border-2 border-teal-600/80 p-5 shadow-md flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-6 h-6 text-teal-700" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Yardımlaşma</div>
                <div className="text-[16px] font-medium text-slate-600">İhtiyaç sahiplerini gözetmek</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={show2}>
            <div className="rounded-2xl bg-white border-2 border-amber-600/80 p-5 shadow-md flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                <Heart className="w-6 h-6 text-amber-700" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Merhamet</div>
                <div className="text-[16px] font-medium text-slate-600">Yetimlere şefkatle yaklaşmak</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={show3}>
            <div className="rounded-2xl bg-white border-2 border-slate-700/80 p-5 shadow-md flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-300 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6 text-slate-800" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Samimi Kulluk</div>
                <div className="text-[16px] font-medium text-slate-600">Gösterişten uzak ibadet</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — SURENİN ÜÇ TEMEL ÖZELLİĞİ (data-visualization) */
export function MaunScene03UcOzellik(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const show1 = hasReachedCue(props, 'yüz yedinci suresidir.', 0.12);
  const numScale = easeOutBack(cueProgress(props, 'yüz yedinci suresidir.', 0.08, 0.32, 0.9));
  const show2 = hasReachedCue(props, 'yedi ayetten oluşur.', 0.42);
  const dotsT = cueProgress(props, 'yedi ayetten oluşur.', 0.4, 0.72, 1.4);
  const show3 = hasReachedCue(props, 'Mekke döneminde indirilmiştir.', 0.74);

  useSceneSfx(show2, props.isPlaying, 'tick', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Surenin Üç Temel Özelliği" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden bg-white border border-stone-300">
          <img
            src={`${ASSET_BASE}/surah-maun-arabic.jpg`}
            alt="Maun Suresi Arapça sayfası"
            className="w-full h-full object-contain"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Surenin Üç Temel Özelliği"
      eyebrow="03 • Surenin Kimliği"
      title="Surenin Üç Temel Özelliği"
      rightTag="107. Sure • 7 Ayet • Mekki"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Real Surah Al-Maun Arabic Mushaf page */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-stone-300 shadow-lg p-4 flex flex-col">
          <div className="text-[16px] font-bold text-slate-700 mb-2 shrink-0">
            Maun Suresi (Arapça Metin)
          </div>
          <div className="flex-1 min-h-0 overflow-hidden rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center p-2">
            <img
              src={`${ASSET_BASE}/surah-maun-arabic.jpg`}
              alt="Maun Suresi Arapça yazılı sayfa"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Right: 3 sequential data rows */}
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={show1}>
            <div className="rounded-2xl bg-white border-2 border-teal-700/80 p-5 shadow-md flex items-center gap-5">
              <div
                className="w-20 h-16 rounded-xl bg-teal-700 text-white font-black text-[34px] flex items-center justify-center shrink-0"
                style={{ transform: `scale(${r2(lerp(0.75, 1.0, numScale))})` }}
              >
                107
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">107. Sure</div>
                <div className="text-[16px] font-medium text-slate-600">Kur&apos;an-ı Kerim&apos;deki sırası</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={show2}>
            <div className="rounded-2xl bg-white border-2 border-amber-600/80 p-5 shadow-md flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="text-[22px] font-black text-slate-900">7 Ayetten Oluşur</div>
                <span className="px-3 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-950 text-[15px] font-bold">
                  1 – 7 Ayet
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                {[1, 2, 3, 4, 5, 6, 7].map((idx) => {
                  const lit = dotsT >= (idx - 1) / 7;
                  return (
                    <div
                      key={idx}
                      className="w-9 h-9 rounded-full border-2 flex items-center justify-center text-[16px] font-black transition-all duration-300"
                      style={{
                        backgroundColor: lit ? '#B45309' : '#FEF3C7',
                        borderColor: '#B45309',
                        color: lit ? '#FFFFFF' : '#78350F',
                        transform: lit ? 'scale(1)' : 'scale(0.88)',
                      }}
                    >
                      {idx}
                    </div>
                  );
                })}
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={show3}>
            <div className="rounded-2xl bg-white border-2 border-teal-700/80 p-5 shadow-md flex items-center gap-5">
              <div className="w-16 h-16 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
                <MapPin className="w-8 h-8 text-teal-700" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Mekke Dönemi (Mekkî)</div>
                <div className="text-[16px] font-medium text-slate-600">Mekke&apos;de indirilmiştir</div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 — MAUN İSMİ NEREDEN GELİYOR? (spatial-transformation) */
export function MaunScene04MaunIsmi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const zoomT = easeInOutCubic(cueProgress(props, 'Maun kelimesinden alır.', 0.08, 0.42, 1.0));
  const showMeaning = hasReachedCue(props, 'yardım anlamını taşır.', 0.45);
  const showBadge = hasReachedCue(props, 'adından itibaren dikkatimize sunulur.', 0.72);

  useSceneSfx(showMeaning, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Maun İsmi Nereden Geliyor" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-stone-300 flex items-center justify-center">
          <div className="text-center">
            <div className="text-[54px] font-bold text-teal-900">الْمَاعُونَ</div>
            <div className="text-[26px] font-black text-slate-900 mt-2">Maun • Yardım</div>
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Maun İsmi Nereden Geliyor"
      eyebrow="04 • Kelime Kökeni"
      title="Maun İsmi Nereden Geliyor?"
      rightTag="7. Ayet • Son Ayet"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Calligraphy detail */}
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-stone-300 shadow-lg p-4 flex flex-col">
          <div className="text-[16px] font-bold text-slate-700 mb-2 shrink-0">
            Hat Sanatı ve Mushaf Geleneği
          </div>
          <div className="flex-1 min-h-0 overflow-hidden rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center">
            <img
              src={`${ASSET_BASE}/quran-calligraphy.jpg`}
              alt="Kur'an-ı Kerim hat sanatı"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Right: Arabic word -> Maun -> Yardım spatial transformation */}
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-stone-300 shadow-lg p-6 flex flex-col items-center justify-center gap-4 overflow-hidden">
          <div
            className="px-8 py-4 rounded-2xl bg-amber-50 border-2 border-amber-500 text-center shadow-sm"
            style={{ transform: `scale(${r2(lerp(0.95, 1.08, zoomT))})` }}
          >
            <div className="text-[14px] font-extrabold uppercase tracking-[0.12em] text-amber-900">
              Son Ayette Geçen Kelime
            </div>
            <div dir="rtl" lang="ar" className="text-[64px] font-bold text-slate-900 leading-tight mt-1">
              الْمَاعُونَ
            </div>
          </div>

          <div className="text-[28px] font-black text-teal-800">Maun</div>

          <CueReveal visible={showMeaning}>
            <div className="flex flex-col items-center gap-2">
              <ArrowRight className="w-7 h-7 text-teal-700 rotate-90" />
              <div className="px-8 py-3 rounded-2xl bg-teal-700 text-white text-[28px] font-black shadow-md">
                Yardım
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showBadge}>
            <div className="px-5 py-2 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[18px] font-bold">
              Surenin adı temel mesajını taşır: Yardımlaşma
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 — MAUN KELİMESİNİN ANLAMI (before-after) */
export function MaunScene05MaunAnlami(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const arrowT = easeInOutCubic(cueProgress(props, 'günlük hayatta birbirleriyle paylaştığı', 0.34, 0.68, 1.2));
  const showRight = hasReachedCue(props, 'günlük hayatta birbirleriyle paylaştığı', 0.42);
  const showLabel = hasReachedCue(props, 'ihtiyaç maddelerini de ifade eder.', 0.72);

  useSceneSfx(showRight, props.isPlaying, 'whoosh', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Maun Kelimesinin Anlamı" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden bg-white border border-stone-300">
          <img
            src={`${ASSET_BASE}/household-items.jpg`}
            alt="Günlük ev eşyaları"
            className="w-full h-full object-cover"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Maun Kelimesinin Anlamı"
      eyebrow="05 • Kavram Çerçevesi"
      title="Maun Kelimesinin Anlamı"
      rightTag="Yardım • Zekât • Günlük İhtiyaç"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Left: Yardım ve Zekât (fully visible at t=0) */}
        <div className="col-span-5 min-h-0 rounded-2xl bg-white border-2 border-teal-700/80 shadow-lg p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-6 h-6 text-teal-700" />
            </div>
            <div>
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-800">1. Anlam Katmanı</div>
              <div className="text-[26px] font-black text-slate-900">Yardım ve Zekât</div>
            </div>
          </div>

          <div className="flex-1 min-h-0 my-4 rounded-xl overflow-hidden border border-stone-200">
            <img
              src={`${ASSET_BASE}/neighbor-helping.jpg`}
              alt="Yardımlaşma ve dayanışma"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex gap-2 shrink-0">
            <span className="px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[16px] font-bold">
              Yardım
            </span>
            <span className="px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-950 text-[16px] font-bold">
              Zekât
            </span>
          </div>
        </div>

        {/* Center: Transformation Arrow */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-2">
          <div className="w-full h-1.5 rounded-full bg-stone-300 overflow-hidden">
            <div className="h-full bg-amber-600" style={{ width: `${Math.round(arrowT * 100)}%` }} />
          </div>
          <div className="w-12 h-12 rounded-full bg-amber-600 text-white flex items-center justify-center shadow-md">
            <ArrowRight className="w-6 h-6" />
          </div>
          <span className="text-[14px] font-extrabold text-slate-700 text-center">Kapsam Genişler</span>
        </div>

        {/* Right: Günlük ihtiyaç maddeleri (before-after soft preview -> full opacity) */}
        <div
          className="col-span-5 min-h-0 rounded-2xl bg-white border-2 border-amber-600/80 shadow-lg p-6 flex flex-col justify-between overflow-hidden transition-all duration-500"
          style={{
            opacity: showRight ? 1 : 0.35,
            transform: showRight ? 'scale(1)' : 'scale(0.98)',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
              <Wrench className="w-6 h-6 text-amber-700" />
            </div>
            <div>
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-800">2. Anlam Katmanı</div>
              <div className="text-[26px] font-black text-slate-900">Ev Eşyaları ve Araçlar</div>
            </div>
          </div>

          <div className="flex-1 min-h-0 my-4 rounded-xl overflow-hidden border border-stone-200">
            <img
              src={`${ASSET_BASE}/household-items.jpg`}
              alt="Günlük hayatta paylaşılan ev eşyaları"
              className="w-full h-full object-cover"
            />
          </div>

          <CueReveal visible={showLabel}>
            <div className="px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-950 text-[16px] font-bold inline-block">
              Günlük İhtiyaçlar
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
