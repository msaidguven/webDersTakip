'use client';

import React from 'react';
import { Wind, Sun, ShieldCheck, ArrowDown, ArrowUp, Apple, Activity } from 'lucide-react';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
  SceneRevealMask,
  VideoStageFrame,
} from '../../kit';
import { cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  NoseAirwayCrossSectionSvg,
  RespiratorySystemSvg,
  r2,
} from './shared';

/** Sahne 13: Soluk Alma Mekanizması */
export function Scene13InhalationMechanism(props: PreviewSceneProps) {
  const flatP = cueProgress(props, 'düzleşir', 0.16, 0.48, 1.5);
  const expandP = cueProgress(props, 'genişler', 0.42, 0.72, 1.5);
  const sAir = hasReachedCue(props, 'hava dolar', 0.65);
  const breathAmt = Math.min(1, flatP * 0.6 + expandP * 0.4);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Soluk alma mekanizması: diyafram düzleşir, göğüs kafesi genişler, hava içeri girer"
      eyebrow="Bölüm 2 • Soluk Alma"
      title="Soluk Alma"
      rightTag="Hacim Artar ↑"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-out" zoomFrom={1.04} zoomTo={1}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-6 h-full flex items-center justify-center">
            <div className="relative w-[430px] h-[420px] rounded-3xl bg-sky-50/90 border-2 border-sky-300 shadow-md p-3">
              <RespiratorySystemSvg
                highlight="diaphragm"
                breathAmount={breathAmt}
                showParticles
                particleMode="o2"
                particleProgress={props.progress * 2.1}
              />
              <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-sky-600 text-white text-[16px] font-black flex items-center gap-1.5 shadow">
                <ArrowDown className="w-4 h-4" /> O₂ Girer
              </div>
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-4">
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-5 shadow-sm">
              <div className="text-[25px] font-black text-amber-950">1. Diyafram düzleşir</div>
              <p className="text-[19px] font-semibold text-amber-900 mt-1">
                Diyafram kası kasılır ve aşağı doğru iner.
              </p>
            </div>

            <CueReveal show={hasReachedCue(props, 'kaburga', 0.36)}>
              <div className="rounded-2xl bg-white/95 border-2 border-sky-300 p-5 shadow-sm">
                <div className="text-[25px] font-black text-sky-950">2. Göğüs kafesi genişler</div>
                <p className="text-[19px] font-semibold text-sky-900 mt-1">
                  Kaburga kasları kasılır, göğüs hacmi artar.
                </p>
              </div>
            </CueReveal>

            <CueReveal show={sAir}>
              <div className="rounded-2xl bg-sky-100 border-2 border-sky-500 p-5 shadow-sm">
                <div className="text-[25px] font-black text-sky-950">3. Hava içeri girer</div>
                <p className="text-[19px] font-semibold text-sky-900 mt-1">
                  Genişleyen akciğerlere oksijenli hava dolar.
                </p>
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 14: Soluk Verme Mekanizması (Sahne 13'ten farklı sağ-sol yerleşim) */
export function Scene14ExhalationMechanism(props: PreviewSceneProps) {
  const domeP = cueProgress(props, 'kubbe şeklini', 0.16, 0.48, 1.5);
  const narrowP = cueProgress(props, 'daralır', 0.42, 0.72, 1.5);
  const sOut = hasReachedCue(props, 'dışarı atılır', 0.65);
  const breathAmt = r2(Math.max(0, 1 - (domeP * 0.6 + narrowP * 0.4)));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Soluk verme mekanizması: diyafram kubbeleşir, göğüs kafesi daralır, hava dışarı çıkar"
      eyebrow="Bölüm 2 • Soluk Verme"
      title="Soluk Verme"
      rightTag="Hacim Azalır ↓"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="tracking" zoomFrom={1} zoomTo={1.04}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-6 flex flex-col justify-center gap-4">
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-5 shadow-sm">
              <div className="text-[25px] font-black text-amber-950">1. Diyafram kubbeleşir</div>
              <p className="text-[19px] font-semibold text-amber-900 mt-1">
                Diyafram kası gevşer ve yukarı yükselir.
              </p>
            </div>

            <CueReveal show={hasReachedCue(props, 'kaburga', 0.36)}>
              <div className="rounded-2xl bg-white/95 border-2 border-orange-300 p-5 shadow-sm">
                <div className="text-[25px] font-black text-orange-950">2. Göğüs kafesi daralır</div>
                <p className="text-[19px] font-semibold text-orange-900 mt-1">
                  Kaburga kasları gevşer, akciğer hacmi azalır.
                </p>
              </div>
            </CueReveal>

            <CueReveal show={sOut}>
              <div className="rounded-2xl bg-orange-100 border-2 border-orange-500 p-5 shadow-sm">
                <div className="text-[25px] font-black text-orange-950">3. Hava dışarı çıkar</div>
                <p className="text-[19px] font-semibold text-orange-900 mt-1">
                  Karbondioksitçe zengin hava dışarı atılır.
                </p>
              </div>
            </CueReveal>
          </div>

          <div className="col-span-6 h-full flex items-center justify-center">
            <div className="relative w-[430px] h-[420px] rounded-3xl bg-orange-50/90 border-2 border-orange-300 shadow-md p-3">
              <RespiratorySystemSvg
                highlight="diaphragm"
                breathAmount={breathAmt}
                showParticles
                particleMode="co2"
                particleProgress={props.progress * 2.1}
              />
              <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-orange-600 text-white text-[16px] font-black flex items-center gap-1.5 shadow">
                <ArrowUp className="w-4 h-4" /> CO₂ Çıkar
              </div>
            </div>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 15: Soluk Alma ve Soluk Verme Karşılaştırması (before-after) */
export function Scene15BreathingComparison(props: PreviewSceneProps) {
  const sExhale = hasReachedCue(props, 'soluk verirken', 0.45);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Soluk alma ve soluk verme mekanizmalarının karşılaştırılması"
      eyebrow="Karşılaştırma"
      title="Soluk Alma ve Soluk Verme"
      rightTag="Ters Hareket"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="pan-right" zoomFrom={1.02} zoomTo={1.02} panXFrom={12} panXTo={-12}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-2 gap-8 items-stretch">
          {/* Soluk alma */}
          <div className="rounded-3xl bg-sky-50/95 border-2 border-sky-400 p-5 shadow-sm flex flex-col items-center justify-between">
            <div className="text-[24px] font-black text-sky-950">
              SOLUK ALMA: Düzleşme / Genişleme
            </div>
            <div className="w-[290px] h-[290px]">
              <RespiratorySystemSvg
                highlight="diaphragm"
                breathAmount={0.95}
                showParticles
                particleMode="o2"
                particleProgress={props.progress * 2}
              />
            </div>
            <div className="text-[19px] font-bold text-sky-900 bg-white/90 px-5 py-2 rounded-full border border-sky-200">
              Hacim artar • Hava içeri girer
            </div>
          </div>

          {/* Soluk verme (before-after önizleme: opacity-30 -> 100) */}
          <div
            className="rounded-3xl bg-orange-50/95 border-2 border-orange-400 p-5 shadow-sm flex flex-col items-center justify-between"
            style={{ opacity: sExhale ? 1 : 0.3 }}
          >
            <div className="text-[24px] font-black text-orange-950">
              SOLUK VERME: Kubbeleşme / Daralma
            </div>
            <div className="w-[290px] h-[290px]">
              <RespiratorySystemSvg
                highlight="diaphragm"
                breathAmount={0.05}
                showParticles
                particleMode="co2"
                particleProgress={props.progress * 2}
              />
            </div>
            <div className="text-[19px] font-bold text-orange-900 bg-white/90 px-5 py-2 rounded-full border border-orange-200">
              Hacim azalır • Hava dışarı çıkar
            </div>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 16: Sağlıklı Beslenmenin Önemi */
export function Scene16HealthyWeight(props: PreviewSceneProps) {
  const sDiet = hasReachedCue(props, 'dengeli beslenmek', 0.25);
  const sDiaphragm = hasReachedCue(props, 'diyaframın', 0.52);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Dengeli beslenme ve sağlıklı kilonun diyafram hareketine katkısı"
      eyebrow="Bölüm 3 • Solunum Sağlığı"
      title="Sağlıklı Beslenmenin Önemi"
      rightTag="Sağlıklı Yaşam"
      thumbnail={props.thumbnail}
    >
      <SceneRevealMask progress={Math.min(1, props.progress * 4 + 0.7)} mode="split-curtain" className="absolute inset-0">
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-6 flex flex-col justify-center gap-5">
            <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-400 p-6 shadow-sm">
              <div className="flex items-center gap-3 text-[26px] font-black text-emerald-950">
                <Apple className="w-8 h-8 text-emerald-600" />
                Dengeli beslen
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4">
                {['Sebze & Meyve', 'Tam Tahıl', 'Su & Protein'].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-white border border-emerald-200 px-3 py-3 text-center text-[17px] font-bold text-emerald-950"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <CueReveal show={sDiet}>
              <div className="rounded-3xl bg-white/95 border-2 border-teal-300 p-6 shadow-sm">
                <div className="text-[26px] font-black text-teal-950">Sağlıklı kilonu koru</div>
                <p className="text-[19px] font-semibold text-slate-700 mt-2">
                  Aşırı kilo diyaframın rahat hareket etmesini zorlaştırabilir.
                </p>
              </div>
            </CueReveal>
          </div>

          <ParallaxDepthLayer progress={props.progress} depth={0.2} className="col-span-6 flex items-center justify-center">
            <div
              className="w-[400px] h-[410px] rounded-3xl bg-white/95 border border-emerald-200 shadow-md p-3"
              style={{ opacity: sDiaphragm ? 1 : 0.35 }}
            >
              <RespiratorySystemSvg
                highlight="diaphragm"
                breathAmount={0.5 + Number(Math.sin(props.progress * Math.PI * 3).toFixed(2)) * 0.35}
                showDiaphragm
              />
            </div>
          </ParallaxDepthLayer>
        </div>
      </SceneRevealMask>
    </VideoStageFrame>
  );
}

/** Sahne 17: Temiz Hava ve Egzersiz */
export function Scene17CleanAirExercise(props: PreviewSceneProps) {
  const sVent = hasReachedCue(props, 'havalandırmalıyız', 0.56);
  const windowOpen = r2(lerp(0, 1, sVent ? Math.min(1, props.progress * 3 - 1.2) : 0));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Temiz hava, düzenli egzersiz ve ortam havalandırma"
      eyebrow="Günlük Alışkanlıklar"
      title="Temiz Hava ve Egzersiz"
      rightTag="Sağlıklı Ortam"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="tracking" zoomFrom={1} zoomTo={1.04}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-2 gap-8 items-stretch">
          <div className="rounded-3xl bg-emerald-50/95 border-2 border-emerald-400 p-6 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-3 text-[26px] font-black text-emerald-950">
              <Sun className="w-8 h-8 text-emerald-600" />
              Temiz hava & Egzersiz
            </div>
            <div className="flex items-center justify-center my-4">
              <div className="w-40 h-40 rounded-full bg-white border-4 border-emerald-300 flex flex-col items-center justify-center shadow-sm">
                <Activity className="w-16 h-16 text-emerald-600" />
                <span className="text-[18px] font-black text-emerald-950 mt-2">Yürüyüş</span>
              </div>
            </div>
            <div className="text-[20px] font-bold text-emerald-900 bg-white/90 rounded-2xl p-4 text-center border border-emerald-200">
              Açık havada düzenli hareket et
            </div>
          </div>

          <div
            className="rounded-3xl bg-sky-50/95 border-2 border-sky-400 p-6 shadow-sm flex flex-col justify-between"
            style={{ opacity: sVent ? 1 : 0.35 }}
          >
            <div className="flex items-center gap-3 text-[26px] font-black text-sky-950">
              <Wind className="w-8 h-8 text-sky-600" />
              Havalandırma
            </div>
            <svg viewBox="0 0 360 180" className="w-full h-[180px]" aria-hidden="true">
              <rect x="70" y="16" width="220" height="148" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
              {/* Sliding window pane */}
              <rect
                x={r2(lerp(74, 180, Math.max(0, windowOpen)))}
                y="20"
                width="106"
                height="140"
                rx="8"
                fill="#FFFFFF"
                stroke="#0369A1"
                strokeWidth="3"
                opacity="0.88"
              />
              {/* Clean airflow arrows */}
              {[0, 1, 2].map((i) => (
                <path
                  key={i}
                  d={`M${r2(lerp(24, 160, (props.progress * 1.8 + i * 0.25) % 1))} ${54 + i * 36} L${r2(lerp(66, 202, (props.progress * 1.8 + i * 0.25) % 1))} ${54 + i * 36}`}
                  stroke="#0284C7"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              ))}
            </svg>
            <div className="text-[20px] font-bold text-sky-900 bg-white/90 rounded-2xl p-4 text-center border border-sky-200">
              Tozlu ortamlardan uzak dur, odayı havalandır
            </div>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 18: Burundan Nefes Almanın Önemi */
export function Scene18NoseVsMouth(props: PreviewSceneProps) {
  const sWarm = hasReachedCue(props, 'ısıtır', 0.50);
  const sMoist = hasReachedCue(props, 'nemlendirir', 0.62);
  const sFilter = hasReachedCue(props, 'tozları tutar', 0.72);

  const stage = sFilter ? 'hairs' : sMoist ? 'mucus' : sWarm ? 'capillaries' : 'none';

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Soğuk havada burundan nefes almanın koruyucu faydaları"
      eyebrow="Koruyucu Nefes"
      title="Burundan Nefes Almanın Önemi"
      rightTag="Üçlü Koruma"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-in" zoomFrom={1} zoomTo={1.05}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-6 flex items-center justify-center">
            <div className="w-[420px] h-[400px] rounded-3xl bg-white/95 border border-sky-200 shadow-md p-3">
              <NoseAirwayCrossSectionSvg
                highlightStage={stage}
                flowProgress={props.progress * 2.2}
              />
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-4">
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-5 shadow-sm flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-sky-600 shrink-0" />
              <div className="text-[22px] font-black text-sky-950">
                Soğuk havada ağzın yerine burnunu kullan!
              </div>
            </div>

            <CueReveal show={sWarm}>
              <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4 shadow-sm text-[22px] font-black text-rose-950">
                1. Isıtır (Kılcal damarlar)
              </div>
            </CueReveal>
            <CueReveal show={sMoist}>
              <div className="rounded-2xl bg-teal-50 border-2 border-teal-300 p-4 shadow-sm text-[22px] font-black text-teal-950">
                2. Nemlendirir (Mukus sıvısı)
              </div>
            </CueReveal>
            <CueReveal show={sFilter}>
              <div className="rounded-2xl bg-white border-2 border-slate-400 p-4 shadow-sm text-[22px] font-black text-slate-900">
                3. Süzerek temizler (Burun kılları)
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}
