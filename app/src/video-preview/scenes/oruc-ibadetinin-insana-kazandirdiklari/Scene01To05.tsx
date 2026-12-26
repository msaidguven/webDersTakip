'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, HeartHandshake, PackageCheck, Sparkles, Utensils } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  hasReachedCue,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, ORUC_COLORS, r2, ThinkTimerPill, useSceneSfx } from './shared';

/** SAHNE 01 — AÇILIŞ: BİR GÜNLÜK AÇLIK BİZE NE ÖĞRETİR? (before-after + Cold Open) */
export function OrucScene01Acilis(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'beklediğini düşün', fallbackProgress: 0.22 },
    { phrase: 'sadece sabretmeyi mi', fallbackProgress: 0.48 },
    { phrase: 'kendini daha iyi tanımanı', fallbackProgress: 0.74 },
  ]);

  const pushInT = easeInOutCubic(cueProgress(props, 'beklediğini düşün', 0.05, 0.42, 0.85));
  const reflectT = easeInOutCubic(cueProgress(props, 'sadece sabretmeyi mi', 0.4, 0.7, 0.85));
  const pullBackT = easeInOutCubic(cueProgress(props, 'kendini daha iyi tanımanı', 0.72, 0.96, 0.85));

  const titleBandT = easeOutCubic(segment(progress, 0.56, 0.78));
  useSceneSfx(stage >= 2, props.isPlaying, 'whoosh', 0.2);

  // Camera scale: push into water glass, then pull back smoothly for Scene 02
  const camScale = lerp(1.02, 1.18, pushInT) - pullBackT * 0.14;
  const clipRadius = lerp(0, 100, reflectT);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Oruç İbadetinin İnsana Kazandırdıkları" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-200 bg-white">
          <img
            src={`${ASSET_BASE}/iftar-hurma-su.jpg`}
            alt="Hurma ve su ile iftar"
            className="w-full h-full object-cover"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bir Günlük Açlık Bize Ne Öğretir"
      eyebrow="6. Sınıf • Din Kültürü ve Ahlak Bilgisi"
      title="Bir Günlük Açlık Bize Ne Öğretir?"
      rightTag="DKAB.6.2.3 • 14. Hafta"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] rounded-2xl overflow-hidden border border-amber-300/80 shadow-lg bg-white">
        {/* Layer 1: Base close-up of dates and water (visible at t=0!) */}
        <div
          className="absolute inset-0"
          style={{
            transform: `scale(${r2(camScale)})`,
            transformOrigin: '48% 58%',
          }}
        >
          <img
            src={`${ASSET_BASE}/iftar-hurma-su.jpg`}
            alt="İftar için hurma ve su"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
        </div>

        {/* Layer 2: Water reflection reveal transitioning into full iftar table */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: `circle(${r2(clipRadius)}% at 50% 54%)`,
            opacity: clamp01(0.15 + reflectT * 0.85),
          }}
        >
          <img
            src={`${ASSET_BASE}/iftar-sofrasi-turkiye.jpg`}
            alt="Paylaşılmayı bekleyen iftar sofrası"
            className="w-full h-full object-cover"
            style={{ transform: `scale(${r2(lerp(1.12, 1.0, pullBackT))})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
        </div>

        {/* Top-left curiosity pill visible from t=0 */}
        <div className="absolute top-5 left-5 px-4 py-2 rounded-full bg-white/95 border border-amber-300 shadow-md flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-700" />
          <span className="text-[18px] font-bold text-slate-900">
            {reflectT < 0.4 ? 'Sabırla Bekleyiş' : 'Paylaşım ve Farkındalık'}
          </span>
        </div>

        {/* Lower-third title band */}
        <div
          className="absolute left-6 right-6 bottom-6 rounded-2xl bg-white/95 border-l-4 border-teal-700 px-6 py-4 shadow-xl flex items-center justify-between"
          style={{
            transform: `translateY(${r2(lerp(24, 0, titleBandT))}px)`,
            opacity: clamp01(0.88 + titleBandT * 0.12),
          }}
        >
          <div>
            <div className="text-[14px] font-extrabold uppercase tracking-[0.14em] text-teal-800">
              Ünite: Ramazan ve Oruç
            </div>
            <div className="text-[30px] font-black text-slate-900 leading-tight">
              Oruç İbadetinin İnsana Kazandırdıkları
            </div>
          </div>
          <div className="px-4 py-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-[18px] font-extrabold shrink-0">
            6. Sınıf • DKAB
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 — ORUÇ VE TOPLUMSAL DAYANIŞMA (spatial-transformation) */
export function OrucScene02ToplumsalDayanisma(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'bir ibadet değildir', fallbackProgress: 0.18 },
    { phrase: 'daha fazla destek olur', fallbackProgress: 0.42 },
    { phrase: 'sevgi bağları güçlenir', fallbackProgress: 0.68 },
    { phrase: 'yardımlaşma ve dayanışma gelişir', fallbackProgress: 0.86 },
  ]);

  const pullBackT = easeInOutCubic(cueProgress(props, 'bir ibadet değildir', 0.12, 0.44, 0.9));
  const satellitesT = easeOutBack(cueProgress(props, 'daha fazla destek olur', 0.36, 0.66, 0.9));
  const linksT = easeInOutCubic(cueProgress(props, 'sevgi bağları güçlenir', 0.6, 0.88, 0.9));
  const uniteT = easeOutCubic(cueProgress(props, 'yardımlaşma ve dayanışma gelişir', 0.8, 0.96, 0.8));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Oruç ve Toplumsal Dayanışma" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/toplu-iftar-turkiye.jpg`} alt="Toplu iftar" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  // Center table shrinks smoothly from wide to center node as satellite tables appear
  const centerScale = lerp(1.12, 0.86, pullBackT);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Oruç ve Toplumsal Dayanışma"
      eyebrow="Toplumsal Kazanım"
      title="Oruç ve Toplumsal Dayanışma"
      rightTag="Toplumsal dayanışma"
      caption={uniteT > 0.3 ? 'Paylaşılan sofralar toplumdaki sevgi ve dayanışma bağlarını güçlendirir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[154px]">
        {/* SVG Connection Network behind/between tables */}
        <svg viewBox="0 0 1168 438" className="absolute inset-0 w-full h-full pointer-events-none z-10">
          {/* Left to Center arc */}
          <path
            d="M 290 215 Q 430 105 584 215"
            fill="none"
            stroke={ORUC_COLORS.teal}
            strokeWidth="4"
            strokeDasharray="360"
            strokeDashoffset={r2(360 * (1 - linksT))}
            strokeLinecap="round"
          />
          {/* Right to Center arc */}
          <path
            d="M 878 215 Q 738 105 584 215"
            fill="none"
            stroke={ORUC_COLORS.goldBright}
            strokeWidth="4"
            strokeDasharray="360"
            strokeDashoffset={r2(360 * (1 - linksT))}
            strokeLinecap="round"
          />
          {/* Bottom uniting arc */}
          <path
            d="M 240 340 Q 584 420 928 340"
            fill="none"
            stroke={ORUC_COLORS.navy}
            strokeWidth="3.5"
            strokeDasharray="760"
            strokeDashoffset={r2(760 * (1 - uniteT))}
            strokeLinecap="round"
          />
          {linksT > 0.4 && (
            <circle cx="584" cy="215" r={r2(10 + uniteT * 6)} fill={ORUC_COLORS.goldBright} opacity="0.9" />
          )}
        </svg>

        {/* Left Satellite Table */}
        <div
          className="absolute left-0 top-[44px] w-[320px] rounded-2xl bg-white border-2 border-teal-600/80 shadow-md overflow-hidden min-h-0"
          style={{
            transform: `translateX(${r2(lerp(80, 0, satellitesT))}px) scale(${r2(lerp(0.85, 1, satellitesT))})`,
            opacity: clamp01(0.76 + satellitesT * 0.24),
          }}
        >
          <div className="h-[190px] w-full shrink-0 overflow-hidden">
            <img
              src={`${ASSET_BASE}/komsu-paylasimi.jpg`}
              alt="Komşularla paylaşılan yemek"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-4 py-2.5 bg-teal-50 text-teal-950 text-[18px] font-bold text-center">
            Komşu Sofraları
          </div>
        </div>

        {/* Center Hero Table (visible at t=0!) */}
        <div
          className="absolute left-[384px] top-[16px] w-[400px] rounded-2xl bg-white border-2 border-amber-600 shadow-xl overflow-hidden min-h-0 z-20"
          style={{
            transform: `scale(${r2(centerScale)})`,
          }}
        >
          <div className="h-[240px] w-full shrink-0 overflow-hidden">
            <img
              src={`${ASSET_BASE}/iftar-sofrasi-turkiye.jpg`}
              alt="İftar sofrası"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-4 py-3 bg-white text-slate-900 text-[20px] font-black text-center flex items-center justify-center gap-2">
            <HeartHandshake className="w-5 h-5 text-amber-700" />
            <span>Toplumsal dayanışma</span>
          </div>
        </div>

        {/* Right Satellite Table */}
        <div
          className="absolute right-0 top-[44px] w-[320px] rounded-2xl bg-white border-2 border-amber-600/80 shadow-md overflow-hidden min-h-0"
          style={{
            transform: `translateX(${r2(lerp(-80, 0, satellitesT))}px) scale(${r2(lerp(0.85, 1, satellitesT))})`,
            opacity: clamp01(0.76 + satellitesT * 0.24),
          }}
        >
          <div className="h-[190px] w-full shrink-0 overflow-hidden">
            <img
              src={`${ASSET_BASE}/toplu-iftar-sofrasi.jpg`}
              alt="Birlikte yapılan iftar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-4 py-2.5 bg-amber-50 text-amber-950 text-[18px] font-bold text-center">
            İhtiyaç Sahiplerini Gözetme
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 — İFTAR, FİTRE VE SADAKA (process-flow) */
export function OrucScene03IftarFitreSadaka(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'iftara davet eder', fallbackProgress: 0.16 },
    { phrase: 'fitre ve sadaka verir', fallbackProgress: 0.42 },
    { phrase: 'sevgi, güven ve kardeşlik', fallbackProgress: 0.68 },
    { phrase: 'yardımlaşma duygusunu artırır', fallbackProgress: 0.86 },
  ]);

  const flow1T = easeInOutCubic(cueProgress(props, 'iftara davet eder', 0.1, 0.38, 0.8));
  const flow2T = easeInOutCubic(cueProgress(props, 'fitre ve sadaka verir', 0.36, 0.64, 0.8));
  const cycleT = easeInOutCubic(cueProgress(props, 'sevgi, güven ve kardeşlik', 0.62, 0.9, 0.9));

  useSceneSfx(stage >= 1, props.isPlaying, 'tick', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İftar, Fitre ve Sadaka" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-200 bg-white">
          <img src={`${ASSET_BASE}/ramazan-erzak-kolisi.jpg`} alt="Ramazan yardımı" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İftar, Fitre ve Sadaka"
      eyebrow="Paylaşım Akışı"
      title="İftar • Fitre • Sadaka"
      rightTag="DKAB.6.2.3.a"
      caption={cycleT > 0.3 ? 'Maddi yardımın ötesinde sevgi, güven ve kardeşlik bağlarını güçlendirir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px]">
        {/* Animated SVG Flow Arrows between 3 real photo stages */}
        <svg viewBox="0 0 1168 430" className="absolute inset-0 w-full h-full pointer-events-none z-20">
          {/* Arrow 1: Stage 1 -> Stage 2 */}
          <path
            d="M 335 170 C 375 110, 405 110, 430 170"
            fill="none"
            stroke={ORUC_COLORS.teal}
            strokeWidth="5"
            strokeDasharray="150"
            strokeDashoffset={r2(150 * (1 - flow1T))}
            strokeLinecap="round"
          />
          {/* Traveling plate token on Flow 1 */}
          {flow1T > 0.05 && flow1T < 0.98 && (
            <circle
              cx={r2(lerp(335, 430, flow1T))}
              cy={r2(170 - Number(Math.sin(flow1T * Math.PI).toFixed(2)) * 45)}
              r="11"
              fill={ORUC_COLORS.goldBright}
              stroke="#FFFFFF"
              strokeWidth="3"
            />
          )}

          {/* Arrow 2: Stage 2 -> Stage 3 */}
          <path
            d="M 738 170 C 775 110, 805 110, 832 170"
            fill="none"
            stroke={ORUC_COLORS.goldBright}
            strokeWidth="5"
            strokeDasharray="150"
            strokeDashoffset={r2(150 * (1 - flow2T))}
            strokeLinecap="round"
          />
          {flow2T > 0.05 && flow2T < 0.98 && (
            <circle
              cx={r2(lerp(738, 832, flow2T))}
              cy={r2(170 - Number(Math.sin(flow2T * Math.PI).toFixed(2)) * 45)}
              r="11"
              fill={ORUC_COLORS.teal}
              stroke="#FFFFFF"
              strokeWidth="3"
            />
          )}

          {/* Return continuity loop along bottom */}
          <path
            d="M 990 345 Q 584 415 178 345"
            fill="none"
            stroke={ORUC_COLORS.navy}
            strokeWidth="3.5"
            strokeDasharray="860"
            strokeDashoffset={r2(860 * (1 - cycleT))}
            strokeLinecap="round"
          />
        </svg>

        <div className="grid grid-cols-3 gap-[72px] h-[335px] min-h-0 overflow-hidden">
          {/* Node 1: İftar Daveti */}
          <div className="rounded-2xl bg-white border-2 border-teal-700 shadow-lg overflow-hidden flex flex-col min-h-0">
            <div className="h-[225px] w-full shrink-0 overflow-hidden">
              <img
                src={`${ASSET_BASE}/komsu-paylasimi.jpg`}
                alt="Komşuyu iftara davet"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 bg-teal-50 flex-1 flex items-center justify-center gap-2 text-teal-950 font-black text-[20px]">
              <Utensils className="w-5 h-5 text-teal-700" />
              <span>1. İftar Daveti</span>
            </div>
          </div>

          {/* Node 2: Fitre & Gıda Kolisi */}
          <div
            className="rounded-2xl bg-white border-2 shadow-lg overflow-hidden flex flex-col min-h-0"
            style={{
              borderColor: flow1T > 0.5 ? ORUC_COLORS.goldBright : ORUC_COLORS.border,
            }}
          >
            <div className="h-[225px] w-full shrink-0 overflow-hidden">
              <img
                src={`${ASSET_BASE}/gida-yardimi-kolisi.jpg`}
                alt="Gıda kolisi yardımı"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 bg-amber-50 flex-1 flex items-center justify-center gap-2 text-amber-950 font-black text-[20px]">
              <PackageCheck className="w-5 h-5 text-amber-700" />
              <span>2. Fitre ve Erzak</span>
            </div>
          </div>

          {/* Node 3: Sadaka & Kardeşlik */}
          <div
            className="rounded-2xl bg-white border-2 shadow-lg overflow-hidden flex flex-col min-h-0"
            style={{
              borderColor: flow2T > 0.5 ? ORUC_COLORS.teal : ORUC_COLORS.border,
            }}
          >
            <div className="h-[225px] w-full shrink-0 overflow-hidden">
              <img
                src={`${ASSET_BASE}/ramazan-erzak-kolisi.jpg`}
                alt="Sadaka ve ihtiyaç sahibine ulaşım"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 bg-emerald-50 flex-1 flex items-center justify-center gap-2 text-emerald-950 font-black text-[20px]">
              <HeartHandshake className="w-5 h-5 text-emerald-700" />
              <span>3. Sadaka ve Güven</span>
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 — EMPATİ: AÇ OLANI ANLAMAK (before-after) */
export function OrucScene04Empati(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'yaşadığı güçlüğü daha iyi anlayabilir', fallbackProgress: 0.25 },
    { phrase: 'empati denir', fallbackProgress: 0.5 },
    { phrase: 'ihtiyaçlarını fark eder', fallbackProgress: 0.72 },
    { phrase: 'daha duyarlı davranmayı öğrenir', fallbackProgress: 0.88 },
  ]);

  const convergeT = easeInOutCubic(cueProgress(props, 'yaşadığı güçlüğü daha iyi anlayabilir', 0.16, 0.48, 0.9));
  const mergeT = easeOutCubic(cueProgress(props, 'empati denir', 0.46, 0.76, 0.9));
  const finalT = easeOutCubic(cueProgress(props, 'daha duyarlı davranmayı öğrenir', 0.78, 0.95, 0.8));

  useSceneSfx(stage >= 2, props.isPlaying, 'impact', 0.22);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Empati: Aç Olanı Anlamak" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white flex items-center justify-center">
          <div className="text-[36px] font-black text-slate-900">Empati</div>
        </div>
      </VideoStageFrame>
    );
  }

  const leftSlide = lerp(0, 145, convergeT);
  const rightSlide = lerp(0, -145, convergeT);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Empati: Aç Olanı Anlamak"
      eyebrow="Duyarlılık ve Anlayış"
      title="Empati: Aç Olanı Anlamak"
      rightTag="DKAB.6.2.3.a"
      caption="Empati = Kendini başkasının yerine koymak"
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px]">
        {/* Left Panel: Dolu Sofra */}
        <div
          className="absolute left-[20px] top-[20px] w-[420px] h-[340px] rounded-2xl bg-white border-2 border-amber-500 shadow-lg overflow-hidden flex flex-col min-h-0"
          style={{
            transform: `translateX(${r2(leftSlide)}px)`,
            opacity: clamp01(1 - mergeT * 0.75),
          }}
        >
          <div className="h-[260px] w-full shrink-0 overflow-hidden">
            <img
              src={`${ASSET_BASE}/iftar-sofrasi-turkiye.jpg`}
              alt="Dolu iftar sofrası"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 flex items-center justify-center bg-amber-50 text-amber-950 text-[20px] font-extrabold">
            Dolu Sofra
          </div>
        </div>

        {/* Right Panel: Boş Yemek Tabağı (SVG/CSS geometric representation) */}
        <div
          className="absolute right-[20px] top-[20px] w-[420px] h-[340px] rounded-2xl bg-white border-2 border-slate-400 shadow-lg overflow-hidden flex flex-col min-h-0"
          style={{
            transform: `translateX(${r2(rightSlide)}px)`,
            opacity: clamp01(1 - mergeT * 0.75),
          }}
        >
          <div className="h-[260px] w-full shrink-0 bg-slate-100 flex items-center justify-center">
            <svg viewBox="0 0 220 220" className="w-[200px] h-[200px]">
              <circle cx="110" cy="110" r="88" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="6" />
              <circle cx="110" cy="110" r="60" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 6" />
            </svg>
          </div>
          <div className="flex-1 flex items-center justify-center bg-slate-100 text-slate-900 text-[20px] font-extrabold">
            Boş Yemek Tabağı
          </div>
        </div>

        {/* Center Merged Shared Table (emerges as left & right converge) */}
        <div
          className="absolute left-[224px] top-[8px] w-[720px] h-[368px] rounded-2xl bg-white border-2 border-teal-700 shadow-2xl overflow-hidden flex flex-col min-h-0 z-20"
          style={{
            transform: `scale(${r2(lerp(0.86, 1, mergeT))})`,
            opacity: clamp01(mergeT),
            pointerEvents: 'none',
          }}
        >
          <div className="h-[270px] w-full shrink-0 overflow-hidden">
            <img
              src={`${ASSET_BASE}/toplu-iftar-turkiye.jpg`}
              alt="Ortak paylaşım sofrası"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 px-6 bg-teal-50 flex items-center justify-between">
            <span className="text-[22px] font-black text-teal-950">Ortak Paylaşım Sofrası</span>
            <span
              className="px-4 py-1.5 rounded-full bg-teal-700 text-white text-[18px] font-bold"
              style={{ opacity: clamp01(0.6 + finalT * 0.4) }}
            >
              Kibir ve Bencillikten Uzaklaşma
            </span>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 — DÜŞÜN: GÜNLÜK HAYATTA DAYANIŞMA (knowledge-challenge, 4s pause) */
