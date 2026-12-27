'use client';

import React from 'react';
import {
  ArrowLeftRight,
  CloudRain,
  Droplets,
  Mountain,
  Sprout,
  Users,
  Landmark,
  AlertTriangle,
  Waves,
} from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, cueRemainingSec, easeOutCubic, hasReachedCue } from '../../timeline';
import { assetPath, CueReveal, GEO_COLORS, GeoPhotoCard, r2, ThinkTimerPill } from './shared';

/** SAHNE 01 – COĞRAFYANIN İNSAN YAŞAMINA ETKİSİ (knowledge-challenge) */
export function Scene01CografyaninEtkisi(props: PreviewSceneProps) {
  const showOva = hasReachedCue(props, 'dümdüz bir ovada', 0.08);
  const showDag = hasReachedCue(props, 'yüksek dağların arasında', 0.24);
  const showBidirectional = hasReachedCue(props, 'çift yönlü etkileşimi', 0.62);

  const ovaP = cueProgress(props, 'dümdüz bir ovada', 0.08, 0.28, 1.0);
  const dagP = cueProgress(props, 'yüksek dağların arasında', 0.24, 0.44, 1.0);
  const camZoom = 1 + 0.06 * easeOutCubic(clamp01(props.progress * 1.4));

  const pauseRem = cueRemainingSec(props, 'İnsanlar yaşadıkları', 0.44);
  const showTimer = hasReachedCue(props, 'arasında gelişir', 0.28) && !hasReachedCue(props, 'İnsanlar yaşadıkları', 0.44);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="10. Sınıf Coğrafya • Doğal Sistemler"
      title="Yeryüzü Şekilleri ve İnsan Yaşamı"
      rightTag="Sorgulama"
      caption={
        showBidirectional
          ? 'Coğrafya insanı, insan ise yaşadığı coğrafyayı karşılıklı olarak şekillendirir.'
          : 'Bir yerin topoğrafyası yerleşme ve ekonomik faaliyet tercihlerini nasıl etkiler?'
      }
      thumbnail={props.thumbnail}
      ariaLabel="Ova ve dağlık alan topoğrafya karşılaştırması"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] flex flex-col gap-3 min-h-0 overflow-hidden">
        {/* Top Question Banner */}
        <div className="px-5 py-3 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm flex items-center justify-between gap-4 shrink-0">
          <div className="text-[20px] font-extrabold text-slate-900 leading-snug">
            Bir şehir neden dümdüz bir ovada kurulurken başka bir yerleşme yüksek dağların arasında gelişir?
          </div>
          {showTimer && <ThinkTimerPill remainingSec={pauseRem} progress={1 - pauseRem / 3} label="Düşün" />}
        </div>

        {/* Split Topographic Comparison */}
        <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-5">
          {/* Left: Flat Plain */}
          <div className="flex flex-col min-h-0 overflow-hidden rounded-2xl bg-white/95 border-2 border-teal-600/40 shadow-sm">
            <div className="px-4 py-2.5 bg-teal-50/90 border-b border-teal-200 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Sprout className="w-5 h-5 text-teal-700" />
                <span className="text-[17px] font-black text-teal-950">Düz Ova Topoğrafyası</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-teal-700 text-white text-[12px] font-bold">
                Geniş Yerleşme
              </span>
            </div>
            <div className="relative flex-1 min-h-0 overflow-hidden bg-[#F4F8F6]">
              <svg viewBox="0 0 560 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                <g transform={`translate(280,140) scale(${r2(camZoom)}) translate(-280,-140)`}>
                  <rect x="0" y="0" width="560" height="280" fill="#EBF5F0" />
                  <path d="M 0 185 Q 140 175 280 182 T 560 178 L 560 280 L 0 280 Z" fill="#A7F3D0" stroke="#0F766E" strokeWidth="2.5" />
                  <path d="M 0 225 L 560 225 L 560 280 L 0 280 Z" fill="#6EE7B7" opacity="0.55" />
                  {/* Agricultural parcels */}
                  {showOva &&
                    [45, 130, 215, 300, 385, 470].map((x, idx) => (
                      <rect
                        key={x}
                        x={x}
                        y={192 + (idx % 2) * 14}
                        width="62"
                        height="22"
                        rx="4"
                        fill={idx % 2 === 0 ? '#10B981' : '#34D399'}
                        opacity={r2(clamp01(ovaP * 1.4 - idx * 0.1))}
                        stroke="#065F46"
                        strokeWidth="1.2"
                      />
                    ))}
                  {/* Settlement nodes */}
                  {showOva &&
                    [
                      [115, 174],
                      [185, 172],
                      [255, 173],
                      [335, 171],
                      [415, 172],
                    ].map(([cx, cy], i) => (
                      <g key={i} opacity={r2(clamp01(ovaP * 1.5 - i * 0.12))}>
                        <rect x={cx - 12} y={cy - 18} width="24" height="18" rx="3" fill="#0F766E" />
                        <polygon points={`${cx - 15},${cy - 18} ${cx},${cy - 30} ${cx + 15},${cy - 18}`} fill="#0F172A" />
                      </g>
                    ))}
                  <text x="280" y="54" textAnchor="middle" fill="#065F46" fontSize="18" fontWeight="800">
                    Düşük Eğim • Kolay Ulaşım ve Tarım
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Right: Rugged Mountain */}
          <div className="flex flex-col min-h-0 overflow-hidden rounded-2xl bg-white/95 border-2 border-amber-600/40 shadow-sm">
            <div className="px-4 py-2.5 bg-amber-50/90 border-b border-amber-200 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Mountain className="w-5 h-5 text-amber-800" />
                <span className="text-[17px] font-black text-amber-950">Engebeli Dağlık Alan</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-700 text-white text-[12px] font-bold">
                Sınırlı Yerleşme
              </span>
            </div>
            <div className="relative flex-1 min-h-0 overflow-hidden bg-[#FAF6EE]">
              <svg viewBox="0 0 560 280" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
                <g transform={`translate(280,140) scale(${r2(camZoom)}) translate(-280,-140)`}>
                  <rect x="0" y="0" width="560" height="280" fill="#FBF7EE" />
                  <path
                    d="M 0 215 L 95 92 L 185 168 L 285 68 L 385 178 L 470 98 L 560 198 L 560 280 L 0 280 Z"
                    fill="#D6D3D1"
                    stroke="#78716C"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 285 68 L 330 120 L 250 120 Z"
                    fill="#FFFFFF"
                    opacity="0.7"
                  />
                  {/* Limited valley settlements */}
                  {showDag &&
                    [
                      [185, 168],
                      [385, 178],
                    ].map(([cx, cy], i) => (
                      <g key={i} opacity={r2(clamp01(dagP * 1.4 - i * 0.2))}>
                        <rect x={cx - 10} y={cy - 14} width="20" height="14" rx="2" fill="#B45309" />
                        <polygon points={`${cx - 12},${cy - 14} ${cx},${cy - 24} ${cx + 12},${cy - 14}`} fill="#451A03" />
                      </g>
                    ))}
                  <text x="280" y="42" textAnchor="middle" fill="#78350F" fontSize="18" fontWeight="800">
                    Yüksek Eğim • Dar Vadi Yerleşmeleri
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom Bidirectional Reveal */}
        <CueReveal visible={showBidirectional} className="shrink-0">
          <div className="px-5 py-2.5 rounded-xl bg-teal-900/5 border border-teal-700/30 flex items-center justify-center gap-3">
            <ArrowLeftRight className="w-5 h-5 text-teal-800 shrink-0" />
            <span className="text-[16px] font-extrabold text-teal-950">
              Yeryüzü Şekilleri ↔ Beşerî Faaliyetler: Karşılıklı ve Sürekli Etkileşim
            </span>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 02 – BEŞERÎ FAALİYETLER NEDİR? (macro-focus) */
