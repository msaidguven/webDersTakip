'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React from 'react';
import { BookOpen, CheckCircle2, Hammer, Landmark, Sparkles } from 'lucide-react';
import { CenteredAtlasMap, projectCenteredMap, VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { r2, ThinkTimer, TOM_COLORS, useSceneSfx } from './shared';

/** SAHNE 6A — ONLUK SİSTEM: DÜZENLİ ORDU (data-visualization) */
export function TomScene06aOnlukSistem(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const decT = easeOutCubic(cueProgress(props, 'on, yüz, bin', 0.1, 0.55, 0.9));
  const tumenT = easeOutBack(cueProgress(props, 'tümen', 0.5, 0.9, 0.85));

  useSceneSfx(tumenT > 0.4, props.isPlaying, 'tick', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Onluk Sistem" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[40px] font-black text-slate-900">
          Onluk Sistem (Mete Han)
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Onluk sistem askerî hiyerarşisi"
      eyebrow="Ordu Teşkilatı"
      title="Onluk Sistem: Düzenli Ordu"
      rightTag="SB.6.3.1"
      caption={tumenT > 0.25 ? 'Düzenli komuta zinciri orduya hız ve disiplin kazandırıyordu' : undefined}
    >
      <div className="absolute left-[96px] right-[96px] top-[132px] bottom-[144px] rounded-2xl bg-white/95 border border-stone-300/90 shadow-md p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-stone-200 pb-3">
          <span className="text-[20px] font-black text-teal-800">Onluk Sistem (Mete Han)</span>
          <span className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-[13px] font-bold text-teal-800">
            10 → 100 → 1.000 → 10.000
          </span>
        </div>

        <div className="space-y-4 my-2">
          {[
            { label: 'Onluk (10)', count: 2, color: '#0284C7', bg: '#E0F2FE', t: decT },
            { label: 'Yüzlük (100)', count: 4, color: '#0F766E', bg: '#CCFBF1', t: clamp01((decT - 0.2) / 0.6) },
            { label: 'Binlik (1.000)', count: 6, color: '#B45309', bg: '#FEF3C7', t: clamp01((decT - 0.4) / 0.6) },
            { label: 'Tümen (10.000)', count: 10, color: '#D97706', bg: '#FFEDD5', t: tumenT },
          ].map((tier) => (
            <div key={tier.label} className="flex items-center justify-between gap-4">
              <span className="text-[17px] font-extrabold text-slate-900 w-[175px]">{tier.label}</span>
              <div className="flex-1 flex items-center gap-2 p-2 rounded-xl border border-stone-200/80 bg-[#FAF8F3]">
                {Array.from({ length: tier.count }).map((_, i) => {
                  const dotT = clamp01((tier.t - i * 0.06) / 0.35);
                  return (
                    <span
                      key={i}
                      className="h-6 flex-1 rounded-md"
                      style={{
                        backgroundColor: dotT > 0.15 ? tier.color : tier.bg,
                        transform: `scaleX(${Math.max(0.25, dotT).toFixed(2)})`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-stone-200 text-[15px] font-bold text-slate-700">
          Her birlik komutanı bir üst birime bağlıdır; emirler hızlı ve düzenli iletilir.
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 6B — TURAN TAKTİĞİ: SAHTE GERİ ÇEKİLME (spatial-transformation) */
export function TomScene06bTuranTaktigi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const retreatT = easeInOutCubic(cueProgress(props, 'sahte geri çekilmeyle', 0.12, 0.55, 0.9));
  const ambushT = easeInOutCubic(cueProgress(props, 'pusu kurabiliyordu', 0.52, 0.92, 0.9));

  useSceneSfx(ambushT > 0.35, props.isPlaying, 'whoosh', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Turan Taktiği" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[40px] font-black text-amber-800">
          Turan Taktiği (Sahte Geri Çekilme)
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Turan taktiği geometrik manevra simülasyonu"
      eyebrow="Ordu Teşkilatı"
      title="Turan Taktiği: Sahte Geri Çekilme"
      rightTag="SB.6.3.1"
      caption={ambushT > 0.25 ? 'Kanatların kapanmasıyla çevreleme manevrası tamamlanır' : undefined}
    >
      <div className="absolute left-[96px] right-[96px] top-[132px] bottom-[144px] rounded-2xl bg-[#F4F8FB] border border-sky-200/90 shadow-md p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-sky-200/70 pb-3">
          <span className="text-[19px] font-black text-amber-800">Turan Taktiği (Hilal Manevrası)</span>
          <span className="px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[13px] font-bold text-amber-800">
            Şematik Manevra
          </span>
        </div>

        <svg viewBox="0 0 760 280" className="w-full h-[270px] rounded-xl bg-white/90 border border-sky-100 my-2">
          <defs>
            <pattern id="turan-grid-6b" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#E2E8F0" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="760" height="280" fill="url(#turan-grid-6b)" />

          {/* Target Zone */}
          <ellipse
            cx="380"
            cy="140"
            rx="105"
            ry="54"
            fill={ambushT > 0.3 ? 'rgba(217, 119, 6, 0.14)' : 'rgba(2, 132, 199, 0.08)'}
            stroke={ambushT > 0.3 ? '#D97706' : '#64748B'}
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <text x="380" y="146" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">
            Pusu Alanı
          </text>

          {/* Center unit feigned retreat arrow */}
          <line
            x1="380"
            y1="205"
            x2="380"
            y2={r2(lerp(205, 250, retreatT))}
            stroke="#0284C7"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <text x="380" y="270" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">
            Sahte Geri Çekilme
          </text>

          {/* Opposing vector drawn into pocket */}
          <line
            x1="380"
            y1="22"
            x2="380"
            y2={r2(lerp(22, 116, retreatT))}
            stroke="#E11D48"
            strokeWidth="4"
            strokeDasharray="6 4"
          />

          {/* Flank pincer arcs closing */}
          <path
            d="M 150 185 Q 175 70 330 95"
            fill="none"
            stroke="#D97706"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="280 280"
            strokeDashoffset={r2(280 * (1 - ambushT))}
          />
          <path
            d="M 610 185 Q 585 70 430 95"
            fill="none"
            stroke="#D97706"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="280 280"
            strokeDashoffset={r2(280 * (1 - ambushT))}
          />
        </svg>

        <div className="pt-2 border-t border-sky-200/70 text-[15px] font-bold text-slate-700">
          Merkez birlik geri çekilir gibi yaparken yan kanatlar pusu alanını çevreler.
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 7A — TOPLUMSAL ÖRGÜTLENME VE EKONOMİ (macro-focus) */
export function TomScene07aToplumsalYapi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const ogusT = easeOutCubic(cueProgress(props, 'oguştu', 0.08, 0.35, 0.8));
  const boyT = easeOutCubic(cueProgress(props, 'boyları', 0.32, 0.62, 0.8));
  const econT = easeOutCubic(cueProgress(props, 'hayvancılık', 0.6, 0.9, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Toplumsal Örgütlenme ve Ekonomi" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[40px] font-black text-teal-800">
          Oguş → Sülale → Boy → Millet
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İlk Türk toplumlarında sosyal yapı ve bozkır ekonomisi"
      eyebrow="Sosyal Hayat ve Ekonomi"
      title="Toplumsal Örgütlenme ve Ekonomi"
      rightTag="SB.6.3.1"
      caption={econT > 0.2 ? 'Aileden millete uzanan yapı hayvancılık ve demircilikle desteklendi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 min-h-0 overflow-hidden">
        {/* Left: Concentric Social Structure (Oguş -> Sülale -> Boy -> Millet) */}
        <div className="col-span-6 rounded-2xl bg-white border border-slate-200 shadow-md p-5 flex flex-col items-center justify-between">
          <div className="text-[17px] font-black text-slate-900 self-start">Toplumsal Örgütlenme</div>
          <svg viewBox="0 0 360 300" className="w-full h-[270px]">
            {[
              { r: 132, label: 'Millet / Devlet', color: '#E2E8F0', stroke: '#475569', t: boyT, yText: 37 },
              { r: 98, label: 'Boylar', color: '#E0F2FE', stroke: '#0284C7', t: boyT, yText: 71 },
              { r: 64, label: 'Sülale (Urug)', color: '#CCFBF1', stroke: '#0F766E', t: ogusT, yText: 105 },
              { r: 30, label: 'Oguş', color: '#FEF3C7', stroke: '#D97706', t: ogusT, yText: 152 },
            ].map((ring) => (
              <g key={ring.label}>
                <circle
                  cx="180"
                  cy="152"
                  r={ring.r}
                  fill={ring.color}
                  stroke={ring.stroke}
                  strokeWidth={ring.t > 0.3 ? '3' : '2'}
                />
                <text
                  x="180"
                  y={ring.yText}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={TOM_COLORS.text}
                  fontSize="12.5"
                  fontWeight="900"
                >
                  {ring.label}
                </text>
              </g>
            ))}
          </svg>
          <div className="text-[14px] font-bold text-slate-600">Oguş → Sülale → Boy → Millet</div>
        </div>

        {/* Right: Economy & Metallurgy */}
        <div
          className="col-span-6 rounded-2xl bg-white border shadow-md p-6 flex flex-col justify-between"
          style={{ borderColor: econT > 0.25 ? TOM_COLORS.teal : '#E2E8F0' }}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                <Hammer className="w-6 h-6" />
              </div>
              <span className="text-[18px] font-black text-slate-900">Bozkır Ekonomisi</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-[12px] font-bold">Geçim & Zanaat</span>
          </div>

          <div className="space-y-3 my-3">
            {[
              { title: 'Hayvancılık', desc: 'Konargöçer yaşamın temel geçim kaynağı' },
              { title: 'Demircilik ve Madencilik', desc: 'Kılıç, mızrak ve ok ucu (temren) üretimi' },
              { title: 'Ticaret', desc: 'Komşu ülkelerle ürün ve maden değişimi' },
            ].map((item) => (
              <div key={item.title} className="p-3.5 rounded-xl bg-[#FAF8F3] border border-stone-200">
                <div className="text-[15.5px] font-black text-slate-900">{item.title}</div>
                <div className="text-[13px] text-slate-600 mt-0.5">{item.desc}</div>
              </div>
            ))}
          </div>

          <div className="text-[13.5px] font-bold text-teal-800">
            Sosyal dayanışma ve üretim gücü birlikte gelişti.
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 7B — BALBAL GELENEĞİ VE UYGUR MİNYATÜRÜ (before-after) */
export function TomScene07bBalbalVeSanat(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const balbalT = easeOutBack(cueProgress(props, 'balballar', 0.1, 0.5, 0.8));
  const artT = easeOutBack(cueProgress(props, 'minyatür sanatı', 0.5, 0.9, 0.8));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Balbal Geleneği ve Uygur Minyatürü" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[38px] font-black text-teal-800">
          Balbal • Bezeklik Minyatürü
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Balbal taş anıtı ve Uygur minyatür sanatı"
      eyebrow="Kültür ve Sanat"
      title="Balbal Geleneği ve Uygur Minyatürü"
      rightTag="SB.6.3.1"
      caption={artT > 0.2 ? 'Taş anıt geleneğinden yerleşik duvar ve minyatür sanatına' : undefined}
    >
      <div className="absolute left-[72px] right-[72px] top-[128px] bottom-[144px] grid grid-cols-2 gap-6 min-h-0 overflow-hidden">
        <div
          className="rounded-2xl bg-white border p-5 flex flex-col justify-between shadow-md gap-3 min-h-0 overflow-hidden"
          style={{ borderColor: balbalT > 0.25 ? TOM_COLORS.teal : '#CBD5E1' }}
        >
          <div className="flex items-center justify-between text-stone-900 shrink-0">
            <div className="flex items-center gap-2">
              <Landmark className="w-5 h-5 text-teal-700" />
              <span className="text-[18px] font-black">Balbal Geleneği</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-stone-100 text-[12px] font-bold text-stone-700">Taş Anıt</span>
          </div>
          <div className="h-[260px] shrink-0 rounded-xl overflow-hidden border border-stone-300 bg-[#FAF6EE] flex items-center justify-center">
            <img
              src={videoAssetUrl('turkistan-ortak-miras/balbal.jpg')}
              alt="Tarihî Türk balbal taş anıtı"
              className="w-full h-full object-contain p-1.5"
            />
          </div>
          <div className="text-[14px] text-stone-700 leading-snug font-semibold shrink-0">
            Ölen savaşçıların anısına dikilen eski Türk taş anıt geleneği
          </div>
        </div>

        <div
          className="rounded-2xl bg-white border p-5 flex flex-col justify-between shadow-md gap-3 min-h-0 overflow-hidden"
          style={{ borderColor: artT > 0.25 ? TOM_COLORS.warning : '#FCD34D' }}
        >
          <div className="flex items-center justify-between text-amber-950 shrink-0">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <span className="text-[18px] font-black">Bezeklik & Minyatür</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-[12px] font-bold text-amber-800">Yerleşik Sanat</span>
          </div>
          <div className="h-[260px] shrink-0 rounded-xl overflow-hidden border border-amber-300 bg-[#FAF6EE] flex items-center justify-center">
            <img
              src={videoAssetUrl('turkistan-ortak-miras/bezeklik-uygur.jpg')}
              alt="Bezeklik Uygur duvar resmi örneği"
              className="w-full h-full object-contain p-1.5"
            />
          </div>
          <div className="text-[14px] text-amber-950/90 leading-snug font-semibold shrink-0">
            Uygurlarda yerleşik yaşamla birlikte duvar resmi ve minyatür sanatı gelişti
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 8 — TÜRK MİRASINDAN GÜNÜMÜZE (knowledge-challenge) */
export function TomScene08TurkMirasindanGunumuze(props: PreviewSceneProps) {
  const { progress, sceneTime, durationSec, thumbnail } = props;

  const ansReached = hasReachedCue(props, 'Anadolu’daki bazı yerleşim adları', 0.34);
  const pinsT = easeOutBack(cueProgress(props, 'Kınık, Bayat ve Çiğil', 0.48, 0.72, 0.9));
  const arcT = easeInOutCubic(cueProgress(props, 'günümüze taşır', 0.65, 0.88, 0.9));

  const pauseStartSec = durationSec * 0.17;
  const pauseEndSec = durationSec * 0.31;
  const thinkProg = clamp01((sceneTime - pauseStartSec) / Math.max(0.5, pauseEndSec - pauseStartSec));
  const countdown = Math.max(1, Math.min(3, Math.ceil(3 * (1 - thinkProg))));
  const showThink = !ansReached && progress >= 0.12;

  useSceneSfx(ansReached, props.isPlaying, 'victory', 0.2);

  const cLon = 34.0;
  const cLat = 39.2;
  const zoom = 4.2;

  const renderPin = (lon: number, lat: number, label: string, t: number, color: string, dyLabel = -22) => {
    const p = easeOutCubic(clamp01(t));
    if (p <= 0.02) return null;
    const [x, y] = projectCenteredMap(lon, lat, cLon, cLat, zoom);
    const labelW = Math.max(82, label.length * 10 + 22);
    return (
      <g transform={`translate(${r2(x)}, ${r2(y)})`} opacity={r2(p)}>
        <circle cx="0" cy="0" r={r2(10 + 14 * p)} fill="none" stroke={color} strokeWidth="2.5" opacity={r2(0.55 * (1 - p * 0.45))} />
        <circle cx="0" cy="0" r={r2(7 * p)} fill={color} stroke="#FFFFFF" strokeWidth="2.5" />
        <g transform={`translate(0, ${dyLabel})`}>
          <rect x={-labelW / 2} y="-16" width={labelW} height="26" rx="13" fill="#FFFFFF" fillOpacity="0.96" stroke={color} strokeWidth="1.8" />
          <text x="0" y="2" textAnchor="middle" fill={TOM_COLORS.text} fontSize="14" fontWeight="800">{label}</text>
        </g>
      </g>
    );
  };

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Türk Mirasından Günümüze" thumbnail>
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          {renderPin(32.86, 39.93, 'Kınık • Bayat • Çiğil', 1, TOM_COLORS.teal)}
        </CenteredAtlasMap>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Türk boy adlarının Anadolu’daki izleri"
      eyebrow="Düşün ve Çıkarım Yap"
      title="Türk Mirasından Günümüze"
      rightTag="SB.6.3.1"
    >
      {/* Question Banner (light studio banner) */}
      <div className="absolute left-[56px] right-[56px] top-[124px] px-6 py-3 rounded-2xl bg-[#FAF6EE] border-2 border-teal-700/70 text-slate-900 shadow-sm flex items-center justify-between">
        <span className="text-[19px] font-extrabold">
          Bugün bir Anadolu köyünün adı, binlerce yıllık bir tarihî mirasın izini taşıyabilir mi?
        </span>
        {ansReached && (
          <span className="px-3.5 py-1 rounded-full bg-emerald-600 text-white text-[14px] font-black shrink-0 ml-4">
            Evet, taşır!
          </span>
        )}
      </div>

      {/* Anatolia Map (centered & edge-clamped) */}
      <div className="absolute left-[56px] right-[56px] top-[198px] bottom-[168px] rounded-2xl overflow-hidden border border-slate-300 bg-white shadow-md">
        <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
          {ansReached && (
            <>
              {renderPin(27.3, 39.1, 'Kınık', pinsT, TOM_COLORS.teal, -22)}
              {renderPin(34.2, 40.6, 'Bayat', pinsT, TOM_COLORS.warning, -22)}
              {renderPin(31.9, 37.9, 'Çiğil', pinsT, TOM_COLORS.info, 28)}
            </>
          )}
        </CenteredAtlasMap>
      </div>

      {/* ThinkTimer strictly in safe zone y=588 */}
      {showThink && (
        <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full pointer-events-none">
          <ThinkTimer y={588} label="Düşün" value={countdown} progress={thinkProg} />
        </svg>
      )}
    </VideoStageFrame>
  );
}

/** SAHNE 9A — SUFFE: MESCİD-İ NEBEVÎ’DE EĞİTİM (macro-focus) */
export function TomScene09aSuffe(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const suffeT = easeOutCubic(cueProgress(props, 'Suffe', 0.12, 0.48, 0.9));
  const rolesT = easeOutCubic(cueProgress(props, 'eğitim ve barınma', 0.48, 0.92, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Suffe: Mescid-i Nebevî'de Eğitim" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[38px] font-black text-teal-800">
          Suffe • Mescid-i Nebevî
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Mescid-i Nebevî'deki Suffe eğitim ve barınma merkezi"
      eyebrow="Eğitimin Kurumlaşması"
      title="Suffe: Mescid-i Nebevî’de Eğitim"
      rightTag="SB.6.3.2"
      caption={rolesT > 0.2 ? 'Suffe hem eğitim görülen hem de barınılan ilk kurumsal merkezdi' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 min-h-0 overflow-hidden">
        <div
          className="col-span-7 rounded-2xl bg-white border shadow-md p-4 flex flex-col justify-between gap-2.5 min-h-0 overflow-hidden"
          style={{ borderColor: suffeT > 0.2 ? TOM_COLORS.teal : '#CBD5E1' }}
        >
          <div className="flex items-center justify-between shrink-0">
            <span className="text-[17px] font-black text-slate-900">Mescid-i Nebevî • Suffe Bölümü</span>
            <span className="px-3 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[12px] font-bold">
              İlk Eğitim Kurumu
            </span>
          </div>
          <div className="h-[270px] shrink-0 rounded-xl overflow-hidden border border-stone-200 bg-[#FAF6EE] flex items-center justify-center">
            <img
              src={videoAssetUrl('turkistan-ortak-miras/mescidi-nebevi.jpg')}
              alt="Mescid-i Nebevî içindeki Suffe bölümü"
              className="w-full h-full object-contain p-1"
            />
          </div>
          <div className="text-[13.5px] font-bold text-slate-700 shrink-0">
            Mescid-i Nebevî’nin arka kısmında yer alan gölgelikli eğitim ve barınma alanı
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-5">
          <div
            className="rounded-2xl bg-white border p-6 shadow-md"
            style={{ borderColor: rolesT > 0.2 ? TOM_COLORS.teal : '#CBD5E1' }}
          >
            <div className="flex items-center gap-2.5 text-teal-800 font-black text-[19px]">
              <BookOpen className="w-5 h-5" /> Eğitim Merkezi
            </div>
            <div className="text-[14.5px] text-slate-700 mt-2 leading-snug">
              Kur’an, okuma yazma ve temel bilgilerin sistemli biçimde öğretilmesi
            </div>
          </div>
          <div
            className="rounded-2xl bg-white border p-6 shadow-md"
            style={{ borderColor: rolesT > 0.4 ? TOM_COLORS.warning : '#FDE68A' }}
          >
            <div className="flex items-center gap-2.5 text-amber-800 font-black text-[19px]">
              <Landmark className="w-5 h-5" /> Barınma İmkânı
            </div>
            <div className="text-[14.5px] text-slate-700 mt-2 leading-snug">
              Öğrencilerin konaklayarak ilim öğrendiği erken kurumsal örnek
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 9B — KÜTTÂB: İLK ÖĞRETİM KURUMU (interface-simulation) */
export function TomScene09bKuttab(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const writingT = easeOutCubic(cueProgress(props, 'okuma yazmanın', 0.12, 0.55, 0.9));
  const kuttabT = easeOutCubic(cueProgress(props, 'küttâb', 0.5, 0.92, 0.9));

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Küttâb: İlk Öğretim Kurumu" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[38px] font-black text-amber-900">
          Küttâb • İlk Öğretim
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Tarihî Küttâb ilk öğretim kurumu"
      eyebrow="Eğitimin Kurumlaşması"
      title="Küttâb: İlk Öğretim Kurumu"
      rightTag="SB.6.3.2"
      caption={kuttabT > 0.2 ? 'Küttâblar çocuklara okuma yazma ve ilk dinî bilgileri öğretti' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 gap-6 min-h-0 overflow-hidden">
        <div
          className="col-span-5 rounded-2xl bg-white border shadow-md p-4 flex flex-col justify-between gap-2.5 min-h-0 overflow-hidden"
          style={{ borderColor: kuttabT > 0.2 ? TOM_COLORS.warning : '#FDE68A' }}
        >
          <div className="text-[17px] font-black text-amber-950 shrink-0">Tarihî Küttâb Yapısı</div>
          <div className="h-[270px] shrink-0 rounded-xl overflow-hidden border border-amber-200 bg-[#FAF6EE] flex items-center justify-center">
            <img
              src={videoAssetUrl('turkistan-ortak-miras/kuttab.jpg')}
              alt="Tarihî Küttâb okulu"
              className="w-full h-full object-contain p-1"
            />
          </div>
          <div className="text-[13.5px] font-bold text-slate-600 shrink-0">Çocuklar için ilk öğretim kurumu</div>
        </div>

        <div className="col-span-7 rounded-2xl bg-white border border-amber-200 shadow-md p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-amber-100 pb-3">
            <span className="text-[20px] font-black text-amber-950">Temel Öğretim Amaçları</span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[13px] font-bold">
              Çocuklara Yönelik Eğitim
            </span>
          </div>

          <div className="space-y-4 my-3">
            {[
              { text: 'Okuma ve yazma becerilerinin kazandırılması', active: writingT > 0.2 },
              { text: 'İlk dinî bilgilerin sistemli biçimde öğretilmesi', active: writingT > 0.45 },
              { text: 'Toplumsal okuryazarlığın yaygınlaşması', active: kuttabT > 0.2 },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-3 p-4 rounded-xl border transition-colors"
                style={{
                  backgroundColor: item.active ? '#FFFBEB' : '#FAF8F3',
                  borderColor: item.active ? '#D97706' : '#E7E5E4',
                }}
              >
                <CheckCircle2 className="w-5 h-5 text-amber-700 shrink-0" />
                <span className="text-[16.5px] font-bold text-slate-900">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="text-[13.5px] font-bold text-amber-900">
            İslam medeniyetinde eğitimin tabana yayılmasını sağladı.
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — MEDİNE VESİKASI VE TOPLUMSAL BARIŞ (before-after) */
export function TomScene10MedineVesikasi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const apartT = easeOutCubic(cueProgress(props, 'farklı toplumsal ve dinî grupların', 0.08, 0.3, 0.8));
  const docT = easeOutBack(cueProgress(props, 'Medine Vesikası', 0.3, 0.55, 0.9));
  const linksT = easeInOutCubic(cueProgress(props, 'ilişkileri ve sorumlulukları', 0.54, 0.78, 0.9));
  const peaceT = easeInOutCubic(cueProgress(props, 'toplumsal barışın', 0.78, 0.96, 0.9));

  useSceneSfx(peaceT > 0.3, props.isPlaying, 'impact', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Medine Vesikası" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center text-[40px] font-black text-teal-800">
          Medine Vesikası
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Medine Vesikası ile toplumsal grupların ortak düzende birleşmesi"
      eyebrow="Hukuk ve Toplumsal Düzen"
      title="Medine Vesikası ve Toplumsal Barış"
      rightTag="SB.6.3.2"
      caption={peaceT > 0.25 ? 'Ortak yazılı kurallar farklı gruplar arasında birlikte yaşamayı güvenceye aldı' : undefined}
    >
      <svg viewBox="0 0 1280 720" className="absolute inset-0 w-full h-full">
        {/* Outer Peace Circle */}
        <circle
          cx="640"
          cy="345"
          r={r2(lerp(240, 210, peaceT))}
          fill="none"
          stroke={TOM_COLORS.success}
          strokeWidth="4"
          strokeDasharray="1350 1350"
          strokeDashoffset={r2(1350 * (1 - peaceT))}
        />

        {/* Separate Group Nodes moving closer once Medine Vesikası connects them */}
        {[
          { x1: 290, y1: 230, x2: 400, y2: 260, label: 'Toplumsal Grup A', color: TOM_COLORS.info },
          { x1: 990, y1: 230, x2: 880, y2: 260, label: 'Toplumsal Grup B', color: TOM_COLORS.warning },
          { x1: 310, y1: 460, x2: 410, y2: 430, label: 'Toplumsal Grup C', color: TOM_COLORS.navy },
          { x1: 970, y1: 460, x2: 870, y2: 430, label: 'Toplumsal Grup D', color: TOM_COLORS.teal },
        ].map((grp) => {
          const gx = lerp(grp.x1, grp.x2, peaceT);
          const gy = lerp(grp.y1, grp.y2, peaceT);
          return (
            <g key={grp.label} opacity={r2(apartT)}>
              <line
                x1="640"
                y1="345"
                x2={r2(lerp(640, gx, linksT))}
                y2={r2(lerp(345, gy, linksT))}
                stroke={grp.color}
                strokeWidth="3"
                strokeDasharray="6 4"
                opacity={r2(linksT)}
              />
              <g transform={`translate(${r2(gx)}, ${r2(gy)})`}>
                <rect x="-92" y="-26" width="184" height="52" rx="14" fill="#FFFFFF" stroke={grp.color} strokeWidth="2.5" />
                <text x="0" y="5" textAnchor="middle" fill={TOM_COLORS.text} fontSize="15" fontWeight="800">
                  {grp.label}
                </text>
              </g>
            </g>
          );
        })}

        {/* Center Document: Medine Vesikası */}
        <g transform={`translate(640, 345) scale(${r2(lerp(0.7, 1, docT))})`} opacity={r2(docT)}>
          <rect x="-135" y="-58" width="270" height="116" rx="18" fill="#FFFBEB" stroke={TOM_COLORS.warning} strokeWidth="3" />
          <text x="0" y="-12" textAnchor="middle" fill={TOM_COLORS.text} fontSize="20" fontWeight="900">
            Medine Vesikası
          </text>
          <text x="0" y="14" textAnchor="middle" fill={TOM_COLORS.muted} fontSize="14" fontWeight="700">
            Ortak Kurallar ve Sorumluluklar
          </text>
          <text x="0" y="36" textAnchor="middle" fill={TOM_COLORS.success} fontSize="13" fontWeight="800">
            Toplumsal Barış Belgesi
          </text>
        </g>
      </svg>
    </VideoStageFrame>
  );
}