export function OrucScene05DusunDayanisma(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'birkaç saniye düşün', fallbackProgress: 0.34 },
    { phrase: 'Örneğin komşuların birbirini', fallbackProgress: 0.57 },
    { phrase: 'erzak kolileri ve fitre', fallbackProgress: 0.78 },
  ]);

  const thinkActive = hasReachedCue(props, 'birkaç saniye düşün', 0.34);
  const example1T = easeOutCubic(cueProgress(props, 'Örneğin komşuların birbirini', 0.57, 0.76, 0.8));
  const example2T = easeOutCubic(cueProgress(props, 'erzak kolileri ve fitre', 0.78, 0.95, 0.8));
  const showExamples = hasReachedCue(props, 'Örneğin komşuların birbirini', 0.57);

  // 4-second countdown estimate between 0.34 and 0.57
  const thinkP = segment(progress, 0.34, 0.57);
  const secondsLeft = Math.max(1, Math.ceil(4 * (1 - thinkP)));

  useSceneSfx(showExamples, props.isPlaying, 'victory', 0.22);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Günlük Hayatta Dayanışma" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/toplu-iftar-turkiye.jpg`} alt="Mahalle iftarı" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  // Subtle moving scan beam over community photo during question phase
  const scanX = lerp(-15, 115, (progress * 1.4) % 1);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Düşün: Günlük Hayatta Dayanışma"
      eyebrow="Düşün ve Örnek Üret"
      title="Senin çevrende hangi dayanışma örnekleri var?"
      rightTag="DKAB.6.2.3.b"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col gap-4">
        {/* Question Visual Area (visible at t=0, transitions to 2 examples after 4s pause) */}
        {!showExamples ? (
          <div className="relative h-[370px] rounded-2xl overflow-hidden border-2 border-teal-700/80 shadow-lg bg-white">
            <img
              src={`${ASSET_BASE}/toplu-iftar-turkiye.jpg`}
              alt="Mahalle iftarı"
              className="w-full h-full object-cover"
            />
            {/* Moving highlight spotlight */}
            <div
              className="absolute inset-y-0 w-[180px] pointer-events-none"
              style={{
                left: `${r2(scanX)}%`,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.32), transparent)',
              }}
            />
            <div className="absolute bottom-4 left-4 right-4 px-5 py-3 rounded-xl bg-white/95 border border-slate-200 shadow flex items-center justify-between">
              <span className="text-[20px] font-bold text-slate-900">
                Çevrendeki bir Ramazan dayanışması örneği düşün...
              </span>
              <ArrowRight className="w-5 h-5 text-teal-700 shrink-0" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 h-[370px] min-h-0 overflow-hidden">
            <div
              className="rounded-2xl bg-white border-2 border-teal-700 shadow-lg overflow-hidden flex flex-col min-h-0"
              style={{
                transform: `translateY(${r2(lerp(18, 0, example1T))}px)`,
                opacity: clamp01(example1T),
              }}
            >
              <div className="h-[265px] w-full shrink-0 overflow-hidden">
                <img
                  src={`${ASSET_BASE}/komsu-paylasimi.jpg`}
                  alt="Komşuyu iftara davet"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 px-5 bg-teal-50 flex items-center gap-3 text-teal-950 font-black text-[20px]">
                <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0" />
                <span>Komşuları iftar sofralarına davet etmek</span>
              </div>
            </div>

            <div
              className="rounded-2xl bg-white border-2 border-amber-600 shadow-lg overflow-hidden flex flex-col min-h-0"
              style={{
                transform: `translateY(${r2(lerp(18, 0, example2T))}px)`,
                opacity: clamp01(example2T),
              }}
            >
              <div className="h-[265px] w-full shrink-0 overflow-hidden">
                <img
                  src={`${ASSET_BASE}/ramazan-erzak-kolisi.jpg`}
                  alt="Erzak kolisi ve fitre"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 px-5 bg-amber-50 flex items-center gap-3 text-amber-950 font-black text-[20px]">
                <CheckCircle2 className="w-6 h-6 text-amber-700 shrink-0" />
                <span>İhtiyaç sahiplerine erzak ve fitre ulaştırmak</span>
              </div>
            </div>
          </div>
        )}

        {/* ThinkTimer positioned cleanly below visual area and above y >= 635 subtitle zone */}
        <div className="h-[60px] flex items-center justify-center">
          {thinkActive && !showExamples ? (
            <ThinkTimerPill label="Düşünme Süresi" secondsLeft={secondsLeft} progress={thinkP} />
          ) : (
            <div className="px-5 py-2 rounded-full bg-white/95 border border-slate-200 text-[18px] font-bold text-slate-700 shadow-sm">
              {stage === 0 ? 'Gözlemlerini hatırla' : 'Dayanışma örnekleri paylaşıldı'}
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}
