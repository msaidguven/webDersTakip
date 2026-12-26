'use client';

import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Flame,
  HelpCircle,
  Microscope,
  Scissors,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
import {
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  FkdStage,
  PhotoCard,
  r2,
  ThinkTimerPill,
  useFkdSfx,
} from './shared';

/** SAHNE 01 — BİR MADDE, İKİ FARKLI DEĞİŞİM (before-after) */
export function FkdScene01Hook(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sliceT = easeOutCubic(cueProgress(props, 'Önce onu dilimleyelim', 0.08, 0.25, 0.9));
  const leaveOpen = hasReachedCue(props, 'açıkta bırakalım', 0.26);
  const shapeOnly = hasReachedCue(props, 'yalnızca şekli değişti', 0.38);
  const brownT = easeInOutCubic(cueProgress(props, 'rengi kararmaya başladı', 0.45, 0.7, 1.2));
  const questionShow = hasReachedCue(props, 'aynı tür değişim mi', 0.68);
  const answerFocus = hasReachedCue(props, 'kimliklerini koruyup korumadığını', 0.86);

  const timerRem = cueRemainingSec(props, 'kimliklerini koruyup korumadığını', 0.86);

  useFkdSfx(sliceT > 0.4, props.isPlaying, 'soft-pop', 0.16);
  useFkdSfx(questionShow, props.isPlaying, 'soft-alert', 0.14);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Bir Madde Nasıl Değişir?" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/fresh-apple.jpg`} alt="Dilimlenmiş elma" label="Dilimleme" />
          <PhotoCard src={`${ASSET_BASE}/browned-apple.jpg`} alt="Kararmış elma" label="Kararma" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Bir Madde Nasıl Değişir?"
      eyebrow="8. Sınıf • Fen Bilimleri • Madde ve Endüstri"
      title="Fiziksel mi, Kimyasal mı?"
      tag="Aynı madde, iki farklı değişim"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch overflow-hidden">
          {/* Sol: Dilimlenmiş Taze Elma (t=0'da görünür, kesme animasyonu) */}
          <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-200 shadow-sm p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between shrink-0">
              <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[16px] font-bold">
                1. Olay: Dilimleme
              </span>
              <Scissors className="w-6 h-6 text-sky-600" />
            </div>
            <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${ASSET_BASE}/fresh-apple.jpg`}
                alt="Taze dilimlenmiş elma"
                className="w-full h-full object-contain"
                style={{
                  transform: `scale(${r2(lerp(1.04, 1.0, sliceT))})`,
                }}
              />
              {/* Kesme çizgisi animasyonu */}
              <div
                className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-white/95 shadow-md"
                style={{
                  opacity: sliceT > 0.05 && sliceT < 0.9 ? 1 : 0,
                  transform: `translateX(-50%) scaleY(${r2(sliceT)})`,
                }}
              />
            </div>
            <div
              className={`shrink-0 px-4 py-2.5 rounded-xl border flex items-center justify-between transition-colors duration-300 ${
                shapeOnly ? 'bg-sky-50 border-sky-200' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className={`text-[18px] font-bold ${shapeOnly ? 'text-sky-950' : 'text-slate-700'}`}>
                {shapeOnly ? 'Yalnızca şekli değişti' : 'Elma dilimleniyor...'}
              </span>
              <span className={`text-[15px] font-semibold ${shapeOnly ? 'text-sky-700' : 'text-slate-500'}`}>
                {shapeOnly ? 'Hâlâ aynı elma' : 'Şekil değişimi'}
              </span>
            </div>
          </div>

          {/* Sağ: Açıkta Kalan ve Kararan Elma (aynı dilim üzerinde gerçekçi oksidasyon) */}
          <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-200 shadow-sm p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between shrink-0">
              <span className="px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[16px] font-bold">
                2. Olay: Açıkta Bırakma
              </span>
              <Sparkles className="w-6 h-6 text-amber-600" />
            </div>
            <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${ASSET_BASE}/fresh-apple.jpg`}
                alt="Açıkta bırakılan ve yüzeyi kararan elma"
                className="w-full h-full object-contain"
                style={{
                  filter: leaveOpen
                    ? `sepia(${r2(lerp(0.05, 0.85, brownT))}) saturate(${r2(lerp(1, 1.35, brownT))}) brightness(${r2(lerp(1, 0.72, brownT))}) contrast(${r2(lerp(1, 1.08, brownT))})`
                    : 'none',
                }}
              />
              {/* Yüzey oksidasyon tonu katmanı */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 50%, rgba(120, 53, 15, 0.42), rgba(146, 64, 14, 0.18))',
                  mixBlendMode: 'multiply',
                  opacity: leaveOpen ? r2(brownT) : 0,
                }}
              />
            </div>
            <div
              className={`shrink-0 px-4 py-2.5 rounded-xl border flex items-center justify-between transition-colors duration-300 ${
                brownT > 0.2 ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className={`text-[18px] font-bold ${brownT > 0.2 ? 'text-amber-950' : 'text-slate-700'}`}>
                {brownT > 0.2 ? 'Rengi kararmaya başladı' : 'Hava ile temas ediyor...'}
              </span>
              <span className={`text-[15px] font-semibold ${brownT > 0.2 ? 'text-amber-800' : 'text-slate-500'}`}>
                {brownT > 0.2 ? 'Yüzey yapısı değişti' : 'Zaman geçişi'}
              </span>
            </div>
          </div>
        </div>

        {/* Alt Soru / Merak Çubuğu */}
        <div className="shrink-0 h-[56px] flex items-center justify-center">
          {questionShow && !answerFocus && (
            <div className="flex items-center gap-4">
              <div className="px-5 py-2 rounded-full bg-white border-2 border-teal-500 shadow-sm text-[20px] font-extrabold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-teal-600" />
                <span>İki olayda aynı tür değişim mi gerçekleşti?</span>
              </div>
              <ThinkTimerPill active={timerRem > 0.2} remainingSec={timerRem} label="Düşün" />
            </div>
          )}
          {answerFocus && (
            <div className="px-6 py-2.5 rounded-full bg-teal-600 text-white shadow-md text-[20px] font-extrabold">
              Ölçüt: Maddenin kimliği korundu mu, değişti mi?
            </div>
          )}
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 02 — FİZİKSEL DEĞİŞİMİN TANIMI (macro-focus) */
export function FkdScene02PhysicalDef(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const splitT = easeInOutCubic(cueProgress(props, 'dış görünüşüdür', 0.15, 0.45, 1.0));
  const shapeChange = hasReachedCue(props, 'fiziksel hâli değişebilir', 0.42);
  const macroZoomT = easeInOutCubic(cueProgress(props, 'kimliği aynı kalır', 0.58, 0.85, 1.1));
  const badgeShow = hasReachedCue(props, 'fiziksel değişim denir', 0.84);

  useFkdSfx(badgeShow, props.isPlaying, 'soft-pop', 0.18);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Fiziksel Değişim Nedir?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <span className="text-[32px] font-black text-sky-700">Fiziksel Değişim: Kimlik Korunur</span>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Fiziksel Değişim Nedir?"
      eyebrow="Temel Kavram • Fiziksel Değişim"
      title="Fiziksel Değişim Nedir?"
      tag="Maddenin kimliği korunur"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch">
        {/* Sol: Katı Madde Parçalanması ve Makro Yakınlaşma SVG */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[16px] font-bold">
              Makro & Mikro Görünüm
            </span>
            <span className="text-[16px] font-semibold text-slate-600">
              {macroZoomT > 0.3 ? 'Tanecikler inceleniyor' : 'Dış görünüş değişimi'}
            </span>
          </div>

          <svg viewBox="0 0 640 360" className="w-full h-[340px]">
            <rect x="20" y="20" width="600" height="320" rx="18" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />

            {/* Sol parça (kesilerek ayrılır) */}
            <g transform={`translate(${r2(lerp(0, -34, splitT))}, 0)`}>
              <rect x="120" y="95" width="160" height="170" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => (
                  <circle
                    key={`l-${r}-${c}`}
                    cx={160 + c * 40}
                    cy={138 + r * 42}
                    r={r2(lerp(11, 14, macroZoomT))}
                    fill="#0284C7"
                  />
                ))
              )}
            </g>

            {/* Sağ parça */}
            <g transform={`translate(${r2(lerp(0, 34, splitT))}, 0)`}>
              <rect x="282" y="95" width="160" height="170" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => (
                  <circle
                    key={`r-${r}-${c}`}
                    cx={322 + c * 40}
                    cy={138 + r * 42}
                    r={r2(lerp(11, 14, macroZoomT))}
                    fill="#0284C7"
                  />
                ))
              )}
            </g>

            {/* Makro Büyüteç Halkası */}
            <g style={{ opacity: r2(macroZoomT) }}>
              <circle cx="396" cy="180" r="88" fill="none" stroke="#0D9488" strokeWidth="4" strokeDasharray="8 6" />
              <rect x="460" y="254" width="142" height="36" rx="18" fill="#0D9488" />
              <text x="531" y="278" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">
                Aynı Tanecikler
              </text>
            </g>
          </svg>
        </div>

        {/* Sağ: Sıralı Bilgi Kartları */}
        <div className="col-span-5 flex flex-col justify-center gap-4">
          <CueReveal visible={splitT > 0.1}>
            <div className="rounded-2xl bg-white border-l-4 border-sky-600 border border-slate-200 p-5 shadow-sm">
              <div className="text-[20px] font-extrabold text-slate-900">1. Dış Görünüş Değişir</div>
              <p className="text-[17px] text-slate-600 mt-1">
                Kesilme, kırılma ve ezilmede yeni bir madde oluşmaz.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={shapeChange}>
            <div className="rounded-2xl bg-white border-l-4 border-teal-600 border border-slate-200 p-5 shadow-sm">
              <div className="text-[20px] font-extrabold text-slate-900">2. Şekil, Boyut veya Hâl</div>
              <p className="text-[17px] text-slate-600 mt-1">
                Maddenin biçimi veya fiziksel hâli değişebilir.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={badgeShow}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-[22px] font-black text-teal-950">
                <CheckCircle2 className="w-6 h-6 text-teal-700" />
                <span>Fiziksel Değişim</span>
              </div>
              <p className="text-[18px] font-bold text-teal-900 mt-1">
                İç yapı ve kimlik aynı kalır.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 03 — TANECİK YAPISININ KORUNMASI (data-visualization) */
