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
  AlveolusGasExchangeSvg,
  CueReveal,
  RespiratorySystemSvg,
  r2,
} from './shared';

/** Sahne 07: Bronşçuklar */
export function Scene07BronchioleNetwork(props: PreviewSceneProps) {
  const sBranch = cueProgress(props, 'küçük kanallara', 0.16, 0.55, 1.8);
  const sAlveoli = hasReachedCue(props, 'alveoller bulunur', 0.72);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Bronşların akciğer içinde bronşçuklara dallanması"
      eyebrow="Akciğer İçi Dallanma"
      title="Bronşçuklar"
      rightTag="İnce Hava Yolları"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-in" zoomFrom={1} zoomTo={1.07}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-7 h-full flex items-center justify-center">
            <div className="w-[540px] h-[410px] rounded-3xl bg-white/95 border border-teal-200 shadow-md p-4">
              <svg viewBox="0 0 500 360" className="w-full h-full" aria-hidden="true">
                {/* Main bronchus */}
                <path d="M56 180 L176 180" stroke="#0284C7" strokeWidth="22" strokeLinecap="round" />
                <text x="116" y="152" textAnchor="middle" fill="#0369A1" fontSize="20" fontWeight="800">
                  Bronş
                </text>

                {/* Primary branches */}
                {[
                  { d: 'M176 180 Q240 130 302 92', t: sBranch },
                  { d: 'M176 180 Q246 180 318 180', t: sBranch },
                  { d: 'M176 180 Q240 230 302 268', t: sBranch },
                ].map((b, i) => (
                  <path
                    key={i}
                    d={b.d}
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray="200"
                    strokeDashoffset={r2(lerp(180, 0, Math.max(0.25, b.t)))}
                  />
                ))}

                {/* Fine bronchioles */}
                {[
                  'M302 92 L372 60',
                  'M302 92 L382 108',
                  'M318 180 L394 156',
                  'M318 180 L394 204',
                  'M302 268 L382 252',
                  'M302 268 L372 300',
                ].map((d, i) => (
                  <path
                    key={`fine-${i}`}
                    d={d}
                    stroke="#38BDF8"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    opacity={Math.max(0.2, sBranch)}
                  />
                ))}

                {/* Alveoli clusters at tips */}
                {[
                  [384, 54],
                  [394, 108],
                  [406, 156],
                  [406, 204],
                  [394, 252],
                  [384, 304],
                ].map(([cx, cy], i) => (
                  <g key={`tip-${i}`} opacity={sAlveoli ? 1 : 0.3}>
                    <circle cx={cx} cy={cy} r="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
                    <circle cx={cx + 14} cy={cy - 10} r="11" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
                    <circle cx={cx + 14} cy={cy + 10} r="11" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
                  </g>
                ))}
                <text x="348" y="340" textAnchor="middle" fill="#0F766E" fontSize="18" fontWeight="800">
                  Bronşçuk
                </text>
              </svg>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-center gap-4">
            <div className="rounded-2xl bg-white/95 border-2 border-teal-300 p-5 shadow-sm">
              <div className="text-[24px] font-black text-teal-950">Bronş → Bronşçuk</div>
              <p className="text-[19px] font-semibold text-slate-700 mt-1">
                Bronşlar akciğer içinde çok sayıda ince kanala ayrılır.
              </p>
            </div>

            <CueReveal show={sAlveoli}>
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-5 shadow-sm">
                <div className="text-[24px] font-black text-sky-950">Alveole doğru</div>
                <p className="text-[19px] font-semibold text-sky-900 mt-1">
                  Uç kısımlarda gaz değişiminin yapıldığı alveoller bulunur.
                </p>
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 08: Alveoller */
export function Scene08AlveoliAnatomy(props: PreviewSceneProps) {
  const sCap = hasReachedCue(props, 'kılcal damarlarla', 0.42);
  const sGas = hasReachedCue(props, 'oksijenin kana geçtiği', 0.68);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Alveoller ve onları saran kılcal damar ağı"
      eyebrow="Makro Odak"
      title="Alveoller"
      rightTag="Hava Kesecikleri"
      thumbnail={props.thumbnail}
    >
      <SceneRevealMask progress={Math.min(1, props.progress * 4 + 0.7)} mode="iris" className="absolute inset-0">
        <CinematicCameraLayer progress={props.progress} preset="zoom-in" zoomFrom={1} zoomTo={1.06}>
          <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
            <div className="col-span-7 h-full flex items-center justify-center">
              <div className="w-[560px] h-[390px] rounded-3xl bg-white/95 border border-sky-200 shadow-md p-3">
                <AlveolusGasExchangeSvg
                  o2Progress={sGas ? 0.35 : 0}
                  co2Progress={0}
                  highlightCapillary={sCap}
                />
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-center gap-4">
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-5 shadow-sm">
                <div className="text-[25px] font-black text-sky-950">Alveol</div>
                <p className="text-[19px] font-semibold text-sky-900 mt-1">
                  Bronşçukların ucundaki küçük hava kesecikleridir.
                </p>
              </div>

              <CueReveal show={sCap}>
                <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 shadow-sm">
                  <div className="text-[25px] font-black text-rose-950">Kılcal damar</div>
                  <p className="text-[19px] font-semibold text-rose-900 mt-1">
                    Alveolün çevresi çok ince damarlarla sarılıdır.
                  </p>
                </div>
              </CueReveal>

              <CueReveal show={sGas}>
                <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-5 shadow-sm">
                  <div className="text-[24px] font-black text-teal-950">Gaz değişimi</div>
                  <p className="text-[19px] font-semibold text-teal-900 mt-1">
                    Oksijen ve karbondioksit burada yer değiştirir.
                  </p>
                </div>
              </CueReveal>
            </div>
          </div>
        </CinematicCameraLayer>
      </SceneRevealMask>
    </VideoStageFrame>
  );
}

