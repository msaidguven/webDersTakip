'use client';

import React from 'react';
import { Activity, CheckCircle2, Clock, ShieldCheck, SlidersHorizontal, Sparkles, XCircle } from 'lucide-react';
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

/** SAHNE 06 — AHLAKİ GELİŞİM VE İRADE (macro-focus) */
export function OrucScene06IradeyiEgitmek(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'temel isteklerini belirli bir süre sınırlar', fallbackProgress: 0.18 },
    { phrase: 'beklemeyi öğrenir', fallbackProgress: 0.44 },
    { phrase: 'davranışlarını kontrol edebilme', fallbackProgress: 0.68 },
    { phrase: 'öz denetim denir', fallbackProgress: 0.86 },
  ]);

  const focusT = easeInOutCubic(cueProgress(props, 'temel isteklerini belirli bir süre sınırlar', 0.08, 0.4, 0.85));
  const waitT = easeInOutCubic(cueProgress(props, 'beklemeyi öğrenir', 0.38, 0.66, 0.85));
  const lockT = easeOutBack(cueProgress(props, 'davranışlarını kontrol edebilme', 0.64, 0.88, 0.85));
  const finalT = easeOutCubic(cueProgress(props, 'öz denetim denir', 0.82, 0.96, 0.8));

  useSceneSfx(stage >= 2, props.isPlaying, 'tick', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ahlaki Gelişim ve İrade" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white flex items-center justify-center">
          <div className="text-[34px] font-black text-slate-900">Öz Denetim</div>
        </div>
      </VideoStageFrame>
    );
  }

  const clockAngle = lerp(0, 270, waitT);
  const dialAngle = lerp(-60, 0, lockT);
  const macroScale = lerp(1.0, 1.14, focusT);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ahlaki Gelişim ve İrade"
      eyebrow="İrade Eğitimi"
      title="Ahlaki Gelişim ve İrade"
      rightTag="DKAB.6.2.3.a"
      caption="Öz denetim = Kendini kontrol edebilmek"
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-12 gap-8 items-center min-h-0 overflow-hidden">
        {/* Left: Macro focus on water & dates */}
        <div className="col-span-6 h-[360px] rounded-2xl bg-white border-2 border-amber-500 shadow-lg overflow-hidden flex flex-col min-h-0">
          <div className="h-[285px] w-full shrink-0 overflow-hidden">
            <img
              src={`${ASSET_BASE}/iftar-hurma-su.jpg`}
              alt="Su ve hurma"
              className="w-full h-full object-cover"
              style={{ transform: `scale(${r2(macroScale)})`, transformOrigin: '50% 55%' }}
            />
          </div>
          <div className="flex-1 px-5 bg-amber-50 flex items-center justify-between text-amber-950 font-black text-[20px]">
            <span>Temel İstekleri Sınırlamak</span>
            <Clock className="w-6 h-6 text-amber-700" />
          </div>
        </div>

        {/* Right: Time indicator transforming into Willpower Control Mechanism */}
        <div className="col-span-6 h-[360px] rounded-2xl bg-white border-2 border-teal-700 shadow-lg p-6 flex flex-col items-center justify-between">
          <div className="text-[20px] font-extrabold text-slate-900">
            İrade Kontrol Mekanizması
          </div>

          <svg viewBox="0 0 320 210" className="w-[310px] h-[205px]">
            {/* Outer Dial Arc */}
            <path
              d="M 50 170 A 110 110 0 0 1 270 170"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="18"
              strokeLinecap="round"
            />
            {/* Active Progress Arc */}
            <path
              d="M 50 170 A 110 110 0 0 1 270 170"
              fill="none"
              stroke={lockT > 0.5 ? ORUC_COLORS.teal : ORUC_COLORS.goldBright}
              strokeWidth="18"
              strokeLinecap="round"
              strokeDasharray="346"
              strokeDashoffset={r2(346 * (1 - clamp01(waitT * 0.65 + lockT * 0.35)))}
            />
            {/* Clock hand / Balance needle */}
            <g transform={`translate(160, 165) rotate(${r2(lockT > 0.1 ? dialAngle : clockAngle * 0.25 - 70)})`}>
              <line x1="0" y1="0" x2="0" y2="-86" stroke={ORUC_COLORS.navy} strokeWidth="6" strokeLinecap="round" />
              <circle cx="0" cy="0" r="12" fill={ORUC_COLORS.teal} />
            </g>
            {/* Labels */}
            <text x="52" y="198" textAnchor="middle" fill={ORUC_COLORS.muted} fontSize="18" fontWeight="700">
              İstek
            </text>
            <text x="160" y="34" textAnchor="middle" fill={ORUC_COLORS.teal} fontSize="19" fontWeight="900">
              Denge &amp; Kontrol
            </text>
            <text x="268" y="198" textAnchor="middle" fill={ORUC_COLORS.muted} fontSize="18" fontWeight="700">
              Vakit
            </text>
          </svg>

          <div
            className="px-5 py-2 rounded-full font-black text-[20px] flex items-center gap-2 transition-colors"
            style={{
              backgroundColor: finalT > 0.3 ? ORUC_COLORS.tealSoft : ORUC_COLORS.surfaceSoft,
              color: ORUC_COLORS.teal,
              border: `2px solid ${ORUC_COLORS.teal}`,
            }}
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Öz Denetim</span>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07 — SABIR VE İSTEKLERİ ERTELEMEK (data-visualization) */
export function OrucScene07SabirVeErteleme(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'bekleyebilme gücüdür', fallbackProgress: 0.2 },
    { phrase: 'belirli bir vakte kadar erteler', fallbackProgress: 0.5 },
    { phrase: 'iradesini güçlendirerek', fallbackProgress: 0.8 },
  ]);

  const axisT = easeOutCubic(cueProgress(props, 'bekleyebilme gücüdür', 0.06, 0.35, 0.85));
  const travelT = easeInOutCubic(cueProgress(props, 'belirli bir vakte kadar erteler', 0.34, 0.72, 0.9));
  const curveT = easeInOutCubic(cueProgress(props, 'iradesini güçlendirerek', 0.66, 0.95, 0.9));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Sabır ve İstekleri Ertelemek" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-slate-900">Sabır Zaman Çizelgesi</div>
        </div>
      </VideoStageFrame>
    );
  }

  const markerX = lerp(170, 960, travelT);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Sabır ve İstekleri Ertelemek"
      eyebrow="Zaman ve Sabır Grafiği"
      title="Sabır ve İstekleri Ertelemek"
      rightTag="DKAB.6.2.3.a"
      caption="Sabır = İstekleri gerektiğinde erteleyebilmek"
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] rounded-2xl bg-white border-2 border-slate-300 shadow-lg p-6">
        <svg viewBox="0 0 1120 390" className="w-full h-full">
          {/* Grid lines */}
          <line x1="120" y1="80" x2="1040" y2="80" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="120" y1="180" x2="1040" y2="180" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="6 6" />

          {/* Y Axis */}
          <line
            x1="120"
            y1="300"
            x2="120"
            y2={r2(lerp(300, 50, axisT))}
            stroke={ORUC_COLORS.navy}
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* X Axis (Timeline) */}
          <line
            x1="120"
            y1="300"
            x2={r2(lerp(120, 1040, axisT))}
            y2="300"
            stroke={ORUC_COLORS.navy}
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Axis Titles */}
          <text x="136" y="64" fill={ORUC_COLORS.navy} fontSize="19" fontWeight="800">
            İrade Gücü ve Zihinsel Disiplin
          </text>
          <text x="1040" y="284" textAnchor="end" fill={ORUC_COLORS.muted} fontSize="18" fontWeight="700">
            Zaman Çizelgesi
          </text>

          {/* Rising Willpower Curve */}
          <path
            d="M 170 280 C 380 265, 650 185, 960 88"
            fill="none"
            stroke={ORUC_COLORS.teal}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="920"
            strokeDashoffset={r2(920 * (1 - clamp01(travelT * 0.55 + curveT * 0.45)))}
          />

          {/* Timeline Nodes */}
          <circle cx="170" cy="300" r="11" fill={ORUC_COLORS.goldBright} />
          <text x="170" y="338" textAnchor="middle" fill={ORUC_COLORS.text} fontSize="19" fontWeight="800">
            İstek Anı
          </text>

          <text x="565" y="338" textAnchor="middle" fill={ORUC_COLORS.teal} fontSize="20" fontWeight="900">
            Erteleme ve Bekleme Süreci
          </text>

          <circle cx="960" cy="300" r="11" fill={ORUC_COLORS.teal} />
          <text x="960" y="338" textAnchor="middle" fill={ORUC_COLORS.text} fontSize="19" fontWeight="800">
            Belirlenen Vakit
          </text>

          {/* Moving Time Indicator */}
          <line
            x1={r2(markerX)}
            y1="90"
            x2={r2(markerX)}
            y2="300"
            stroke={ORUC_COLORS.goldBright}
            strokeWidth="3"
            strokeDasharray="5 5"
          />
          <circle cx={r2(markerX)} cy="300" r="14" fill={ORUC_COLORS.goldBright} stroke="#FFFFFF" strokeWidth="3" />

          {/* Peak Badge */}
          {curveT > 0.3 && (
            <g opacity={r2(curveT)}>
              <rect x="760" y="38" width="245" height="44" rx="22" fill={ORUC_COLORS.teal} />
              <text x="882" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">
                Sabır Gücü Artar
              </text>
            </g>
          )}
        </svg>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 08 — KARŞILAŞTIR: ANINDA İSTEK VE KONTROLLÜ BEKLEYİŞ (interface-simulation, 3s pause) */