export function FkdScene03ParticleStructure(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'tanecik modeline bakmaktır', fallbackProgress: 0.12 },
    { phrase: 'kimliği değişmez', fallbackProgress: 0.38 },
    { phrase: 'mesafe değişebilir', fallbackProgress: 0.62 },
    { phrase: 'tanecik yapısı değişmez', fallbackProgress: 0.85 },
  ]);

  const expandT = easeInOutCubic(cueProgress(props, 'mesafe değişebilir', 0.52, 0.82, 1.2));

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Tanecikler Aynı Kalır" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <span className="text-[30px] font-black text-sky-700">Tanecikler Aynı Kalır • Mesafe Değişebilir</span>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Tanecikler Aynı Kalır"
      eyebrow="Tanecik Modeli • Veri ve Düzen"
      title="Tanecikler Aynı Kalır"
      tag="Düzen ve mesafe değişebilir"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch">
        {/* Sol: Dinamik Tanecik Mesafe Simülasyonu */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[16px] font-bold">
              Tanecik Aralığı Göstergesi
            </span>
            <span className="text-[17px] font-bold text-teal-700">
              {expandT > 0.45 ? 'Mesafe arttı (Düzen değişti)' : 'Düzenli katı dizilim'}
            </span>
          </div>

          <svg viewBox="0 0 640 310" className="w-full h-[290px]">
            <rect x="16" y="16" width="608" height="278" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3].map((col) => {
                const baseX = 185 + col * 72;
                const baseY = 75 + row * 72;
                const dx = (col - 1.5) * 44 * expandT;
                const dy = (row - 1) * 32 * expandT;
                const cx = baseX + dx;
                const cy = baseY + dy;
                return (
                  <g key={`${row}-${col}`} transform={`translate(${r2(cx)}, ${r2(cy)})`}>
                    <circle cx="0" cy="0" r="18" fill="#0284C7" stroke="#0369A1" strokeWidth="2.5" />
                    <circle cx="-5" cy="-5" r="5" fill="#7DD3FC" />
                  </g>
                );
              })
            )}
          </svg>

          {/* Mesafe Ölçüm Çubuğu */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[15px] font-bold text-slate-700">
              <span>Tanecikler Arası Mesafe</span>
              <span>{Math.round(lerp(24, 82, expandT))} birim</span>
            </div>
            <div className="h-3.5 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-sky-600 transition-all"
                style={{ width: `${r2(lerp(28, 86, expandT))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Sağ: Karşılaştırma Verileri */}
        <div className="col-span-5 flex flex-col justify-center gap-4">
          <CueReveal visible={stage >= 1}>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
              <div className="text-[16px] font-bold text-sky-700 uppercase">Değişmeyen Özellik</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">Taneciğin Kimliği</div>
              <p className="text-[16px] text-slate-600 mt-1">Mavi tanecikler olay sonunda da aynı mavi taneciklerdir.</p>
            </div>
          </CueReveal>

          <CueReveal visible={stage >= 2}>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
              <div className="text-[16px] font-bold text-amber-700 uppercase">Değişebilen Özellik</div>
              <div className="text-[22px] font-black text-slate-900 mt-1">Düzen ve Mesafe</div>
              <p className="text-[16px] text-slate-600 mt-1">Tanecikler birbirinden uzaklaşabilir veya yer değiştirebilir.</p>
            </div>
          </CueReveal>

          <CueReveal visible={stage >= 3}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 shadow-sm">
              <div className="text-[20px] font-black text-emerald-950">Sonuç: Yeni Madde Oluşmaz</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 04 — HAL DEĞİŞİMLERİ (spatial-transformation) */
export function FkdScene04StateChanges(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const liquidShow = hasReachedCue(props, 'sıvı', 0.04);
  const gasShow = hasReachedCue(props, 've gaz', 0.08);
  const meltShow = hasReachedCue(props, 'Buzun eriyerek suya dönüşmesi', 0.16);
  const boilShow = hasReachedCue(props, 'Suyun buharlaşması', 0.3);
  const freezeShow = hasReachedCue(props, 'yeniden buz hâline gelmesi', 0.44);
  const sameWater = hasReachedCue(props, 'madde yine sudur', 0.68);
  const butterShow = hasReachedCue(props, 'Yağın erimesi', 0.84);

  useFkdSfx(meltShow, props.isPlaying, 'soft-pop', 0.14);
  useFkdSfx(butterShow, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Hal Değişimleri" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-3 gap-4">
          <PhotoCard src={`${ASSET_BASE}/melting-ice-cubes.jpg`} alt="Katı buz" label="Katı: Buz" />
          <PhotoCard src={`${ASSET_BASE}/liquid-water.jpg`} alt="Sıvı su" label="Sıvı: Su" />
          <PhotoCard src={`${ASSET_BASE}/boiling-water.jpg`} alt="Su buharı" label="Gaz: Su Buharı" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Katı, Sıvı ve Gaz"
      eyebrow="Hal Değişimleri • Fiziksel Değişim"
      title="Katı, Sıvı ve Gaz"
      tag="Erime • Buharlaşma • Donma"
      caption={sameWater ? 'Fiziksel hâl değişir ancak madde yine sudur — kimlik korunur.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] flex flex-col gap-3 min-h-0 overflow-hidden">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 gap-5 items-stretch">
          {/* 1. Kart: Katı (t=0) */}
          <PhotoCard
            src={`${ASSET_BASE}/melting-ice-cubes.jpg`}
            alt="Katı hâlde buz küpleri"
            label={meltShow ? 'Katı → Sıvı (Erime)' : '1. Katı Hâl (Buz)'}
            sublabel={freezeShow ? 'Sıvı → Katı (Donma)' : meltShow ? 'Buz eriyerek suya dönüşür' : 'Belirli şekil ve hacim'}
            className={`col-span-4 border-2 ${meltShow ? 'border-sky-400' : 'border-sky-200'}`}
          >
            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 border border-sky-300 text-sky-900 text-[14px] font-extrabold flex items-center gap-1.5 shadow-sm">
              <Snowflake className="w-4 h-4 text-sky-600" />
              <span>Katı</span>
            </div>
          </PhotoCard>

          {/* 2. Kart: Sıvı ("sıvı" kelimesi okunduğunda açılır) */}
          <CueReveal visible={liquidShow} className="col-span-4 min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/liquid-water.jpg`}
              alt="Sıvı hâlde su"
              label={boilShow ? 'Sıvı → Gaz (Buharlaşma)' : '2. Sıvı Hâl (Su)'}
              sublabel={boilShow ? 'Isı alınca gaz hâle geçer' : 'Akışkan sıvı hâl'}
              className={`w-full border-2 ${boilShow ? 'border-teal-400' : 'border-teal-200'}`}
            >
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 border border-teal-300 text-teal-900 text-[14px] font-extrabold flex items-center gap-1.5 shadow-sm">
                <Droplets className="w-4 h-4 text-teal-600" />
                <span>Sıvı</span>
              </div>
            </PhotoCard>
          </CueReveal>

          {/* 3. Kart: Gaz ("ve gaz" kelimesi okunduğunda açılır) */}
          <CueReveal visible={gasShow} className="col-span-4 min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/boiling-water.jpg`}
              alt="Buharlaşan su ve su buharı"
              label="3. Gaz Hâl (Su Buharı)"
              sublabel={sameWater ? 'Hâlâ aynı madde: Su' : 'Buharlaşma ile gaz hâle geçer'}
              className="w-full border-2 border-indigo-200"
            >
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 border border-indigo-300 text-indigo-900 text-[14px] font-extrabold flex items-center gap-1.5 shadow-sm">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Gaz</span>
              </div>
            </PhotoCard>
          </CueReveal>
        </div>

        {/* Alt şerit: Hal değişim okları ve "Yağın erimesi" örneği */}
        <div className="shrink-0 h-[56px] flex items-center justify-center gap-4">
          {!butterShow ? (
            <div className="flex items-center gap-3">
              <span
                className={`px-4 py-1.5 rounded-full border text-[16px] font-bold transition-colors ${
                  meltShow ? 'bg-sky-600 text-white border-sky-600' : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                Erime (Katı → Sıvı)
              </span>
              <span
                className={`px-4 py-1.5 rounded-full border text-[16px] font-bold transition-colors ${
                  boilShow ? 'bg-teal-600 text-white border-teal-600' : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                Buharlaşma (Sıvı → Gaz)
              </span>
              <span
                className={`px-4 py-1.5 rounded-full border text-[16px] font-bold transition-colors ${
                  freezeShow ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                Donma (Sıvı → Katı)
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-3 px-4 py-1.5 rounded-2xl bg-amber-50 border-2 border-amber-300 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${ASSET_BASE}/melting-butter.jpg`}
                alt="Eriyen katı yağ"
                className="w-10 h-10 rounded-lg object-cover border border-amber-300"
              />
              <span className="text-[17px] font-extrabold text-amber-950">
                Ek Örnek: Yağın erimesi de fiziksel değişimdir (kimlik korunur).
              </span>
            </div>
          )}
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 05 — ÇÖZÜNME DE FİZİKSEL DEĞİŞİMDİR (process-flow) */
export function FkdScene05Dissolution(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const disperseT = easeInOutCubic(cueProgress(props, 'gözden kaybolur', 0.14, 0.34, 1.0));
  const questionShow = hasReachedCue(props, 'gerçekten yok oldu mu', 0.34);
  const answerShow = hasReachedCue(props, 'Hayır', 0.52);
  const recoverShow = hasReachedCue(props, 'yeniden şeker kristalleri', 0.68);
  const conclusionShow = hasReachedCue(props, 'çözünme fiziksel değişimdir', 0.86);

  const timerRem = cueRemainingSec(props, 'Hayır', 0.52);

  useFkdSfx(recoverShow, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Çözünme = Fiziksel Değişim" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/sugar-dissolving.jpg`} alt="Suda çözünen şeker" label="Çözünme" />
          <PhotoCard src={`${ASSET_BASE}/sugar-crystals.jpg`} alt="Şeker kristalleri" label="Geri Kazanım" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Şeker Suda Kaybolur mu?"
      eyebrow="Çözünme Süreci • Fiziksel Değişim"
      title="Şeker Suda Kaybolur mu?"
      tag="Çözünme = Fiziksel Değişim"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch overflow-hidden">
          {/* Sol: Çözünme Gerçek Fotoğrafı */}
          <PhotoCard
            src={`${ASSET_BASE}/sugar-dissolving.jpg`}
            alt="Suya atılan şeker"
            label="1. Şeker Suda Çözünür"
            sublabel="Kristaller su içinde dağılır"
            fit="contain"
            className="col-span-4 border-2 border-sky-200"
          />

          {/* Orta: Mikroskobik Dağılım Modeli */}
          <div className="col-span-4 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[15px] font-bold">
                Mikroskobik Düzey
              </span>
              <Microscope className="w-5 h-5 text-teal-600" />
            </div>

            <svg viewBox="0 0 320 240" className="w-full h-[220px]">
              <rect x="12" y="12" width="296" height="216" rx="14" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2" />
              {/* Su tanecikleri */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <circle
                  key={`w-${i}`}
                  cx={48 + (i % 3) * 105}
                  cy={58 + Math.floor(i / 3) * 110}
                  r="13"
                  fill="#0284C7"
                  opacity="0.35"
                />
              ))}
              {/* Şeker tanecikleri: başta küme, sonra dağılır */}
              {[
                [135, 95, 65, 55],
                [160, 95, 235, 68],
                [185, 95, 115, 165],
                [148, 120, 245, 175],
                [172, 120, 175, 115],
              ].map(([sx, sy, ex, ey], idx) => (
                <circle
                  key={`s-${idx}`}
                  cx={r2(lerp(sx, ex, disperseT))}
                  cy={r2(lerp(sy, ey, disperseT))}
                  r="11"
                  fill="#D97706"
                  stroke="#92400E"
                  strokeWidth="2"
                />
              ))}
            </svg>

            <div className="text-center text-[16px] font-bold text-slate-700">
              {answerShow ? 'Şeker yok olmadı, suyun içinde!' : 'Kristaller gözden kayboluyor...'}
            </div>
          </div>

          {/* Sağ: Buharlaştırma Sonrası Geri Kazanım */}
          <CueReveal visible={recoverShow} className="col-span-4 min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/sugar-crystals.jpg`}
              alt="Buharlaştırma sonrası şeker kristalleri"
              label="2. Kristaller Geri Kazanılır"
              sublabel="Su buharlaşınca şeker kalır"
              className="w-full border-2 border-emerald-300"
            />
          </CueReveal>
        </div>

        {/* Alt Durum / Düşünme Çubuğu */}
        <div className="shrink-0 h-[54px] flex items-center justify-center">
          {questionShow && !answerShow && (
            <div className="flex items-center gap-4">
              <div className="px-5 py-2 rounded-full bg-white border-2 border-amber-400 text-[19px] font-extrabold text-slate-900">
                Peki, şeker gerçekten yok oldu mu?
              </div>
              <ThinkTimerPill active={timerRem > 0.2} remainingSec={timerRem} label="Düşün" />
            </div>
          )}
          {conclusionShow && (
            <div className="px-6 py-2 rounded-full bg-teal-600 text-white text-[19px] font-extrabold shadow-sm">
              Şekerin kimliği değişmedi — Çözünme fiziksel değişimdir!
            </div>
          )}
        </div>
      </div>
    </FkdStage>
  );
}

/** SAHNE 06 — ŞEKİL VE BOYUT DEĞİŞİKLİKLERİ (interface-simulation) */
export function FkdScene06ShapeChanges(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const glassShow = hasReachedCue(props, 'cam bardağın kırıldığını', 0.08);
  const paperShow = hasReachedCue(props, 'kâğıdı yırttığımızda', 0.34);
  const potatoShow = hasReachedCue(props, 'patatesi dilimlediğimizde', 0.5);
  const identityConfirm = hasReachedCue(props, 'cam yine camdır', 0.68);
  const summaryShow = hasReachedCue(props, 'şekil ve boyut değişmiştir', 0.85);

  const activeStep = potatoShow ? 2 : paperShow ? 1 : 0;
  const cursorX = activeStep === 0 ? 230 : activeStep === 1 ? 640 : 1040;

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Şekil ve Boyut Değişiklikleri" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-3 gap-4">
          <PhotoCard src={`${ASSET_BASE}/broken-glass.jpg`} alt="Kırık cam" label="Kırılma" />
          <PhotoCard src={`${ASSET_BASE}/torn-paper.jpg`} alt="Yırtık kâğıt" label="Yırtılma" />
          <PhotoCard src={`${ASSET_BASE}/sliced-potato.jpg`} alt="Dilimlenmiş patates" label="Dilimlenme" />
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Şekil Değişir, Kimlik Değişmez"
      eyebrow="Laboratuvar İncelemesi • Şekil ve Boyut"
      title="Şekil Değişir, Kimlik Değişmez"
      tag="Kesilme • Kırılma • Dilimlenme"
      caption={summaryShow ? 'Yalnızca şekil ve boyut değişti — hepsi fiziksel değişimdir.' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 gap-5 items-stretch">
        <div className={`col-span-4 min-h-0 flex transition-all ${glassShow && activeStep === 0 ? 'ring-4 ring-sky-400 rounded-2xl' : ''}`}>
          <PhotoCard
            src={`${ASSET_BASE}/broken-glass.jpg`}
            alt="Kırılmış cam bardak"
            label="1. Kırılmış Cam"
            sublabel={identityConfirm ? 'Cam yine camdır' : 'Tek parça değil'}
            className="w-full"
          />
        </div>

        <CueReveal visible={paperShow} className={`col-span-4 min-h-0 flex ${activeStep === 1 ? 'ring-4 ring-sky-400 rounded-2xl' : ''}`}>
          <PhotoCard
            src={`${ASSET_BASE}/torn-paper.jpg`}
            alt="Yırtılmış kâğıt"
            label="2. Yırtılmış Kâğıt"
            sublabel={identityConfirm ? 'Kâğıt yine kâğıttır' : 'Boyutu değişti'}
            className="w-full"
          />
        </CueReveal>

        <CueReveal visible={potatoShow} className={`col-span-4 min-h-0 flex ${activeStep === 2 ? 'ring-4 ring-sky-400 rounded-2xl' : ''}`}>
          <PhotoCard
            src={`${ASSET_BASE}/sliced-potato.jpg`}
            alt="Dilimlenmiş patates"
            label="3. Dilimlenmiş Patates"
            sublabel={identityConfirm ? 'Patates yine patatestir' : 'Şekli değişti'}
            className="w-full"
          />
        </CueReveal>

        <StagePointerCursor x={cursorX} y={320} clicking={false} opacity={thumbnail ? 0 : 1} />
      </div>
    </FkdStage>
  );
}

/** SAHNE 07 — FİZİKSEL DEĞİŞİMDE DİKKAT EDİLMESİ GEREKENLER (knowledge-challenge) */
export function FkdScene07Attention(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stateShow = hasReachedCue(props, 'erimesi, buharlaşması', 0.22);
  const dissolveShow = hasReachedCue(props, 'şekerin suda çözünmesi', 0.46);
  const warnShow = hasReachedCue(props, 'Görünüşün değişmesi', 0.66);
  const ruleShow = hasReachedCue(props, 'kimliğinin değişip değişmediğidir', 0.84);

  if (thumbnail) {
    return (
      <FkdStage ariaLabel="Görünüşe değil, kimliğe bak!" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <span className="text-[32px] font-black text-teal-700">Görünüşe Değil, Kimliğe Bak!</span>
        </div>
      </FkdStage>
    );
  }

  return (
    <FkdStage
      ariaLabel="Önemli Bir Ayrıntı"
      eyebrow="Kritik Ölçüt • Kavram Pekiştirme"
      title="Önemli Bir Ayrıntı"
      tag="Görünüşe değil, kimliğe bak!"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-5">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 gap-5 items-stretch">
          <PhotoCard
            src={`${ASSET_BASE}/melting-glacier.jpg`}
            alt="Eriyen buzul"
            label="Hal Değişimleri"
            sublabel={stateShow ? 'Erime ve donma kimliği değiştirmez' : 'Buz → Su'}
            className="col-span-4 border-2 border-sky-200"
          />

          <CueReveal visible={dissolveShow} className="col-span-4 min-h-0 flex">
            <PhotoCard
              src={`${ASSET_BASE}/sugar-dissolving.jpg`}
              alt="Şekerin suda çözünmesi"
              label="Çözünme"
              sublabel="Yeni madde oluşturmaz"
              fit="contain"
              className="w-full border-2 border-teal-200"
            />
          </CueReveal>

          <div className="col-span-4 flex flex-col justify-center gap-4">
            <CueReveal visible={warnShow}>
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 shadow-sm">
                <div className="text-[19px] font-black text-amber-950">Dikkat!</div>
                <p className="text-[17px] font-semibold text-amber-900 mt-1">
                  Görünüşün değişmesi her zaman kimyasal değişim değildir.
                </p>
              </div>
            </CueReveal>

            <CueReveal visible={ruleShow}>
              <div className="rounded-2xl bg-teal-600 text-white p-5 shadow-md">
                <div className="flex items-center gap-2 text-[22px] font-black">
                  <ArrowRight className="w-6 h-6" />
                  <span>Ölçüt: Kimlik Değişti mi?</span>
                </div>
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </FkdStage>
  );
}