/** Sahne 09: Alveollerde Gaz Değişimi */
export function Scene09GasExchange(props: PreviewSceneProps) {
  const o2p = cueProgress(props, 'oksijen, ince duvarı', 0.16, 0.55, 2.2);
  const co2p = cueProgress(props, 'karbondioksit ise', 0.48, 0.85, 2.2);
  const showCo2Card = hasReachedCue(props, 'karbondioksit', 0.45);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Oksijen kana, karbondioksit alveole geçer"
      eyebrow="Çift Yönlü Geçiş"
      title="Alveollerde Gaz Değişimi"
      rightTag="O₂ ↔ CO₂"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="pan-right" zoomFrom={1.03} zoomTo={1.03} panXFrom={10} panXTo={-10}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-7 h-full flex items-center justify-center">
            <div className="w-[570px] h-[395px] rounded-3xl bg-white/95 border border-slate-200 shadow-md p-3">
              <AlveolusGasExchangeSvg
                o2Progress={Math.max(0.18, o2p)}
                co2Progress={co2p}
                highlightCapillary
              />
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-center gap-5">
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-6 shadow-sm">
              <div className="text-[26px] font-black text-sky-950">Oksijen → Kan</div>
              <p className="text-[19px] font-semibold text-sky-900 mt-2">
                Alveoldeki oksijen ince duvarı geçip kılcal damara geçer.
              </p>
            </div>

            <CueReveal show={showCo2Card}>
              <div className="rounded-2xl bg-orange-50 border-2 border-orange-400 p-6 shadow-sm">
                <div className="text-[26px] font-black text-orange-950">Karbondioksit → Alveol</div>
                <p className="text-[19px] font-semibold text-orange-900 mt-2">
                  Kandaki karbondioksit ters yönde alveole ulaşır.
                </p>
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 10: Ağaç Benzetimi (before-after) */
export function Scene10TreeAnalogy(props: PreviewSceneProps) {
  const sTrunk = hasReachedCue(props, 'gövdesi', 0.2);
  const sBranch = hasReachedCue(props, 'dallar', 0.44);
  const sLeaves = hasReachedCue(props, 'yapraklar', 0.64);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Solunum sistemi ve temsilî ağaç benzetimi"
      eyebrow="Temsilî Benzetim"
      title="Ağaç Gibi Dallanan Yapı"
      rightTag="Model Eşleştirme"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="perspective-shift">
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] flex flex-col justify-center gap-5">
          <div className="grid grid-cols-12 gap-6 items-center">
            {/* Simplified geometric tree model (labeled temsilî) */}
            <div className="col-span-5 rounded-3xl bg-emerald-50/90 border-2 border-emerald-300 p-5 shadow-sm flex flex-col items-center">
              <div className="text-[18px] font-extrabold text-emerald-900 mb-2">
                Ağaç Modeli (Temsilî)
              </div>
              <svg viewBox="0 0 280 250" className="w-[260px] h-[230px]" aria-hidden="true">
                {/* Trunk */}
                <rect x="126" y="130" width="28" height="106" rx="8" fill={sTrunk ? '#92400E' : '#B45309'} />
                {/* Branches */}
                <path d="M140 144 L94 96" stroke="#78350F" strokeWidth="10" strokeLinecap="round" opacity={sBranch ? 1 : 0.45} />
                <path d="M140 144 L186 96" stroke="#78350F" strokeWidth="10" strokeLinecap="round" opacity={sBranch ? 1 : 0.45} />
                {/* Leaves clusters */}
                <g opacity={sLeaves ? 1 : 0.45}>
                  <circle cx="88" cy="82" r="34" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
                  <circle cx="192" cy="82" r="34" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
                  <circle cx="140" cy="54" r="36" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
                </g>
              </svg>
            </div>

            {/* Matching column */}
            <div className="col-span-2 flex flex-col items-center gap-4 text-[22px] font-black text-slate-700">
              <span>=</span>
              <span style={{ opacity: sBranch ? 1 : 0.3 }}>=</span>
              <span style={{ opacity: sLeaves ? 1 : 0.3 }}>=</span>
            </div>

            {/* Respiratory system counterpart */}
            <div
              className="col-span-5 rounded-3xl bg-white/95 border-2 border-sky-300 p-5 shadow-sm flex flex-col items-center"
              style={{ opacity: sTrunk ? 1 : 0.3 }}
            >
              <div className="text-[18px] font-extrabold text-sky-900 mb-2">
                Solunum Sistemi
              </div>
              <div className="w-[240px] h-[230px]">
                <RespiratorySystemSvg
                  highlight={sLeaves ? 'lungs' : sBranch ? 'bronchi' : 'trachea'}
                  showDiaphragm={false}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white/95 border border-amber-300 px-5 py-3 text-center text-[20px] font-black text-amber-950 shadow-sm">
              Gövde = Soluk borusu
            </div>
            <div
              className="rounded-2xl bg-white/95 border border-teal-300 px-5 py-3 text-center text-[20px] font-black text-teal-950 shadow-sm"
              style={{ opacity: sBranch ? 1 : 0.3 }}
            >
              Dallar = Bronş
            </div>
            <div
              className="rounded-2xl bg-white/95 border border-sky-300 px-5 py-3 text-center text-[20px] font-black text-sky-950 shadow-sm"
              style={{ opacity: sLeaves ? 1 : 0.3 }}
            >
              Yapraklar = Alveol
            </div>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 11: Sağ ve Sol Akciğer Karşılaştırması */
export function Scene11LungLobes(props: PreviewSceneProps) {
  const sRight = hasReachedCue(props, 'üç lopludur', 0.38);
  const sLeft = hasReachedCue(props, 'iki lopludur', 0.60);
  const sHeart = hasReachedCue(props, 'kalbin yerleştiği', 0.56);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Sağ akciğer 3 lop, sol akciğer 2 lop"
      eyebrow="Yapısal Karşılaştırma"
      title="Akciğerlerin Yapısı"
      rightTag="3 Lop • 2 Lop"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-out" zoomFrom={1.04} zoomTo={1}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-6 items-center">
          <div className="col-span-4">
            <div className="rounded-3xl bg-rose-50 border-2 border-rose-300 p-6 shadow-sm">
              <div className="text-[28px] font-black text-rose-950">Sağ Akciğer</div>
              <div className="text-[44px] font-black text-rose-700 mt-2">3 Lop</div>
              <div className="text-[19px] font-bold text-rose-900 mt-2">Daha büyüktür.</div>
            </div>
          </div>

          <ParallaxDepthLayer progress={props.progress} depth={0.2} className="col-span-4 flex items-center justify-center">
            <div className="w-[340px] h-[390px] rounded-3xl bg-white/95 border border-slate-200 shadow-md p-2">
              <RespiratorySystemSvg
                highlight={sLeft ? 'left-lung' : sRight ? 'right-lung' : 'lungs'}
                showLobes
                showHeart={sHeart}
                showDiaphragm={false}
              />
            </div>
          </ParallaxDepthLayer>

          <div className="col-span-4" style={{ opacity: sLeft ? 1 : 0.3 }}>
            <div className="rounded-3xl bg-pink-50 border-2 border-pink-300 p-6 shadow-sm">
              <div className="text-[28px] font-black text-pink-950">Sol Akciğer</div>
              <div className="text-[44px] font-black text-pink-700 mt-2">2 Lop</div>
              <div className="text-[19px] font-bold text-pink-900 mt-2">
                Kalp nedeniyle daha küçüktür.
              </div>
            </div>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 12: Diyafram Kasının Konumu */
export function Scene12DiaphragmLocation(props: PreviewSceneProps) {
  const sCavity = hasReachedCue(props, 'göğüs boşluğu', 0.32);
  const sShape = cueProgress(props, 'şekli değişir', 0.52, 0.9, 2.2);
  const breathAmt = Number(Math.sin(clamp01(sShape) * Math.PI * 2).toFixed(2)) * 0.45 + 0.45;

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Diyafram kasının göğüs ve karın boşluğu arasındaki konumu"
      eyebrow="Bölüm 2 • Nefes Alma Mekanizması"
      title="Diyafram Kasının Konumu"
      rightTag="Ana Solunum Kası"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-in" zoomFrom={1} zoomTo={1.06} originYPercent={72}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-6 h-full flex items-center justify-center">
            <div className="w-[410px] h-[420px] rounded-3xl bg-white/95 border border-amber-300 shadow-md p-3">
              <RespiratorySystemSvg
                highlight="diaphragm"
                breathAmount={Math.max(0, Math.min(1, breathAmt))}
                showDiaphragm
              />
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-5">
            <div className="rounded-3xl bg-amber-50 border-2 border-amber-400 p-6 shadow-sm">
              <div className="text-[30px] font-black text-amber-950">Diyafram</div>
              <p className="text-[20px] font-semibold text-amber-900 mt-2">
                Akciğerlerin hemen altında bulunan güçlü bir kastır.
              </p>
            </div>

            <CueReveal show={sCavity}>
              <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-6 shadow-sm">
                <div className="text-[23px] font-black text-slate-900">
                  Göğüs ve karın boşluğu arasındaki kas
                </div>
                <p className="text-[19px] font-semibold text-slate-700 mt-2">
                  Şekli değişerek göğüs boşluğunun hacmini ayarlar.
                </p>
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}
