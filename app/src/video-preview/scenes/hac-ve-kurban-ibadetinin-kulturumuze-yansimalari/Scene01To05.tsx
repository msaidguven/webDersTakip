'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, HeartHandshake, Sparkles, Stethoscope, Users } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, HK_COLORS, r2, useSceneSfx } from './shared';

/** SAHNE 01 — BİR İBADET, BİRÇOK GELENEK (before-after + Hibrit Açılış) */
export function HkScene01Acilis(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'kapısında farklı süslemeler', fallbackProgress: 0.14 },
    { phrase: 'hacdan dönen bir aileyi', fallbackProgress: 0.36 },
    { phrase: 'geleneklerine dönüşür', fallbackProgress: 0.58 },
    { phrase: 'kültürümüzde bıraktığı izleri', fallbackProgress: 0.8 },
  ]);

  const doorZoomT = easeInOutCubic(cueProgress(props, 'kapısında farklı süslemeler', 0.05, 0.34, 0.8));
  const visitT = easeOutCubic(cueProgress(props, 'hacdan dönen bir aileyi', 0.32, 0.56, 0.75));
  const questionT = easeOutCubic(cueProgress(props, 'geleneklerine dönüşür', 0.54, 0.76, 0.75));
  const titleT = easeOutCubic(cueProgress(props, 'kültürümüzde bıraktığı izleri', 0.76, 0.96, 0.75));

  useSceneSfx(stage >= 2, props.isPlaying, 'whoosh', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hac ve Kurban İbadetinin Kültürümüze Yansımaları" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-200 bg-white">
          <img
            src={`${ASSET_BASE}/haci-kapisi-safranbolu.jpg`}
            alt="Geleneksel Türk evi kapısı"
            className="w-full h-full object-cover"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bir İbadet, Birçok Gelenek"
      eyebrow="7. Sınıf • Din Kültürü ve Ahlak Bilgisi"
      title="Bir İbadet, Birçok Gelenek"
      rightTag="DKAB.7.2.3"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col gap-4">
        <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 h-[370px] min-h-0 overflow-hidden">
          {/* Sol Odak (t=0 tam görünür): Geleneksel Türk Evi Kapısı */}
          <div className="rounded-2xl bg-white border-2 border-amber-600 shadow-lg overflow-hidden flex flex-col min-h-0">
            <div className="h-[275px] w-full shrink-0 overflow-hidden bg-amber-50">
              <img
                src={`${ASSET_BASE}/haci-kapisi-safranbolu.jpg`}
                alt="Geleneksel Türk evinin dış kapısı"
                className="w-full h-full object-cover"
                style={{
                  transform: `scale(${r2(lerp(1.0, 1.14, doorZoomT))})`,
                  transformOrigin: '50% 45%',
                }}
              />
            </div>
            <div className="flex-1 px-5 bg-amber-50 flex items-center justify-between text-amber-950 font-bold text-[19px]">
              <span>Geleneksel Türk Evi Kapısı</span>
              <span className="text-[15px] px-3 py-0.5 rounded-full bg-amber-200/80 text-amber-950">Gözlem 1</span>
            </div>
          </div>

          {/* Sağ Odak (önizlemeden cue ile açılır): Hac Ziyareti / Uğurlama */}
          <div
            className="rounded-2xl bg-white border-2 border-teal-700 shadow-lg overflow-hidden flex flex-col min-h-0"
            style={{
              opacity: clamp01(0.3 + visitT * 0.7),
              transform: `scale(${r2(lerp(0.96, 1.0, visitT))})`,
            }}
          >
            <div className="h-[275px] w-full shrink-0 overflow-hidden bg-teal-50">
              <img
                src={`${ASSET_BASE}/hac-ugurlama-arafat.jpg`}
                alt="Hac yolculuğuna çıkan topluluk"
                className="w-full h-full object-cover"
                style={{
                  transform: `scale(${r2(lerp(1.08, 1.0, visitT))})`,
                }}
              />
            </div>
            <div className="flex-1 px-5 bg-teal-50 flex items-center justify-between text-teal-950 font-bold text-[19px]">
              <span>Hac Yolculuğu ve Ziyaretler</span>
              <span className="text-[15px] px-3 py-0.5 rounded-full bg-teal-200/80 text-teal-950">Gözlem 2</span>
            </div>
          </div>
        </div>

        {/* Alt Merak Sorusu ve Kısa Başlık Bandı */}
        <div className="h-[106px] flex items-center justify-between gap-4">
          <div
            className="flex-1 rounded-2xl bg-white border-2 border-teal-700/80 px-6 py-3.5 shadow-md flex items-center gap-3"
            style={{
              opacity: clamp01(0.85 + questionT * 0.15),
              transform: `translateY(${r2(lerp(8, 0, questionT))}px)`,
            }}
          >
            <Sparkles className="w-6 h-6 text-amber-700 shrink-0" />
            <span className="text-[21px] font-black text-slate-900">
              Bir ibadet, bir toplumun geleneklerini nasıl değiştirir?
            </span>
          </div>

          <div
            className="rounded-2xl bg-teal-800 text-white px-6 py-3.5 shadow-md shrink-0"
            style={{
              opacity: clamp01(titleT),
              transform: `translateX(${r2(lerp(24, 0, titleT))}px)`,
            }}
          >
            <div className="text-[12px] font-bold uppercase tracking-wider text-amber-200">
              Ünite: Hac, Umre ve Kurban
            </div>
            <div className="text-[19px] font-black">
              Hac ve Kurban İbadetinin Kültürümüze Yansımaları
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — HAC YOLCULUĞUNA HAZIRLIK (process-flow) */
export function HkScene02Hazirlik(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'kontenjandan fazla olabiliyor', fallbackProgress: 0.18 },
    { phrase: 'kura yöntemiyle belirleniyor', fallbackProgress: 0.42 },
    { phrase: 'hac eğitimlerine katılıyor', fallbackProgress: 0.66 },
    { phrase: 'sağlık kontrollerinden geçerek', fallbackProgress: 0.86 },
  ]);

  const quotaT = easeOutCubic(cueProgress(props, 'kontenjandan fazla olabiliyor', 0.06, 0.34, 0.8));
  const lotteryT = easeInOutCubic(cueProgress(props, 'kura yöntemiyle belirleniyor', 0.32, 0.58, 0.85));
  const eduT = easeOutCubic(cueProgress(props, 'hac eğitimlerine katılıyor', 0.58, 0.8, 0.75));
  const healthT = easeOutCubic(cueProgress(props, 'sağlık kontrollerinden geçerek', 0.8, 0.96, 0.75));

  useSceneSfx(stage >= 1, props.isPlaying, 'tick', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hacca Gitmek İçin Hazırlık" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/hac-egitim-seminer.jpg`} alt="Hac eğitimi" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  const lotteryAngle = lerp(0, 360, lotteryT);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hacca Gitmek İçin Hazırlık"
      eyebrow="Yolculuk Öncesi Süreç"
      title="Hacca Gitmek İçin Hazırlık"
      rightTag="DKAB.7.2.3.a"
      caption={healthT > 0.2 ? 'Kura, uygulamalı hac eğitimi ve sağlık kontrolü ile yolculuğa hazırlık yapılır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px]">
        {/* SVG Akış Bağlantıları */}
        <svg viewBox="0 0 1168 430" className="absolute inset-0 w-full h-full pointer-events-none z-20">
          <path
            d="M 358 190 L 404 190"
            fill="none"
            stroke={HK_COLORS.teal}
            strokeWidth="5"
            strokeDasharray="60"
            strokeDashoffset={r2(60 * (1 - eduT))}
            strokeLinecap="round"
          />
          <path
            d="M 764 190 L 810 190"
            fill="none"
            stroke={HK_COLORS.goldBright}
            strokeWidth="5"
            strokeDasharray="60"
            strokeDashoffset={r2(60 * (1 - healthT))}
            strokeLinecap="round"
          />
        </svg>

        <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-[46px] h-[380px] min-h-0 overflow-hidden">
          {/* Adım 1 (t=0 görünür): Başvuru & Kura */}
          <div className="rounded-2xl bg-white border-2 border-teal-700 shadow-lg p-5 flex flex-col justify-between min-h-0 overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-900 font-extrabold text-[15px]">
                1. Adım • Kura
              </span>
              <span className="text-[15px] font-bold text-slate-600">Kontenjan</span>
            </div>

            {/* Kontenjan Doluluk Çubuğu + Kura Çarkı */}
            <div className="flex flex-col items-center gap-3 my-2">
              <div className="w-full">
                <div className="flex justify-between text-[14px] font-bold text-slate-700 mb-1">
                  <span>Başvuru</span>
                  <span>{Math.round(lerp(40, 100, quotaT))}%</span>
                </div>
                <div className="w-full h-4 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-lg bg-amber-600"
                    style={{ width: `${Math.round(lerp(40, 100, quotaT))}%` }}
                  />
                </div>
              </div>

              <svg viewBox="0 0 140 140" className="w-[126px] h-[126px]">
                <circle cx="70" cy="70" r="56" fill="#F0FDFA" stroke="#0F766E" strokeWidth="4" />
                <g transform={`rotate(${r2(lotteryAngle)} 70 70)`}>
                  <line x1="70" y1="20" x2="70" y2="120" stroke="#99F6E4" strokeWidth="3" />
                  <line x1="20" y1="70" x2="120" y2="70" stroke="#99F6E4" strokeWidth="3" />
                  <circle cx="70" cy="36" r="10" fill="#D97706" />
                  <circle cx="102" cy="70" r="10" fill="#0F766E" />
                  <circle cx="70" cy="102" r="10" fill="#1E3A5F" />
                </g>
                <rect x="46" y="54" width="48" height="32" rx="8" fill="#0F766E" />
                <text x="70" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
                  {lotteryT > 0.5 ? '#142' : '...'}
                </text>
              </svg>
            </div>

            <div className="px-4 py-2.5 rounded-xl bg-teal-50 text-teal-950 font-black text-[18px] text-center">
              Kura ile belirlenir
            </div>
          </div>

          {/* Adım 2: Uygulamalı Hac Eğitimi */}
          <div
            className="rounded-2xl bg-white border-2 border-amber-600 shadow-lg overflow-hidden flex flex-col min-h-0"
            style={{
              opacity: clamp01(eduT),
              transform: `translateY(${r2(lerp(18, 0, eduT))}px)`,
            }}
          >
            <div className="px-4 py-2 bg-amber-50 border-b border-amber-200 flex items-center justify-between">
              <span className="font-extrabold text-[15px] text-amber-950">2. Adım • Müftülük</span>
              <Users className="w-4 h-4 text-amber-800" />
            </div>
            <div className="h-[225px] w-full shrink-0 overflow-hidden bg-slate-100">
              <img
                src={`${ASSET_BASE}/hac-egitim-seminer.jpg`}
                alt="Müftülük tarafından düzenlenen uygulamalı hac eğitimi"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 px-4 bg-white flex items-center justify-center text-slate-900 font-black text-[19px] text-center">
              Uygulamalı hac eğitimi
            </div>
          </div>

          {/* Adım 3: Sağlık Kontrolü */}
          <div
            className="rounded-2xl bg-white border-2 border-emerald-700 shadow-lg overflow-hidden flex flex-col min-h-0"
            style={{
              opacity: clamp01(healthT),
              transform: `translateY(${r2(lerp(18, 0, healthT))}px)`,
            }}
          >
            <div className="px-4 py-2 bg-emerald-50 border-b border-emerald-200 flex items-center justify-between">
              <span className="font-extrabold text-[15px] text-emerald-950">3. Adım • Hazırlık</span>
              <Stethoscope className="w-4 h-4 text-emerald-800" />
            </div>
            <div className="h-[225px] w-full shrink-0 overflow-hidden bg-slate-100">
              <img
                src={`${ASSET_BASE}/saglik-kontrolu.jpg`}
                alt="Sağlık kontrolü"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 px-4 bg-white flex items-center justify-center text-slate-900 font-black text-[19px] text-center">
              Sağlık kontrolleri
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — HELALLİK ALARAK UĞURLANMA (spatial-transformation) */
export function HkScene03HelallikUgurlama(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'akrabaları ve komşularıyla', fallbackProgress: 0.16 },
    { phrase: 'helallik istenir', fallbackProgress: 0.38 },
    { phrase: 'dua eder', fallbackProgress: 0.58 },
    { phrase: 'uğurlama merasimleriyle', fallbackProgress: 0.78 },
  ]);

  const link1T = easeInOutCubic(cueProgress(props, 'helallik istenir', 0.32, 0.56, 0.8));
  const duaT = easeOutBack(cueProgress(props, 'dua eder', 0.52, 0.76, 0.8));
  const farewellT = easeOutBack(cueProgress(props, 'uğurlama merasimleriyle', 0.72, 0.94, 0.8));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Dualarla Uğurlanma" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/dua-eden-topluluk.jpg`} alt="Dua eden topluluk" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Dualarla Uğurlanma"
      eyebrow="Toplumsal Bağlar"
      title="Dualarla Uğurlanma"
      rightTag="Helallik • Dua • Uğurlama"
      caption={farewellT > 0.2 ? 'Hac yolculuğu öncesinde helallik alınır, dua edilir ve uğurlama yapılır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px]">
        {/* Bağlantı Yayları */}
        <svg viewBox="0 0 1168 430" className="absolute inset-0 w-full h-full pointer-events-none z-20">
          <path
            d="M 355 185 Q 400 120 432 185"
            fill="none"
            stroke={HK_COLORS.teal}
            strokeWidth="4.5"
            strokeDasharray="120"
            strokeDashoffset={r2(120 * (1 - link1T))}
            strokeLinecap="round"
          />
          <path
            d="M 736 185 Q 772 120 812 185"
            fill="none"
            stroke={HK_COLORS.goldBright}
            strokeWidth="4.5"
            strokeDasharray="120"
            strokeDashoffset={r2(120 * (1 - farewellT))}
            strokeLinecap="round"
          />
        </svg>

        <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-[44px] h-[380px] min-h-0 overflow-hidden">
          {/* Kart 1 (t=0 görünür): Akraba ve Komşu Buluşması + Helallik */}
          <div className="rounded-2xl bg-white border-2 border-teal-700 shadow-lg overflow-hidden flex flex-col min-h-0">
            <div className="h-[250px] w-full shrink-0 overflow-hidden bg-amber-50">
              <img
                src={`${ASSET_BASE}/bayram-ziyaret-sofra.jpg`}
                alt="Akraba ve komşularla buluşma"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 px-4 bg-teal-50 flex items-center justify-center gap-2 text-teal-950 font-black text-[19px]">
              <HeartHandshake className="w-5 h-5 text-teal-700 shrink-0" />
              <span>{link1T > 0.3 ? 'Helallik İsteme' : 'Akraba ve Komşular'}</span>
            </div>
          </div>

          {/* Kart 2: Birlikte Dua */}
          <div
            className="rounded-2xl bg-white border-2 border-amber-600 shadow-lg overflow-hidden flex flex-col min-h-0"
            style={{
              opacity: clamp01(duaT),
              transform: `scale(${r2(lerp(0.9, 1, duaT))})`,
            }}
          >
            <div className="h-[250px] w-full shrink-0 overflow-hidden bg-slate-100">
              <img
                src={`${ASSET_BASE}/dua-eden-topluluk.jpg`}
                alt="Dua eden topluluk"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 px-4 bg-amber-50 flex items-center justify-center text-amber-950 font-black text-[19px]">
              Birlikte Dua
            </div>
          </div>

          {/* Kart 3: Uğurlama Merasimi */}
          <div
            className="rounded-2xl bg-white border-2 border-emerald-700 shadow-lg overflow-hidden flex flex-col min-h-0"
            style={{
              opacity: clamp01(farewellT),
              transform: `scale(${r2(lerp(0.9, 1, farewellT))})`,
            }}
          >
            <div className="h-[250px] w-full shrink-0 overflow-hidden bg-slate-100">
              <img
                src={`${ASSET_BASE}/hac-kalabalik-tavaf.jpg`}
                alt="Kutsal topraklara uğurlanan hacılar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 px-4 bg-emerald-50 flex items-center justify-center text-emerald-950 font-black text-[19px]">
              Uğurlama Merasimi
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 — HACI KAPISI GELENEĞİ (before-after) */
export function HkScene04HaciKapisi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'özel bir gelenek', fallbackProgress: 0.16 },
    { phrase: 'dış kapısını boyayarak', fallbackProgress: 0.42 },
    { phrase: 'hacı kapısı geleneği', fallbackProgress: 0.66 },
    { phrase: 'çevre tarafından anlaşılır', fallbackProgress: 0.84 },
  ]);

  const arrowT = easeInOutCubic(cueProgress(props, 'dış kapısını boyayarak', 0.36, 0.62, 0.85));
  const conceptT = easeOutCubic(cueProgress(props, 'hacı kapısı geleneği', 0.6, 0.82, 0.75));
  const noteT = easeOutCubic(cueProgress(props, 'çevre tarafından anlaşılır', 0.78, 0.96, 0.75));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hacı Kapısı Nedir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-200 bg-white">
          <img src={`${ASSET_BASE}/haci-kapisi-suslu.jpg`} alt="Süslü hacı kapısı" className="w-full h-full object-contain bg-amber-50" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hacı Kapısı Nedir"
      eyebrow="Kültürel Simge"
      title="Hacı Kapısı Nedir?"
      rightTag="DKAB.7.2.3.a"
      caption={noteT > 0.2 ? 'Hacı Kapısı: Hacca giden kişinin evinin süslenen dış kapısı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] flex items-center gap-6">
        {/* Sol: Sade Geleneksel Türk Evi Kapısı (t=0 net) */}
        <div className="flex-1 h-[380px] rounded-2xl bg-white border-2 border-slate-400 shadow-lg overflow-hidden flex flex-col min-h-0">
          <div className="px-4 py-2 bg-slate-100 text-slate-900 font-extrabold text-[17px] text-center">
            Geleneksel Ev Kapısı
          </div>
          <div className="h-[310px] w-full shrink-0 overflow-hidden bg-slate-50">
            <img
              src={`${ASSET_BASE}/haci-kapisi-sade.jpg`}
              alt="Sade geleneksel Türk evi kapısı"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 bg-slate-50 flex items-center justify-center text-slate-700 font-bold text-[16px]">
            Günlük görünüm
          </div>
        </div>

        {/* Orta Dönüşüm Oku & Kavram Rozeti */}
        <div className="w-[180px] shrink-0 flex flex-col items-center justify-center gap-3">
          <div className="w-16 h-16 rounded-full bg-amber-100 border-2 border-amber-600 flex items-center justify-center shadow">
            <ArrowRight
              className="w-8 h-8 text-amber-800"
              style={{ transform: `translateX(${r2(lerp(-6, 4, arrowT))}px)` }}
            />
          </div>
          <div
            className="px-4 py-2 rounded-xl bg-teal-800 text-white text-center shadow-md"
            style={{
              opacity: clamp01(conceptT),
              transform: `scale(${r2(lerp(0.88, 1, conceptT))})`,
            }}
          >
            <div className="text-[18px] font-black">Hacı Kapısı</div>
          </div>
        </div>

        {/* Sağ: Süslenmiş Hacı Kapısı (önizleme opacity 0.30 -> 1) */}
        <div
          className="flex-1 h-[380px] rounded-2xl bg-white border-2 border-amber-600 shadow-lg overflow-hidden flex flex-col min-h-0"
          style={{
            opacity: clamp01(0.3 + arrowT * 0.7),
            transform: `scale(${r2(lerp(0.96, 1, arrowT))})`,
          }}
        >
          <div className="px-4 py-2 bg-amber-50 text-amber-950 font-extrabold text-[17px] text-center">
            Motifli Geleneksel Ahşap Kapı
          </div>
          <div className="h-[310px] w-full shrink-0 overflow-hidden bg-amber-50/40">
            <img
              src={`${ASSET_BASE}/haci-kapisi-suslu.jpg`}
              alt="Süslenmiş geleneksel kapı"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1 bg-amber-50 flex items-center justify-center text-amber-950 font-bold text-[16px]">
            Hac yolculuğunu bildirir
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 — HAC DÖNÜŞÜNDE ZEMZEM VE HURMA (macro-focus) */
export function HkScene05ZemzemHurma(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'ziyaret edilir', fallbackProgress: 0.14 },
    { phrase: 'zemzem suyunu', fallbackProgress: 0.38 },
    { phrase: 'Hurma da', fallbackProgress: 0.6 },
    { phrase: 'hatıraları paylaşma', fallbackProgress: 0.8 },
  ]);

  const zemzemT = easeOutCubic(cueProgress(props, 'zemzem suyunu', 0.32, 0.56, 0.8));
  const datesT = easeOutCubic(cueProgress(props, 'Hurma da', 0.56, 0.78, 0.8));
  const shareT = easeOutCubic(cueProgress(props, 'hatıraları paylaşma', 0.78, 0.96, 0.75));

  useSceneSfx(stage >= 1, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hacdan Dönen Misafirlere İkram" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/zemzem-suyu.jpg`} alt="Zemzem suyu" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hacdan Dönen Misafirlere İkram"
      eyebrow="Hac Dönüşü Ziyaretleri"
      title="Hacdan Dönen Misafirlere İkram"
      rightTag="DKAB.7.2.3.a"
      caption={shareT > 0.2 ? 'Misafirperverlik ve paylaşma: Zemzem suyu ve hurma ikramı' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px]">
        <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-6 h-[380px] min-h-0 overflow-hidden">
          {/* Kart 1 (t=0 görünür): Ziyaret ve Misafirperverlik */}
          <div className="rounded-2xl bg-white border-2 border-slate-300 shadow-lg overflow-hidden flex flex-col min-h-0">
            <div className="h-[275px] w-full shrink-0 overflow-hidden bg-amber-50">
              <img
                src={`${ASSET_BASE}/turk-cay-ikram.jpg`}
                alt="Misafir ağırlama ve ikram"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 px-4 bg-slate-50 flex items-center justify-center text-slate-900 font-black text-[19px]">
              Komşu ve Akraba Ziyareti
            </div>
          </div>

          {/* Kart 2: Zemzem Suyu (makro yaklaşma) */}
          <div
            className="rounded-2xl bg-white border-2 border-teal-700 shadow-lg overflow-hidden flex flex-col min-h-0"
            style={{
              opacity: clamp01(zemzemT),
              transform: `translateY(${r2(lerp(18, 0, zemzemT))}px)`,
            }}
          >
            <div className="h-[275px] w-full shrink-0 overflow-hidden bg-teal-50">
              <img
                src={`${ASSET_BASE}/zemzem-suyu.jpg`}
                alt="Zemzem suyu şişeleri"
                className="w-full h-full object-cover"
                style={{ transform: `scale(${r2(lerp(1.0, 1.12, zemzemT))})` }}
              />
            </div>
            <div className="flex-1 px-4 bg-teal-50 flex items-center justify-center gap-2 text-teal-950 font-black text-[20px]">
              <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0" />
              <span>Zemzem</span>
            </div>
          </div>

          {/* Kart 3: Medine Hurması (makro yaklaşma) */}
          <div
            className="rounded-2xl bg-white border-2 border-amber-600 shadow-lg overflow-hidden flex flex-col min-h-0"
            style={{
              opacity: clamp01(datesT),
              transform: `translateY(${r2(lerp(18, 0, datesT))}px)`,
            }}
          >
            <div className="h-[275px] w-full shrink-0 overflow-hidden bg-amber-50">
              <img
                src={`${ASSET_BASE}/medine-hurmasi.jpg`}
                alt="Medine hurması"
                className="w-full h-full object-cover"
                style={{ transform: `scale(${r2(lerp(1.0, 1.12, datesT))})` }}
              />
            </div>
            <div className="flex-1 px-4 bg-amber-50 flex items-center justify-center gap-2 text-amber-950 font-black text-[20px]">
              <CheckCircle2 className="w-5 h-5 text-amber-700 shrink-0" />
              <span>Hurma</span>
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