export function OrucScene08Karsilastirma(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  cueStage(props, [
    { phrase: 'hemen yapmak ister', fallbackProgress: 0.22 },
    { phrase: 'uygun zamanı bekler', fallbackProgress: 0.42 },
    { phrase: 'sabırsızlığa yol açabilir', fallbackProgress: 0.59 },
    { phrase: 'zihinsel disiplin kazandırır', fallbackProgress: 0.78 },
  ]);

  const flow1T = easeInOutCubic(cueProgress(props, 'hemen yapmak ister', 0.14, 0.38, 0.8));
  const flow2WaitT = easeInOutCubic(cueProgress(props, 'uygun zamanı bekler', 0.34, 0.58, 0.8));
  const showResults = hasReachedCue(props, 'sabırsızlığa yol açabilir', 0.59);
  const result1T = easeOutCubic(cueProgress(props, 'sabırsızlığa yol açabilir', 0.59, 0.75, 0.8));
  const result2T = easeOutCubic(cueProgress(props, 'zihinsel disiplin kazandırır', 0.78, 0.95, 0.8));

  // 3s pause between 0.42 and 0.59
  const thinkActive = hasReachedCue(props, 'uygun zamanı bekler', 0.42) && !showResults;
  const thinkP = segment(progress, 0.42, 0.59);
  const secondsLeft = Math.max(1, Math.ceil(3 * (1 - thinkP)));

  useSceneSfx(result1T > 0.2 && result1T < 0.8, props.isPlaying, 'tick', 0.18, 0.78);
  useSceneSfx(result2T > 0.2, props.isPlaying, 'victory', 0.22);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Anında İstek ve Kontrollü Bekleyiş" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[30px] font-black text-slate-900">Anında İstek vs Kontrollü Bekleyiş</div>
        </div>
      </VideoStageFrame>
    );
  }

  // Signal 1 shoots directly from x=120 to x=860
  const sig1X = lerp(130, 860, flow1T);
  // Signal 2 pauses at control gate (x=490) until showResults, then moves smoothly to x=860
  const sig2X = showResults ? lerp(490, 860, result2T) : lerp(130, 490, flow2WaitT);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Anında İstek ve Kontrollü Bekleyiş"
      eyebrow="Davranış Simülasyonu"
      title="Anında İstek / Kontrollü Bekleyiş"
      rightTag="DKAB.6.2.3.a"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col gap-4">
        {/* Flow 1: Anında İstek */}
        <div className="h-[175px] rounded-2xl bg-white border-2 border-rose-300 shadow-md p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black text-slate-900">1. Durum: Anında İstek</span>
            {showResults && (
              <span
                className="px-4 py-1 rounded-full bg-rose-50 border border-rose-300 text-rose-800 text-[18px] font-extrabold flex items-center gap-2"
                style={{ opacity: clamp01(result1T) }}
              >
                <XCircle className="w-5 h-5" />
                <span>Sabırsızlığa yol açabilir</span>
              </span>
            )}
          </div>
          <svg viewBox="0 0 1080 80" className="w-full h-[80px]">
            <line x1="130" y1="40" x2="860" y2="40" stroke="#FECDD3" strokeWidth="8" strokeLinecap="round" />
            <rect x="30" y="16" width="140" height="48" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.5" />
            <text x="100" y="46" textAnchor="middle" fill="#881337" fontSize="18" fontWeight="800">
              İstek
            </text>
            <rect x="850" y="16" width="200" height="48" rx="12" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2.5" />
            <text x="950" y="46" textAnchor="middle" fill="#881337" fontSize="18" fontWeight="800">
              Hemen Tepki
            </text>
            <circle cx={r2(sig1X)} cy="40" r="14" fill="#E11D48" stroke="#FFFFFF" strokeWidth="3" />
          </svg>
        </div>

        {/* Flow 2: Kontrollü Bekleyiş */}
        <div className="h-[185px] rounded-2xl bg-white border-2 border-teal-700 shadow-md p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black text-slate-900">2. Durum: Kontrollü Bekleyiş</span>
            {showResults && (
              <span
                className="px-4 py-1 rounded-full bg-emerald-50 border border-emerald-400 text-emerald-900 text-[18px] font-extrabold flex items-center gap-2"
                style={{ opacity: clamp01(result2T) }}
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Güçlü irade ve zihinsel disiplin</span>
              </span>
            )}
          </div>
          <svg viewBox="0 0 1080 86" className="w-full h-[86px]">
            <line x1="130" y1="43" x2="860" y2="43" stroke="#CCFBF1" strokeWidth="8" strokeLinecap="round" />
            <rect x="30" y="19" width="140" height="48" rx="12" fill="#F0FDFA" stroke="#0F766E" strokeWidth="2.5" />
            <text x="100" y="49" textAnchor="middle" fill="#134E4A" fontSize="18" fontWeight="800">
              İstek
            </text>
            {/* Control Gate */}
            <rect x="405" y="13" width="175" height="60" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
            <text x="492" y="49" textAnchor="middle" fill="#78350F" fontSize="18" fontWeight="900">
              Kontrol Aşaması
            </text>
            <rect x="850" y="19" width="200" height="48" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
            <text x="950" y="49" textAnchor="middle" fill="#064E3B" fontSize="18" fontWeight="800">
              Dengeli Davranış
            </text>
            <circle cx={r2(sig2X)} cy="43" r="14" fill="#0F766E" stroke="#FFFFFF" strokeWidth="3" />
          </svg>
        </div>

        {/* ThinkTimer / Status Row */}
        <div className="h-[56px] flex items-center justify-center">
          {thinkActive ? (
            <ThinkTimerPill label="Hangisi daha güçlü?" secondsLeft={secondsLeft} progress={thinkP} />
          ) : (
            <div className="px-5 py-2 rounded-full bg-white/95 border border-slate-200 text-[18px] font-bold text-slate-700 shadow-sm">
              {showResults
                ? 'İstekleri erteleyebilmek zihinsel disiplin kazandırır'
                : 'İki davranış akışını karşılaştır'}
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — ŞÜKRETMEK VE NİMETLERİN DEĞERİNİ BİLMEK (macro-focus) */
export function OrucScene09SukurVeNimet(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'kıymetli olduğunu hatırlatır', fallbackProgress: 0.25 },
    { phrase: 'şükretmeyi öğrenir', fallbackProgress: 0.54 },
    { phrase: 'israftan da kaçınır', fallbackProgress: 0.8 },
  ]);

  const detailT = easeInOutCubic(cueProgress(props, 'kıymetli olduğunu hatırlatır', 0.12, 0.44, 0.85));
  const tableT = easeInOutCubic(cueProgress(props, 'şükretmeyi öğrenir', 0.42, 0.72, 0.85));
  const balanceT = easeOutCubic(cueProgress(props, 'israftan da kaçınır', 0.7, 0.94, 0.85));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Şükretmek ve Nimetlerin Değerini Bilmek" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-200 bg-white">
          <img src={`${ASSET_BASE}/taze-meyve-sebze.jpg`} alt="Çeşit çeşit taze meyve ve sebzeler" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Şükretmek ve Nimetlerin Değerini Bilmek"
      eyebrow="Farkındalık ve Şükür"
      title="Şükretmek ve Nimetlerin Değerini Bilmek"
      rightTag="DKAB.6.2.3.a"
      caption="Şükür = Nimetlerin değerini bilmek"
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-12 gap-6 min-h-0 overflow-hidden">
        {/* Left: Sequential macro focus from dates/water to full bread & fruit table */}
        <div className="col-span-8 h-[360px] rounded-2xl bg-white border-2 border-amber-600 shadow-lg overflow-hidden relative">
          <img
            src={`${ASSET_BASE}/iftar-hurma-su.jpg`}
            alt="Su ve hurma"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              transform: `scale(${r2(lerp(1.06, 1.22, detailT))})`,
            }}
          />
          <img
            src={`${ASSET_BASE}/taze-meyve-sebze.jpg`}
            alt="Çeşit çeşit taze meyve ve sebzeler"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              transform: `scale(${r2(lerp(1.12, 1.0, tableT))})`,
              clipPath: `inset(0 ${r2(lerp(100, 0, tableT))}% 0 0)`,
            }}
          />
          <div className="absolute bottom-4 left-4 px-4 py-2 rounded-xl bg-white/95 border border-amber-300 shadow text-[19px] font-black text-slate-900">
            {tableT < 0.45 ? 'Su ve Hurma: Temel Nimetler' : 'Çeşit Çeşit Meyve ve Sebzeler'}
          </div>
        </div>

        {/* Right: Balanced consumption vs waste */}
        <div className="col-span-4 h-[360px] rounded-2xl bg-white border-2 border-teal-700 shadow-lg p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-teal-950 font-black text-[22px]">
            <Sparkles className="w-6 h-6 text-amber-600" />
            <span>Ölçülü Kullanım</span>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200">
              <div className="text-[18px] font-extrabold text-rose-900 mb-2">Gereksiz Tüketim</div>
              <div className="h-3 rounded-full bg-rose-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-rose-500"
                  style={{ width: `${Math.round(lerp(90, 20, balanceT))}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300">
              <div className="text-[18px] font-extrabold text-emerald-900 mb-2">Şükür ve Paylaşım</div>
              <div className="h-3 rounded-full bg-emerald-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600"
                  style={{ width: `${Math.round(lerp(35, 95, balanceT))}%` }}
                />
              </div>
            </div>
          </div>

          <div className="px-4 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-950 text-[18px] font-bold text-center">
            İsraftan Kaçınmak
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — BEDEN SAĞLIĞI VE ORUÇ (spatial-transformation, theme="fen") */
export function OrucScene10BedenSagligi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'organların dinlenmesi', fallbackProgress: 0.22 },
    { phrase: 'vücut hücrelerinin yenilenmesi', fallbackProgress: 0.45 },
    { phrase: 'hastalıklara karşı direnç kazanması', fallbackProgress: 0.68 },
    { phrase: 'beslenme düzeninin sağlıklı', fallbackProgress: 0.86 },
  ]);

  const organT = easeInOutCubic(cueProgress(props, 'organların dinlenmesi', 0.1, 0.38, 0.85));
  const cellT = easeInOutCubic(cueProgress(props, 'vücut hücrelerinin yenilenmesi', 0.38, 0.62, 0.85));
  const immuneT = easeInOutCubic(cueProgress(props, 'hastalıklara karşı direnç kazanması', 0.62, 0.84, 0.85));
  const dietT = easeOutCubic(cueProgress(props, 'beslenme düzeninin sağlıklı', 0.82, 0.96, 0.8));

  useSceneSfx(stage >= 1, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="fen" ariaLabel="Beden Sağlığı ve Oruç" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-200 flex items-center justify-center p-4">
          <img src={`${ASSET_BASE}/sindirim-sistemi.svg`} alt="Sindirim sistemi" className="h-full object-contain" />
        </div>
      </VideoStageFrame>
    );
  }

  const activeLayer = immuneT > 0.35 ? 'immune' : cellT > 0.35 ? 'cell' : 'digestive';

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Beden Sağlığı ve Oruç"
      eyebrow="Konu Anlatımı • Bedensel Faydalar"
      title="Beden Sağlığı ve Oruç"
      rightTag="Bedensel faydalar"
      caption="Konu anlatımında yer alan bedensel faydalar"
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-12 gap-6 min-h-0 overflow-hidden">
        {/* Left: Scientific Anatomical & Cellular Layer Switcher */}
        <div className="col-span-5 h-[360px] rounded-2xl bg-white border-2 border-teal-700 shadow-lg p-4 flex flex-col items-center justify-center relative overflow-hidden">
          {activeLayer === 'digestive' && (
            <img
              src={`${ASSET_BASE}/sindirim-sistemi.svg`}
              alt="İnsan sindirim sistemi"
              className="h-[290px] w-full object-contain"
              style={{ transform: `scale(${r2(lerp(0.96, 1.08, organT))})` }}
            />
          )}
          {activeLayer === 'cell' && (
            <img
              src={`${ASSET_BASE}/insan-hucresi.svg`}
              alt="İnsan hücresi diyagramı"
              className="h-[280px] w-full object-contain"
              style={{ transform: `scale(${r2(lerp(0.9, 1.06, cellT))})` }}
            />
          )}
          {activeLayer === 'immune' && (
            <div className="flex items-center justify-center gap-4 h-[280px] w-full">
              <img
                src={`${ASSET_BASE}/bagisiklik-sistemi.svg`}
                alt="Bağışıklık sistemi"
                className="h-[270px] w-1/2 object-contain"
              />
              <img
                src={`${ASSET_BASE}/bagisiklik-hucresi.svg`}
                alt="Bağışıklık hücresi"
                className="h-[190px] w-1/2 object-contain"
                style={{ transform: `scale(${r2(lerp(0.92, 1.08, immuneT))})` }}
              />
            </div>
          )}
          <div className="mt-2 px-4 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-950 text-[18px] font-bold">
            {activeLayer === 'digestive'
              ? 'Sindirim Sistemi'
              : activeLayer === 'cell'
                ? 'Hücre Katmanı'
                : 'Bağışıklık Sistemi'}
          </div>
        </div>

        {/* Right: 4 Lesson Content Items */}
        <div className="col-span-7 h-[360px] grid grid-rows-4 gap-3">
          {[
            { label: '1. Organların dinlenmesi', active: organT > 0.1 },
            { label: '2. Vücut hücrelerinin yenilenmesi', active: cellT > 0.1 },
            { label: '3. Hastalıklara karşı direnç kazanması', active: immuneT > 0.1 },
            { label: '4. Beslenme düzeninin sağlıklı yapıya kavuşması', active: dietT > 0.1 },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl px-5 bg-white border-2 shadow-sm flex items-center gap-4 transition-colors"
              style={{
                borderColor: item.active ? ORUC_COLORS.teal : '#CBD5E1',
                backgroundColor: item.active ? '#F0FDFA' : '#FFFFFF',
              }}
            >
              {idx < 2 ? (
                <Activity className="w-6 h-6 shrink-0" style={{ color: item.active ? ORUC_COLORS.teal : '#64748B' }} />
              ) : (
                <ShieldCheck className="w-6 h-6 shrink-0" style={{ color: item.active ? ORUC_COLORS.teal : '#64748B' }} />
              )}
              <span className="text-[20px] font-extrabold text-slate-900">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}