export function Scene02BeseriFaaliyetler(props: PreviewSceneProps) {
  const showTarim = true; // t=0 primary focus always visible
  const showSosyal = hasReachedCue(props, 'sosyal yaşam', 0.42);
  const showKultur = hasReachedCue(props, 'kültürel faaliyetler', 0.64);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Temel Kavram"
      title="Beşerî Faaliyetler Nedir?"
      rightTag="3 Temel Boyut"
      caption="İnsanların yaşamını sürdürmek için yaptığı ekonomik, sosyal ve kültürel etkinliklerin tümüdür."
      thumbnail={props.thumbnail}
      ariaLabel="Beşerî faaliyetlerin üç boyutu: tarımsal üretim, sosyal yaşam ve kültürel faaliyet"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        <CueReveal visible={showTarim} offsetY={0} className="h-full min-h-0">
          <GeoPhotoCard
            src={assetPath('13-tarimsal-uretim.jpg')}
            alt="Buğday hasadı ve tarımsal üretim"
            title="Tarımsal Üretim"
            badge="Ekonomik"
            subtitle="Toprağı işleme, hasat ve geçim kaynakları"
            accentColor={GEO_COLORS.teal}
            imgHeightClass="h-[260px]"
            panProgress={props.progress}
            zoomScale={1.06}
            className="h-full"
          />
        </CueReveal>

        <CueReveal visible={showSosyal} className="h-full min-h-0">
          <GeoPhotoCard
            src={assetPath('14-sosyal-yasam.jpg')}
            alt="Geleneksel açık pazar ve sosyal yaşam"
            title="Sosyal Yaşam"
            badge="Toplumsal"
            subtitle="Pazar yerleri, iletişim ve gündelik hayat"
            accentColor={GEO_COLORS.sky}
            imgHeightClass="h-[260px]"
            panProgress={clamp01((props.progress - 0.35) * 1.5)}
            zoomScale={1.06}
            className="h-full"
          />
        </CueReveal>

        <CueReveal visible={showKultur} className="h-full min-h-0">
          <GeoPhotoCard
            src={assetPath('15-kulturel-faaliyet.jpg')}
            alt="Efes antik tiyatrosu ve kültürel miras"
            title="Kültürel Faaliyet"
            badge="Kültürel"
            subtitle="Tarihî miras, sanat ve mekân kültürü"
            accentColor={GEO_COLORS.amber}
            imgHeightClass="h-[260px]"
            panProgress={clamp01((props.progress - 0.55) * 1.6)}
            zoomScale={1.06}
            className="h-full"
          />
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 03 – DOĞAL ÇEVRENİN SINIRLANDIRICI ETKİSİ (process-flow) */
export function Scene03DogalCevreSiniri(props: PreviewSceneProps) {
  const showIklim = hasReachedCue(props, 'İklim', 0.25);
  const showSu = hasReachedCue(props, 'su kaynakları', 0.42);
  const showYerSekli = hasReachedCue(props, 'yeryüzü şekilleri', 0.58);

  const flow1 = cueProgress(props, 'İklim', 0.25, 0.45, 0.9);
  const flow2 = cueProgress(props, 'su kaynakları', 0.42, 0.62, 0.9);
  const flow3 = cueProgress(props, 'yeryüzü şekilleri', 0.58, 0.8, 0.9);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Bölüm 1 • Doğadan İnsana"
      title="Doğal Çevrenin Sınırlandırıcı Etkisi"
      rightTag="Etki Akışı"
      caption="İklim, su kaynakları ve yeryüzü şekilleri insan faaliyetlerinin sınırlarını belirler."
      thumbnail={props.thumbnail}
      ariaLabel="İklim, su kaynakları ve yeryüzü şekillerinin insan faaliyetlerine etki akışı"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Left: 3 Natural Factors */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="p-4 rounded-2xl bg-white/95 border-2 border-sky-600/40 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
              <CloudRain className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[18px] font-black text-slate-900">İklim Koşulları</div>
              <div className="text-[14px] font-semibold text-slate-600">Sıcaklık, yağış ve tarım süresi</div>
            </div>
          </div>

          <CueReveal visible={showSu}>
            <div className="p-4 rounded-2xl bg-white/95 border-2 border-teal-600/40 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                <Droplets className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[18px] font-black text-slate-900">Su Kaynakları</div>
                <div className="text-[14px] font-semibold text-slate-600">Akarsular, yer altı suyu ve sulama</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showYerSekli}>
            <div className="p-4 rounded-2xl bg-white/95 border-2 border-amber-600/40 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <Mountain className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[18px] font-black text-slate-900">Yeryüzü Şekilleri</div>
                <div className="text-[14px] font-semibold text-slate-600">Eğim, yükselti ve yerleşme alanı</div>
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Right: Process Flow Topographic Cross-Section SVG */}
        <div className="col-span-7 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm overflow-hidden min-h-0 relative">
          <svg viewBox="0 0 660 400" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <rect x="0" y="0" width="660" height="400" fill="#F8F5EE" />
            {/* Topographic cross-section */}
            <path
              d="M 20 300 L 120 185 L 220 220 L 330 275 L 490 275 L 640 275 L 640 385 L 20 385 Z"
              fill="#E6DFD1"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            {/* River on valley */}
            {showSu && (
              <path
                d="M 240 245 Q 290 272 340 275 L 410 275"
                fill="none"
                stroke="#0284C7"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="180"
                strokeDashoffset={r2(180 * (1 - flow2))}
              />
            )}
            {/* Climate arc */}
            {showIklim && (
              <g opacity={r2(flow1)}>
                <circle cx="165" cy="82" r="24" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
                <path d="M 165 112 L 165 162" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="5 5" />
              </g>
            )}
            {/* Flow lines to Human Activity hub */}
            <path
              d="M 70 90 Q 250 80 430 165"
              fill="none"
              stroke="#0284C7"
              strokeWidth="3"
              strokeDasharray="420"
              strokeDashoffset={r2(420 * (1 - flow1))}
            />
            <path
              d="M 70 200 L 430 190"
              fill="none"
              stroke="#0F766E"
              strokeWidth="3"
              strokeDasharray="380"
              strokeDashoffset={r2(380 * (1 - flow2))}
            />
            <path
              d="M 70 310 Q 250 320 430 215"
              fill="none"
              stroke="#B45309"
              strokeWidth="3"
              strokeDasharray="420"
              strokeDashoffset={r2(420 * (1 - flow3))}
            />
            {/* Human activity target box */}
            <g transform="translate(430, 145)">
              <rect width="195" height="92" rx="16" fill="#0F766E" />
              <text x="98" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
                Beşerî Faaliyet
              </text>
              <text x="98" y="66" textAnchor="middle" fill="#CCFBF1" fontSize="14" fontWeight="700">
                Sınırları &amp; Niteliği
              </text>
            </g>
          </svg>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 04 – OVA VE DAĞLIK ALANLARDA NÜFUS DAĞILIMI (data-visualization) */
