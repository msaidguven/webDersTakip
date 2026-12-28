'use client';

import React from 'react';
import { CheckCircle2, HelpCircle, Ruler } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  MathStage,
  PhotoCard,
  ThinkTimerPill,
  UZ_ASSET,
  UZ_COLORS,
  r2,
} from './shared';
import { ScaleZoomLadderSvg } from './MotionWidgets';

/** SAHNE 01 — Bir Kalemin Uzunluğu Kaç Kilometredir? (knowledge-challenge) */
export function UzunlukScene01(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const kmCue = hasReachedCue(props, 'kilometreyle ölçtüğümüzü', 0.08);
  const smallCue = hasReachedCue(props, 'Çok küçük bir sayı', 0.42);
  const hardCue = hasReachedCue(props, 'okumak ve anlamak kolay olur muydu', 0.52);
  const rulerCue = hasReachedCue(props, 'doğru birim seçmek', 0.78);

  const measureLineP = easeOutCubic(
    cueProgress(props, 'kilometreyle ölçtüğümüzü', 0.08, 0.35, 1.5)
  );
  const rulerSlideP = easeOutCubic(
    cueProgress(props, 'doğru birim seçmek', 0.78, 0.96, 1.4)
  );
  const rulerX = lerp(-240, 0, rulerSlideP);

  return (
    <MathStage
      ariaLabel="Bir kalemin uzunluğu kaç kilometredir açılış sahnesi"
      title="Her Şeyi Aynı Birimle Ölçebilir miyiz?"
      rightTag="Merak Kancası"
      caption={rulerCue ? 'Her nesneye uygun birim! Kalem → cm' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Sol: Gerçek okul kalemi ve ölçüm çizgisi + kayan cetvel */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[13px] font-extrabold text-blue-900">
              Günlük Yaşam Sorusu
            </span>
            <span className="text-[14px] font-bold text-slate-600">
              {rulerCue ? 'Uygun Birim: Santimetre (cm)' : kmCue ? 'Test: Kilometre (km)' : 'Okul Kalemi'}
            </span>
          </div>

          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200/70 overflow-hidden flex flex-col items-center justify-center p-3 gap-3">
            <svg viewBox="0 0 640 210" className="w-full h-[180px] shrink-0">
              {/* Kalem Gövdesi (yatay, gerçekçi vektör) */}
              <g transform="translate(110, 58)">
                {/* Silgi ve metal halka */}
                <rect x="0" y="6" width="28" height="28" rx="5" fill="#F43F5E" stroke="#BE123C" strokeWidth="2" />
                <rect x="26" y="5" width="16" height="30" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
                {/* Ahşap gövde */}
                <rect x="42" y="5" width="320" height="30" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
                <line x1="42" y1="15" x2="362" y2="15" stroke="#D97706" strokeWidth="1.5" />
                <line x1="42" y1="25" x2="362" y2="25" stroke="#D97706" strokeWidth="1.5" />
                {/* Ahşap uç ve grafit */}
                <polygon points="362,5 405,20 362,35" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
                <polygon points="392,15 405,20 392,25" fill="#1E293B" />
              </g>

              {/* Kalemin uçlarına hizalanan ölçüm çizgisi */}
              <g opacity={0.4 + measureLineP * 0.6}>
                <line x1="110" y1="42" x2="110" y2="132" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 4" />
                <line x1="515" y1="42" x2="515" y2="132" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 4" />
                <line
                  x1="110"
                  y1="122"
                  x2={r2(lerp(110, 515, measureLineP))}
                  y2="122"
                  stroke={rulerCue ? '#059669' : '#2563EB'}
                  strokeWidth="3.5"
                />
                <rect
                  x="225"
                  y="134"
                  width="175"
                  height="34"
                  rx="10"
                  fill={rulerCue ? '#D1FAE5' : '#FEF3C7'}
                  stroke={rulerCue ? '#059669' : '#D97706'}
                  strokeWidth="2"
                />
                <text
                  x="312"
                  y="156"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="16"
                  fontWeight="800"
                >
                  {rulerCue ? 'cm ile ölçülür' : smallCue ? '0,000... km' : '? km'}
                </text>
              </g>
            </svg>

            {/* Sahne sonunda soldan sağa kayarak yerleşen gerçek cetvel */}
            {rulerCue && (
              <div
                className="w-full h-[96px] shrink-0 rounded-xl bg-white border border-emerald-300 shadow-sm p-1.5 flex items-center justify-center overflow-hidden"
                style={{ transform: `translateX(${r2(rulerX)}px)` }}
              >
                <img
                  src={UZ_ASSET('school-ruler.jpg')}
                  alt="Standart okul cetveli"
                  className="w-full h-full object-contain"
                />
              </div>
            )}
          </div>
        </div>

        {/* Sağ: Adım adım açılan bilişsel akış */}
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-blue-500/40 shadow-sm p-4">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-blue-800">
              6. Sınıf Matematik
            </div>
            <div className="text-[22px] font-black text-slate-900 mt-1 leading-snug">
              Bir kalemi kilometreyle ölçersek sonuç nasıl görünür?
            </div>
          </div>

          {!smallCue && (
            <ThinkTimerPill
              sceneTime={props.sceneTime}
              durationSec={props.durationSec}
              wordTimings={props.wordTimings}
              targetPhrase="Çok küçük bir sayı"
              fallbackProgress={0.42}
            />
          )}

          <CueReveal visible={smallCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-amber-800 shrink-0" />
              <div>
                <div className="text-[15px] font-black text-amber-950">0,000... km</div>
                <div className="text-[13px] font-semibold text-amber-900">
                  Çok küçük ve okuması zor bir ondalık sayı!
                </div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={hardCue}>
            <div className="rounded-xl bg-slate-100 border border-slate-300 px-4 py-2.5 text-[14px] font-bold text-slate-800">
              Küçük nesneler için büyük birim kullanışsızdır.
            </div>
          </CueReveal>

          <CueReveal visible={rulerCue}>
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-400 px-4 py-3 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <div className="text-[15px] font-black text-emerald-950">
                Kalem için uygun birim: Santimetre (cm)
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 02 — Metre: Temel Uzunluk Birimi (macro-focus) */
export function UzunlukScene02(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const extendP = easeOutCubic(
    cueProgress(props, 'temel aldığımız birim metredir', 0.05, 0.55, 2.2)
  );
  const symbolCue = hasReachedCue(props, 'küçük m harfiyle', 0.28);
  const refCue = hasReachedCue(props, 'Bir metrelik ölçüm çubuğu', 0.65);

  const barW = lerp(110, 480, extendP);

  return (
    <MathStage
      ariaLabel="Metreyi tanıyalım sahnesi"
      title="Metreyi Tanıyalım"
      rightTag="Temel Birim"
      caption={refCue ? 'METRE · Sembolü: m · Referans Uzunluk: 1 m' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Sol: Yatay uzayan 1 metrelik ölçüm çubuğu ve gerçek fotoğraf */}
        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 shrink-0">
            <div className="text-[13px] font-extrabold text-blue-800 uppercase tracking-wider mb-2">
              Ölçüm Çubuğu (Yatay Uzama)
            </div>
            <svg viewBox="0 0 560 110" className="w-full h-[96px]">
              {/* Başlangıç ve bitiş işaretleri */}
              <line x1="40" y1="22" x2="40" y2="85" stroke="#2563EB" strokeWidth="3" />
              <line
                x1={r2(40 + barW)}
                y1="22"
                x2={r2(40 + barW)}
                y2="85"
                stroke="#2563EB"
                strokeWidth="3"
              />
              {/* Metre çubuğu */}
              <rect
                x="40"
                y="34"
                width={r2(barW)}
                height="28"
                rx="4"
                fill="#FDE047"
                stroke="#B45309"
                strokeWidth="2.5"
              />
              {Array.from({ length: 11 }).map((_, i) => {
                const tickX = 40 + (barW * i) / 10;
                return (
                  <line
                    key={i}
                    x1={r2(tickX)}
                    y1="34"
                    x2={r2(tickX)}
                    y2={i % 5 === 0 ? '52' : '45'}
                    stroke="#78350F"
                    strokeWidth={i % 5 === 0 ? '2' : '1.2'}
                  />
                );
              })}
              <text
                x={r2(40 + barW / 2)}
                y="96"
                textAnchor="middle"
                fill="#0F172A"
                fontSize="18"
                fontWeight="900"
              >
                1 metre (1 m)
              </text>
            </svg>
          </div>

          <PhotoCard
            fileName="meter-stick.jpg"
            alt="Gerçek metre çubuğu"
            label="Gerçek Ölçüm Aracı"
            sublabel="1 metrelik referans"
            accentColor={UZ_COLORS.blue}
            imgHeightClass="h-[195px]"
            className="flex-1"
          />
        </div>

        {/* Sağ: Büyük m sembolü ve referans kartı */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white/95 border-2 border-blue-300 shadow-sm p-6 text-center">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-blue-800">
              Temel Uzunluk Birimi
            </div>
            <div className="text-[38px] font-black text-slate-900 mt-1">METRE</div>
          </div>

          <CueReveal visible={symbolCue}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-400 shadow-sm p-6 flex items-center justify-between">
              <div>
                <div className="text-[13px] font-extrabold uppercase tracking-wider text-blue-800">
                  Sembolü
                </div>
                <div className="text-[18px] font-bold text-slate-800 mt-1">
                  Küçük m harfi ile gösterilir
                </div>
              </div>
              <div className="w-[74px] h-[74px] rounded-2xl bg-blue-600 text-white flex items-center justify-center text-[42px] font-black shadow-md">
                m
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={refCue}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 text-[16px] font-bold text-emerald-950">
              Uzunlukları karşılaştırırken kullandığımız temel referanstır.
            </div>
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 03 — Metreden Küçük Birimler (spatial-transformation) */
export function UzunlukScene03(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dmCue = hasReachedCue(props, 'desimetre', 0.34);
  const cmCue = hasReachedCue(props, 'santimetre', 0.40);
  const mmCue = hasReachedCue(props, 'milimetredir', 0.46);
  const rulerCue = hasReachedCue(props, 'kalemimizi santimetreyle', 0.72);

  return (
    <MathStage
      ariaLabel="Metrenin ast katları sahnesi"
      title="Metrenin Ast Katları"
      rightTag="Küçük Birimler"
      caption={mmCue ? 'Desimetre (dm) · Santimetre (cm) · Milimetre (mm)' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Sol: Kademeli yakınlaşan ölçek diyagramı */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[13px] font-extrabold text-sky-900">
              Kademeli Yakınlaşma (1 m → dm → cm → mm)
            </span>
            <Ruler className="w-5 h-5 text-sky-700" />
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center p-1">
            <ScaleZoomLadderSvg
              dmProgress={easeOutCubic(cueProgress(props, 'ast katlarını kullanırız', 0.16, 0.44, 1.8))}
              cmProgress={easeOutCubic(cueProgress(props, 'santimetre', 0.40, 0.62, 1.6))}
              mmProgress={easeOutCubic(cueProgress(props, 'milimetredir', 0.46, 0.72, 1.8))}
            />
          </div>
        </div>

        {/* Sağ: 3 ast kat kartı + gerçek metrik cetvel */}
        <div className="col-span-5 flex flex-col justify-center gap-2.5 min-h-0">
          <CueReveal visible={dmCue}>
            <div className="rounded-xl bg-white/95 border border-sky-300 px-4 py-2.5 flex items-center justify-between">
              <span className="text-[17px] font-black text-slate-900">Desimetre</span>
              <span className="px-3 py-1 rounded-lg bg-sky-100 text-sky-950 font-black text-[16px]">
                dm
              </span>
            </div>
          </CueReveal>

          <CueReveal visible={cmCue}>
            <div className="rounded-xl bg-white/95 border border-blue-300 px-4 py-2.5 flex items-center justify-between">
              <span className="text-[17px] font-black text-slate-900">Santimetre</span>
              <span className="px-3 py-1 rounded-lg bg-blue-100 text-blue-950 font-black text-[16px]">
                cm
              </span>
            </div>
          </CueReveal>

          <CueReveal visible={mmCue}>
            <div className="rounded-xl bg-white/95 border border-emerald-300 px-4 py-2.5 flex items-center justify-between">
              <span className="text-[17px] font-black text-slate-900">Milimetre</span>
              <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-950 font-black text-[16px]">
                mm
              </span>
            </div>
          </CueReveal>

          <CueReveal visible={rulerCue}>
            <PhotoCard
              fileName="metric-ruler.jpg"
              alt="Santimetre ve milimetre bölmeli gerçek metrik cetvel"
              label="Gerçek Cetvel (cm & mm)"
              accentColor={UZ_COLORS.emerald}
              imgHeightClass="h-[145px]"
            />
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}

/** SAHNE 04 — Metreden Büyük Birimler (data-visualization) */
export function UzunlukScene04(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const zoomOutCue = hasReachedCue(props, 'daha büyük birimlere ihtiyaç duyarız', 0.16);
  const damCue = hasReachedCue(props, 'dekametre', 0.42);
  const hmCue = hasReachedCue(props, 'hektometre', 0.48);
  const kmCue = hasReachedCue(props, 'kilometredir', 0.54);
  const signCue = hasReachedCue(props, 'şehirler arasındaki mesafeleri', 0.74);

  const scaleP = easeOutCubic(
    cueProgress(props, 'daha büyük birimlere ihtiyaç duyarız', 0.16, 0.75, 2.5)
  );
  const rulerScale = lerp(1.0, 0.48, scaleP);

  return (
    <MathStage
      ariaLabel="Metrenin üst katları sahnesi"
      title="Metrenin Üst Katları"
      rightTag="Büyük Mesafeler"
      caption={kmCue ? 'Dekametre (dam) · Hektometre (hm) · Kilometre (km)' : undefined}
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Sol: Küçük cetvelden geniş arazi ölçeğine açılma */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm p-4 flex flex-col min-h-0 overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[13px] font-extrabold text-amber-900">
              Ölçek Büyümesi
            </span>
            <span className="text-[13px] font-bold text-slate-600">
              {zoomOutCue ? 'Okul Bahçesi → Şehirler Arası Yol' : 'Okul Cetveli'}
            </span>
          </div>

          <div className="flex-1 min-h-0 flex flex-col justify-between gap-3">
            {/* Küçülen cetvel görseli */}
            <div className="h-[110px] rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden p-2">
              <img
                src={UZ_ASSET('school-ruler.jpg')}
                alt="Okul cetveli"
                className="h-full object-contain transition-transform duration-300"
                style={{ transform: `scale(${r2(rulerScale)})` }}
              />
            </div>

            {/* Ölçek çubukları: 10 m, 100 m, 1000 m */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="w-16 text-[15px] font-black text-amber-900">1 dam</span>
                <div
                  className="h-7 rounded-lg bg-amber-200 border border-amber-400 flex items-center px-3 text-[13px] font-extrabold text-amber-950 transition-all duration-500"
                  style={{ width: damCue ? '35%' : '15%' }}
                >
                  10 m
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-16 text-[15px] font-black text-orange-900">1 hm</span>
                <div
                  className="h-7 rounded-lg bg-orange-200 border border-orange-400 flex items-center px-3 text-[13px] font-extrabold text-orange-950 transition-all duration-500"
                  style={{ width: hmCue ? '62%' : '15%' }}
                >
                  100 m
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-16 text-[15px] font-black text-blue-900">1 km</span>
                <div
                  className="h-7 rounded-lg bg-blue-600 border border-blue-700 flex items-center px-3 text-[13px] font-extrabold text-white transition-all duration-500"
                  style={{ width: kmCue ? '100%' : '15%' }}
                >
                  1000 m
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sağ: dam, hm, km etiketleri ve gerçek kilometre tabelası */}
        <div className="col-span-5 flex flex-col justify-center gap-2.5 min-h-0">
          <CueReveal visible={damCue}>
            <div className="rounded-xl bg-white/95 border border-amber-300 px-4 py-2 flex items-center justify-between">
              <span className="text-[16px] font-black text-slate-900">Dekametre</span>
              <span className="px-3 py-0.5 rounded-lg bg-amber-100 text-amber-950 font-black text-[15px]">
                dam
              </span>
            </div>
          </CueReveal>

          <CueReveal visible={hmCue}>
            <div className="rounded-xl bg-white/95 border border-orange-300 px-4 py-2 flex items-center justify-between">
              <span className="text-[16px] font-black text-slate-900">Hektometre</span>
              <span className="px-3 py-0.5 rounded-lg bg-orange-100 text-orange-950 font-black text-[15px]">
                hm
              </span>
            </div>
          </CueReveal>

          <CueReveal visible={kmCue}>
            <div className="rounded-xl bg-white/95 border border-blue-400 px-4 py-2 flex items-center justify-between">
              <span className="text-[16px] font-black text-slate-900">Kilometre</span>
              <span className="px-3 py-0.5 rounded-lg bg-blue-600 text-white font-black text-[15px]">
                km
              </span>
            </div>
          </CueReveal>

          <CueReveal visible={signCue}>
            <PhotoCard
              fileName="road-distance-sign.jpg"
              alt="Kilometre yol mesafe tabelası"
              label="Gerçek Kilometre Tabelası"
              accentColor={UZ_COLORS.blue}
              imgHeightClass="h-[165px]"
            />
          </CueReveal>
        </div>
      </div>
    </MathStage>
  );
}
