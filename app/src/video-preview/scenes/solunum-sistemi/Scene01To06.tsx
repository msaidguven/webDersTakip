'use client';

import React from 'react';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
  SceneRevealMask,
  VideoStageFrame,
} from '../../kit';
import { clamp01, cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  NoseAirwayCrossSectionSvg,
  RespiratorySystemSvg,
  r2,
  SS_COLORS,
} from './shared';

/** Sahne 01: Bir Nefesin Yolculuğu (Merak Kancası) */
export function Scene01BreathingMystery(props: PreviewSceneProps) {
  const inhale = cueProgress(props, 'derin bir nefes', 0.08, 0.35, 2.2);
  const nearNose = cueProgress(props, 'nereye gidiyor', 0.25, 0.5, 1.5);
  const showO2 = hasReachedCue(props, 'oksijen', 0.48);
  const showCo2 = hasReachedCue(props, 'karbondioksidi', 0.68);
  const breathCycle = 0.2 + Number(Math.sin(clamp01(props.progress) * Math.PI * 2).toFixed(2)) * 0.4 + inhale * 0.4;

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Bir nefesin yolculuğu: oksijen içeri, karbondioksit dışarı"
      eyebrow="Bölüm 1 • Fen Bilimleri"
      title="Bir Nefesin Yolculuğu"
      rightTag="7. Sınıf"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer
        progress={clamp01(nearNose * 0.6 + props.progress * 0.4)}
        preset="zoom-in"
        zoomFrom={1}
        zoomTo={1.06}
        originYPercent={42}
      >
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
          <ParallaxDepthLayer progress={props.progress} depth={0.25} className="col-span-6 h-full flex items-center justify-center">
            <div className="w-[410px] h-[440px] rounded-3xl bg-white/85 border border-sky-200/80 shadow-md p-3 flex items-center justify-center">
              <RespiratorySystemSvg
                highlight={showCo2 ? 'all' : showO2 ? 'lungs' : 'nose'}
                breathAmount={Math.max(0, Math.min(1, breathCycle))}
                showParticles
                particleMode={showCo2 ? 'both' : 'o2'}
                particleProgress={props.progress * 2.2}
              />
            </div>
          </ParallaxDepthLayer>

          <div className="col-span-6 flex flex-col justify-center gap-5">
            <div className="rounded-3xl bg-white/95 border border-sky-200 p-6 shadow-sm">
              <div className="text-[18px] font-extrabold text-sky-700 uppercase tracking-wide">
                Keşif Sorusu
              </div>
              <p className="text-[28px] font-black text-slate-900 leading-snug mt-2">
                Aldığın hava vücudunun içinde nereye gidiyor?
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <CueReveal show={showO2}>
                <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-sky-600 shrink-0" />
                    <span className="text-[22px] font-black text-sky-900">Oksijen</span>
                  </div>
                  <div className="text-[19px] font-bold text-sky-800 mt-2">İçeri alınır</div>
                </div>
              </CueReveal>

              <CueReveal show={showCo2}>
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-orange-600 shrink-0" />
                    <span className="text-[22px] font-black text-orange-900">Karbondioksit</span>
                  </div>
                  <div className="text-[19px] font-bold text-orange-800 mt-2">Dışarı atılır</div>
                </div>
              </CueReveal>
            </div>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 02: Solunum Sisteminin Haritası */
export function Scene02SystemOverview(props: PreviewSceneProps) {
  const sNose = hasReachedCue(props, 'burundan', 0.12);
  const sPharynx = hasReachedCue(props, 'yutak', 0.36);
  const sLarynx = hasReachedCue(props, 'gırtlak', 0.45);
  const sTrachea = hasReachedCue(props, 'soluk borusu', 0.56);
  const sLungs = hasReachedCue(props, 'akciğerler', 0.68);

  const highlight = sLungs
    ? 'lungs'
    : sTrachea
      ? 'trachea'
      : sLarynx
        ? 'larynx'
        : sPharynx
          ? 'pharynx'
          : 'nose';

  const items = [
    { label: 'Burun', desc: 'İlk giriş kapısı', show: true, active: sNose && !sPharynx },
    { label: 'Yutak', desc: 'Geçiş bölgesi', show: sPharynx, active: sPharynx && !sLarynx },
    { label: 'Gırtlak', desc: 'Ses telleri burada', show: sLarynx, active: sLarynx && !sTrachea },
    { label: 'Soluk borusu', desc: 'Kıkırdak halkalı yol', show: sTrachea, active: sTrachea && !sLungs },
    { label: 'Akciğerler', desc: 'Gaz değişim merkezi', show: sLungs, active: sLungs },
  ];

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Solunum organları: burun, yutak, gırtlak, soluk borusu, akciğerler"
      eyebrow="Bölüm 1 • Organ Haritası"
      title="Solunum Organları"
      rightTag="Sıralı Yol"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="tracking" zoomFrom={1} zoomTo={1.04} panXFrom={0} panXTo={0} panYFrom={10} panYTo={-10}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-6 h-full flex items-center justify-center">
            <div className="w-[410px] h-[440px] rounded-3xl bg-white/90 border border-slate-200 shadow-md p-3">
              <RespiratorySystemSvg
                highlight={highlight}
                showParticles
                particleMode="o2"
                particleProgress={props.progress * 1.8}
                breathAmount={sLungs ? 0.5 : 0.15}
              />
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-3">
            {items.map((it, i) => (
              <CueReveal key={it.label} show={it.show} y={10}>
                <div
                  className={`flex items-center justify-between px-5 py-3.5 rounded-2xl border-2 shadow-sm ${
                    it.active
                      ? 'bg-sky-50 border-sky-500 text-sky-950'
                      : 'bg-white/95 border-slate-200 text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-8 h-8 rounded-full bg-teal-600 text-white font-black text-[18px] flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-[22px] font-black">{it.label}</span>
                  </div>
                  <span className="text-[18px] font-bold text-slate-600">{it.desc}</span>
                </div>
              </CueReveal>
            ))}
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 03: Burun: İlk Savunma Noktası */
export function Scene03NoseProtection(props: PreviewSceneProps) {
  const sHairs = hasReachedCue(props, 'kıllar', 0.30);
  const sMucus = hasReachedCue(props, 'mukus', 0.48);
  const sCap = hasReachedCue(props, 'kılcal damarlar', 0.65);

  const highlightStage = sCap ? 'capillaries' : sMucus ? 'mucus' : sHairs ? 'hairs' : 'none';

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Burunun üç görevi: temizler, nemlendirir, ısıtır"
      eyebrow="İlk Savunma Noktası"
      title="Burunun Üç Görevi"
      rightTag="Koruyucu Filtre"
      thumbnail={props.thumbnail}
    >
      <SceneRevealMask progress={Math.min(1, props.progress * 5 + 0.65)} mode="wipe-right" className="absolute inset-0">
        <CinematicCameraLayer progress={props.progress} preset="zoom-in" zoomFrom={1} zoomTo={1.05} originXPercent={35} originYPercent={45}>
          <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
            <div className="col-span-6 h-full flex items-center justify-center">
              <div className="w-[430px] h-[410px] rounded-3xl bg-white/90 border border-sky-200 shadow-md p-3">
                <NoseAirwayCrossSectionSvg
                  highlightStage={highlightStage}
                  flowProgress={props.progress * 2.1}
                />
              </div>
            </div>

            <div className="col-span-6 flex flex-col justify-center gap-4">
              <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-5 shadow-sm">
                <div className="text-[24px] font-black text-slate-900">1. Temizler</div>
                <div className="text-[19px] font-semibold text-slate-700 mt-1">
                  Burun kılları toz ve mikropları tutar.
                </div>
              </div>

              <CueReveal show={sMucus}>
                <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-5 shadow-sm">
                  <div className="text-[24px] font-black text-teal-950">2. Nemlendirir</div>
                  <div className="text-[19px] font-semibold text-teal-900 mt-1">
                    Mukus sıvısı havayı nemlendirir.
                  </div>
                </div>
              </CueReveal>

              <CueReveal show={sCap}>
                <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 shadow-sm">
                  <div className="text-[24px] font-black text-rose-950">3. Isıtır</div>
                  <div className="text-[19px] font-semibold text-rose-900 mt-1">
                    Kılcal damarlar havayı ısıtır.
                  </div>
                </div>
              </CueReveal>
            </div>
          </div>
        </CinematicCameraLayer>
      </SceneRevealMask>
    </VideoStageFrame>
  );
}

/** Sahne 04: Yutak, Gırtlak ve Soluk Borusu */
export function Scene04UpperAirwayRoute(props: PreviewSceneProps) {
  const sPharynx = hasReachedCue(props, 'yutağa', 0.12);
  const sLarynx = hasReachedCue(props, 'gırtlağa', 0.44);
  const sVocal = hasReachedCue(props, 'ses telleri', 0.58);
  const sTrachea = hasReachedCue(props, 'soluk borusuna', 0.74);

  const stage = sTrachea ? 'trachea' : sLarynx ? 'larynx' : sPharynx ? 'pharynx' : 'none';

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Yutak, gırtlak ve soluk borusu geçişi"
      eyebrow="Üst Solunum Yolları"
      title="Yutak, Gırtlak ve Soluk Borusu"
      rightTag="Hava Yolu"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="tracking" zoomFrom={1.01} zoomTo={1.05} panYFrom={10} panYTo={-12}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-6 h-full flex items-center justify-center">
            <div className="w-[430px] h-[410px] rounded-3xl bg-white/90 border border-teal-200 shadow-md p-3">
              <NoseAirwayCrossSectionSvg
                highlightStage={stage}
                flowProgress={props.progress * 2.4}
                showVocalVibration={sVocal && !sTrachea}
              />
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-4">
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-5 shadow-sm">
              <div className="text-[24px] font-black text-teal-950">Yutak: Geçiş</div>
              <div className="text-[19px] font-semibold text-teal-900 mt-1">
                Havanın burundan aşağı ilerlediği bölgedir.
              </div>
            </div>

            <CueReveal show={sLarynx}>
              <div className="rounded-2xl bg-blue-50 border-2 border-blue-400 p-5 shadow-sm">
                <div className="text-[24px] font-black text-blue-950">Gırtlak: Ses telleri</div>
                <div className="text-[19px] font-semibold text-blue-900 mt-1">
                  Esnek kıkırdaklı yapıdadır, ses tellerini taşır.
                </div>
              </div>
            </CueReveal>

            <CueReveal show={sTrachea}>
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-5 shadow-sm">
                <div className="text-[24px] font-black text-sky-950">Soluk borusu: Hava yolu</div>
                <div className="text-[19px] font-semibold text-sky-900 mt-1">
                  Havayı doğrudan akciğerlere iletir.
                </div>
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 05: Kıkırdak Halkaların Görevi */
export function Scene05TracheaCartilage(props: PreviewSceneProps) {
  const sRings = hasReachedCue(props, 'kıkırdak halkalar', 0.30);
  const sOpen = hasReachedCue(props, 'açık kalmasına', 0.54);
  const ringSpread = cueProgress(props, 'kıkırdak halkalar', 0.3, 0.65, 1.4);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Soluk borusundaki kıkırdak halkalar hava yolunu açık tutar"
      eyebrow="Yapısal Koruma"
      title="Kıkırdak Halkaların Görevi"
      rightTag="Soluk Borusu"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="perspective-shift">
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-6 h-full flex items-center justify-center">
            <div className="w-[430px] h-[400px] rounded-3xl bg-white/95 border border-indigo-200 shadow-md p-4 flex items-center justify-center">
              <svg viewBox="0 0 360 340" className="w-full h-full" aria-hidden="true">
                {/* Inner open airway lumen */}
                <rect x="128" y="34" width="104" height="272" rx="30" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
                <ellipse cx="180" cy="48" rx="48" ry="18" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3" />
                {/* Cartilage C-rings */}
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const y = 78 + i * 38;
                  const glow = sRings ? 1 : 0.45;
                  return (
                    <g key={i} opacity={glow}>
                      <path
                        d={`M114 ${y} Q180 ${y + 20} 246 ${y}`}
                        fill="none"
                        stroke={sRings ? '#4338CA' : '#64748B'}
                        strokeWidth={r2(lerp(8, 12, ringSpread))}
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}
                {/* Flowing O2 particles inside open channel */}
                {[0, 0.33, 0.66].map((off, idx) => {
                  const t = (props.progress * 2.2 + off) % 1;
                  return (
                    <circle
                      key={idx}
                      cx={r2(180 + Number(Math.sin(t * Math.PI * 2 + idx).toFixed(2)) * 10)}
                      cy={r2(lerp(66, 286, t))}
                      r="7"
                      fill={SS_COLORS.o2}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-5">
            <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-300 p-6 shadow-sm">
              <div className="text-[26px] font-black text-indigo-950">Kıkırdak halkalar</div>
              <p className="text-[20px] font-semibold text-indigo-900 mt-2">
                Soluk borusunu çepeçevre saran esnek destek halkalarıdır.
              </p>
            </div>

            <CueReveal show={sOpen}>
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-6 shadow-sm">
                <div className="text-[26px] font-black text-sky-950">Hava yolunu açık tutar</div>
                <p className="text-[20px] font-semibold text-sky-900 mt-2">
                  Böylece hava akışı kesintiye uğramadan akciğerlere ulaşır.
                </p>
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 06: Bronşların Oluşumu */
export function Scene06BronchiBranching(props: PreviewSceneProps) {
  const sSplit = hasReachedCue(props, 'iki kola ayrılır', 0.16);
  const sRight = hasReachedCue(props, 'sağ akciğere', 0.45);
  const sLeft = hasReachedCue(props, 'sol akciğere', 0.62);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Soluk borusunun sağ ve sol bronşlara ayrılması"
      eyebrow="İki Akciğere Ayrılan Yol"
      title="Bronşların Oluşumu"
      rightTag="Bronşlar"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-out" zoomFrom={1.06} zoomTo={1}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-7 h-full flex items-center justify-center">
            <div className="w-[500px] h-[420px] rounded-3xl bg-white/95 border border-sky-200 shadow-md p-3">
              <RespiratorySystemSvg
                highlight={sLeft ? 'lungs' : sRight ? 'right-lung' : sSplit ? 'bronchi' : 'trachea'}
                showParticles
                particleMode="o2"
                particleProgress={props.progress * 2}
                breathAmount={sLeft ? 0.5 : 0.2}
              />
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-center gap-4">
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-5 shadow-sm">
              <div className="text-[26px] font-black text-sky-950">Bronş</div>
              <div className="text-[19px] font-semibold text-sky-900 mt-1">
                Soluk borusunun iki ana kola ayrılmış hâlidir.
              </div>
            </div>

            <CueReveal show={sRight}>
              <div className="rounded-2xl bg-white border-2 border-pink-300 p-5 shadow-sm">
                <div className="text-[24px] font-black text-rose-950">Sağ akciğer</div>
                <div className="text-[19px] font-semibold text-slate-700 mt-1">
                  Sağ bronş havayı sağ akciğere taşır.
                </div>
              </div>
            </CueReveal>

            <CueReveal show={sLeft}>
              <div className="rounded-2xl bg-white border-2 border-pink-300 p-5 shadow-sm">
                <div className="text-[24px] font-black text-rose-950">Sol akciğer</div>
                <div className="text-[19px] font-semibold text-slate-700 mt-1">
                  Sol bronş havayı sol akciğere ulaştırır.
                </div>
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}