export function Scene04NufusDagilimi(props: PreviewSceneProps) {
  const showOvaData = hasReachedCue(props, 'ovalar daha yoğun', 0.25);
  const showDagData = hasReachedCue(props, 'dağlık alanlarda ise', 0.56);

  const ovaBar = cueProgress(props, 'ovalar daha yoğun', 0.22, 0.48, 1.0);
  const dagBar = cueProgress(props, 'dağlık alanlarda ise', 0.56, 0.82, 1.0);

  const metrics = [
    { label: 'Tarım Elverişliliği', ova: 90, dag: 22 },
    { label: 'Ulaşım Kolaylığı', ova: 88, dag: 28 },
    { label: 'Nüfus Yoğunluğu', ova: 84, dag: 18 },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Topoğrafya ve Yerleşme"
      title="Ova ve Dağlık Alanlarda Nüfus Dağılımı"
      rightTag="Veri Karşılaştırması"
      caption="Eğim ve yükselti arttıkça tarım, ulaşım ve yerleşme olanakları daralır."
      thumbnail={props.thumbnail}
      ariaLabel="Ova ve dağlık alanlarda tarım, ulaşım ve nüfus yoğunluğu veri karşılaştırması"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Left: 3D-like Topographic Cross Section */}
        <div className="col-span-6 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm overflow-hidden min-h-0">
          <svg viewBox="0 0 560 400" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <rect x="0" y="0" width="560" height="400" fill="#F8F5EE" />
            {/* Plain left, Mountain right */}
            <path
              d="M 20 275 L 265 275 L 345 170 L 425 90 L 500 185 L 545 145 L 545 365 L 20 365 Z"
              fill="#D6D3D1"
              stroke="#64748B"
              strokeWidth="2.5"
            />
            <path d="M 20 275 L 265 275 L 265 365 L 20 365 Z" fill="#A7F3D0" stroke="#0F766E" strokeWidth="2.5" />
            {/* Dense settlements on plain */}
            {[55, 100, 145, 190, 232].map((x, i) => (
              <g key={x} opacity={r2(showOvaData ? clamp01(ovaBar * 1.4 - i * 0.1) : 1)}>
                <rect x={x} y="251" width="22" height="24" rx="3" fill="#0F766E" />
                <rect x={x + 6} y="258" width="4" height="5" fill="#CCFBF1" />
                <rect x={x + 13} y="258" width="4" height="5" fill="#CCFBF1" />
              </g>
            ))}
            {/* Sparse settlement in mountain valley */}
            {showDagData && (
              <g opacity={r2(dagBar)}>
                <rect x="345" y="156" width="16" height="14" rx="2" fill="#B45309" />
              </g>
            )}
            <text x="142" y="62" textAnchor="middle" fill="#065F46" fontSize="20" fontWeight="900">
              Düz Ova (Yoğun)
            </text>
            <text x="425" y="62" textAnchor="middle" fill="#78350F" fontSize="20" fontWeight="900">
              Dağlık Alan (Seyrek)
            </text>
          </svg>
        </div>

        {/* Right: Data Bars */}
        <div className="col-span-6 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm p-6 flex flex-col justify-center gap-5 min-h-0">
          <div className="flex items-center justify-between">
            <div className="text-[19px] font-black text-slate-900">Karşılaştırmalı Gösterge</div>
            <div className="flex items-center gap-4 text-[13px] font-bold">
              <span className="flex items-center gap-1.5 text-teal-800">
                <span className="w-3 h-3 rounded-sm bg-teal-600 inline-block" /> Ova
              </span>
              <span className="flex items-center gap-1.5 text-amber-800">
                <span className="w-3 h-3 rounded-sm bg-amber-600 inline-block" /> Dağlık Alan
              </span>
            </div>
          </div>

          {metrics.map((m) => (
            <div key={m.label} className="space-y-1.5">
              <div className="text-[15px] font-extrabold text-slate-800">{m.label}</div>
              <div className="space-y-1.5">
                <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-teal-600 transition-all duration-300"
                    style={{ width: `${Math.round(m.ova * (showOvaData ? ovaBar : 0.25))}%` }}
                  />
                </div>
                <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-amber-600 transition-all duration-300"
                    style={{ width: `${Math.round(m.dag * (showDagData ? dagBar : 0.15))}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 05 – MISIR NİL VADİSİ (timeline-map) */
export function Scene05MisirNilVadisi(props: PreviewSceneProps) {
  const showTarim = hasReachedCue(props, 'yeşil tarım kuşağı', 0.28);
  const showTaskin = hasReachedCue(props, 'mevsimlik taşkınları', 0.56);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Dünya Örneği • Alüvyal Vadi"
      title="Mısır Nil Vadisi"
      rightTag="Fırsat ve Risk"
      caption="Verimli alüvyal topraklar tarımı ve yerleşmeyi desteklerken taşkınlar risk oluşturabilir."
      thumbnail={props.thumbnail}
      ariaLabel="Mısır Nil Vadisi ve Deltası uydu fotoğrafı ile tarım ve taşkın riski analizi"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Left: Real Aerial/Satellite Photo (always visible at t=0) */}
        <div className="col-span-7 min-h-0">
          <GeoPhotoCard
            src={assetPath('01-nil-vadisi.jpg')}
            alt="Mısır Nil Vadisi ve Deltası hava fotoğrafı"
            title="Nil Vadisi ve Deltası (Uydu Görünümü)"
            badge="Gerçek Hava Fotoğrafı"
            subtitle="Çölün ortasında nehir boyunca uzanan verimli yeşil tarım kuşağı"
            accentColor={GEO_COLORS.teal}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.08}
            className="h-full"
          />
        </div>

        {/* Right: Sequential Cue Cards */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <CueReveal visible={showTarim}>
            <div className="p-5 rounded-2xl bg-emerald-50/95 border-2 border-emerald-500/50 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <Sprout className="w-6 h-6 text-emerald-700" />
                <span className="text-[18px] font-black text-emerald-950">Verimli Alüvyal Kuşak</span>
              </div>
              <p className="text-[15px] font-semibold text-emerald-900 leading-relaxed">
                Akarsuyun taşıdığı alüvyonlar tarımsal üretimi artırır ve yerleşmelerin nehir kıyısında yoğunlaşmasını sağlar.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showTaskin}>
            <div className="p-5 rounded-2xl bg-amber-50/95 border-2 border-amber-500/60 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <AlertTriangle className="w-6 h-6 text-amber-700" />
                <span className="text-[18px] font-black text-amber-950">Taşkın Riski Dönüşümü</span>
              </div>
              <div className="flex items-center gap-2 text-[14px] font-bold text-amber-900 mb-1.5">
                <Waves className="w-4 h-4 text-sky-700 shrink-0" />
                <span>Mevsimlik debi artışı → Kıyı yerleşmelerinde su baskını riski</span>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
