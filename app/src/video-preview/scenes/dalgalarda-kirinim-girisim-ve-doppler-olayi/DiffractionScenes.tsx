'use client';

import React from 'react';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
  SceneRevealMask,
  VideoStageFrame,
} from '../../kit';
import { clamp01, cueProgress, cueStage, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  r2,
  STAGE_BOX,
  STAGE_BOX_CAPTION,
  TANK_FRAME,
  ThinkTimerPill,
  WaveBadge,
} from './shared';

/** Helper: renders animated straight wavefronts approaching a vertical barrier and circular diffracted arcs exiting the slit. */
function RippleTankDiffractionSvg({
  width,
  height,
  slitHalf,
  wavelength,
  phase,
  bendStrength,
  showBarrier = true,
  barrierX,
  highlightGap = 0,
  idPrefix,
}: {
  width: number;
  height: number;
  slitHalf: number;
  wavelength: number;
  phase: number;
  bendStrength: number; // 0 = straight through, 1 = full semicircle
  showBarrier?: boolean;
  barrierX: number;
  highlightGap?: number;
  idPrefix: string;
}) {
  const cy = height / 2;
  const xMin = 24;
  const countIn = Math.ceil((barrierX - xMin) / wavelength) + 2;
  const incoming: number[] = [];
  for (let i = -1; i <= countIn; i++) {
    const x = xMin + ((i * wavelength + phase * wavelength) % (barrierX - xMin + wavelength));
    if (x >= xMin - 2 && x <= barrierX - 3) incoming.push(r2(x));
  }

  const outSpan = width - barrierX + 40;
  const countOut = Math.ceil(outSpan / wavelength) + 2;
  const outgoing: number[] = [];
  for (let i = 0; i <= countOut; i++) {
    const r = ((i * wavelength + phase * wavelength) % outSpan);
    if (r >= 6 && r <= outSpan) outgoing.push(r2(r));
  }

  const clipOutId = `${idPrefix}-out`;
  const clipInId = `${idPrefix}-in`;
  const halfAngle = lerp(0.32, Math.PI * 0.49, clamp01(bendStrength));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full block" aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}-water`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <clipPath id={clipInId}>
          <rect x="0" y="0" width={barrierX} height={height} />
        </clipPath>
        <clipPath id={clipOutId}>
          <rect x={barrierX} y="0" width={width - barrierX} height={height} />
        </clipPath>
      </defs>

      {/* Water surface */}
      <rect x="0" y="0" width={width} height={height} rx="14" fill={`url(#${idPrefix}-water)`} />

      {/* Subtle lab grid inside tank */}
      {Array.from({ length: Math.floor(width / 64) }).map((_, i) => (
        <line
          key={`gx-${i}`}
          x1={i * 64}
          y1="0"
          x2={i * 64}
          y2={height}
          stroke="#7DD3FC"
          strokeWidth="1"
          opacity="0.35"
        />
      ))}

      {/* Wave generator bar on left */}
      <rect x="8" y="22" width="12" height={height - 44} rx="6" fill="#0F766E" />

      {/* Incoming linear wavefronts */}
      <g clipPath={`url(#${clipInId})`}>
        {incoming.map((x, i) => (
          <line
            key={`in-${i}`}
            x1={x}
            y1="14"
            x2={x}
            y2={height - 14}
            stroke="#0284C7"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.88"
          />
        ))}
      </g>

      {/* Outgoing waves */}
      <g clipPath={`url(#${clipOutId})`}>
        {outgoing.map((rad, i) => {
          const fade = clamp01(1 - rad / (outSpan * 1.05));
          const op = r2(0.32 + fade * 0.62);
          if (bendStrength <= 0.18) {
            const x = barrierX + rad;
            const spread = slitHalf + rad * 0.08 * bendStrength * 5;
            return (
              <line
                key={`out-l-${i}`}
                x1={r2(x)}
                y1={r2(Math.max(14, cy - spread))}
                x2={r2(x)}
                y2={r2(Math.min(height - 14, cy + spread))}
                stroke="#0D9488"
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity={op}
              />
            );
          }
          if (bendStrength < 0.58) {
            const x = barrierX + rad;
            const halfH = Math.min(height / 2 - 14, slitHalf + rad * 0.42);
            const curve = r2(rad * 0.25 * bendStrength);
            return (
              <path
                key={`out-m-${i}`}
                d={`M ${r2(x - curve * 0.45)} ${r2(cy - halfH)} Q ${r2(x + curve * 0.85)} ${r2(cy)} ${r2(x - curve * 0.45)} ${r2(cy + halfH)}`}
                fill="none"
                stroke="#0D9488"
                strokeWidth="4.2"
                strokeLinecap="round"
                opacity={op}
              />
            );
          }
          const x1 = r2(barrierX + Math.cos(-halfAngle) * rad);
          const y1 = r2(cy + Math.sin(-halfAngle) * rad);
          const x2 = r2(barrierX + Math.cos(halfAngle) * rad);
          const y2 = r2(cy + Math.sin(halfAngle) * rad);
          return (
            <path
              key={`out-a-${i}`}
              d={`M ${x1} ${y1} A ${rad} ${rad} 0 0 1 ${x2} ${y2}`}
              fill="none"
              stroke="#0D9488"
              strokeWidth="4.2"
              strokeLinecap="round"
              opacity={op}
            />
          );
        })}
      </g>

      {/* Barrier walls */}
      {showBarrier && (
        <g>
          <rect
            x={barrierX - 10}
            y="0"
            width="20"
            height={r2(Math.max(0, cy - slitHalf))}
            rx="4"
            fill="#1E293B"
          />
          <rect
            x={barrierX - 10}
            y={r2(Math.min(height, cy + slitHalf))}
            width="20"
            height={r2(Math.max(0, height - (cy + slitHalf)))}
            rx="4"
            fill="#1E293B"
          />
          {highlightGap > 0.02 && (
            <rect
              x={barrierX - 16}
              y={r2(cy - slitHalf - 6)}
              width="32"
              height={r2(slitHalf * 2 + 12)}
              rx="10"
              fill="none"
              stroke="#D97706"
              strokeWidth="3.5"
              strokeDasharray="6 4"
              opacity={r2(highlightGap)}
            />
          )}
        </g>
      )}
    </svg>
  );
}

/* ==================== SAHNE 01 — Bilimsel Keşif Başlıyor ==================== */
export function Scene01DiffractionIntro(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.85) % 1000;
  const gapZoomP = cueProgress(props, 'dar bir geçit', 0.25, 0.72, 2.2);
  const spreadP = cueProgress(props, 'farklı yönlere', 0.55, 0.85, 1.2);
  const showHook = hasReachedCue(props, 'dar bir geçit', 0.25);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Dalga leğeninde dar geçide yaklaşan doğrusal su dalgaları"
      eyebrow="12. Sınıf · Fizik · Dalga Mekaniği"
      title="Dalgalara Ne Oluyor?"
      rightTag="DALGALARIN DAVRANIŞI"
      thumbnail={props.thumbnail}
    >
      <div className={STAGE_BOX}>
        <CinematicCameraLayer
          progress={gapZoomP}
          zoomFrom={1}
          zoomTo={1.08}
          panXFrom={0}
          panXTo={-18}
          className="w-full h-full"
        >
          <div className={`relative w-full h-full ${TANK_FRAME}`}>
            <ParallaxDepthLayer progress={props.progress} depth={0.2} className="w-full h-full">
              <RippleTankDiffractionSvg
                width={1176}
                height={498}
                slitHalf={34}
                wavelength={64}
                phase={phase}
                bendStrength={0.85}
                barrierX={560}
                highlightGap={spreadP}
                idPrefix="s01"
              />
            </ParallaxDepthLayer>

            {/* Clean floating lab badges */}
            <div className="absolute top-5 left-7">
              <WaveBadge text="Doğrusal Dalgalar" tone="sky" />
            </div>
            <CueReveal
              visible={showHook}
              progress={cueProgress(props, 'dar bir geçit', 0.25, 0.45, 0.7)}
              className="absolute bottom-5 left-1/2 -translate-x-1/2"
            >
              <WaveBadge text="Dar geçitten sonra düz mü ilerler, bükülür mü?" tone="amber" />
            </CueReveal>
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 02 — Doğrusal Dalgalar ==================== */
export function Scene02LinearWaves(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.75) % 1000;
  const labelP = cueProgress(props, 'doğrusal dalgalar', 0.35, 0.55, 0.7);
  const showStraight = hasReachedCue(props, 'engel bulunmadığı', 0.65);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Engel olmadan ilerleyen doğrusal su dalgaları"
      eyebrow="Su Dalgalarında Kırınım"
      title="Doğrusal Dalga Cephesi"
      rightTag="DOĞRUSAL DALGALAR"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-4`}>
        <div className={`relative flex-1 min-h-0 ${TANK_FRAME}`}>
          <RippleTankDiffractionSvg
            width={1176}
            height={420}
            slitHalf={210}
            wavelength={74}
            phase={phase}
            bendStrength={0}
            showBarrier={false}
            barrierX={1176}
            idPrefix="s02"
          />
          <div className="absolute bottom-4 left-7 flex items-center gap-3">
            <div className="px-4 py-1.5 rounded-full bg-white/95 border border-sky-300 text-[18px] font-bold text-sky-900">
              İlerleme Yönü →
            </div>
            <CueReveal visible={labelP > 0.05} progress={labelP}>
              <WaveBadge text="Paralel Dalga Cepheleri" tone="teal" />
            </CueReveal>
          </div>
          <CueReveal
            visible={showStraight}
            progress={cueProgress(props, 'engel bulunmadığı', 0.65, 0.85, 0.7)}
            className="absolute top-4 right-6"
          >
            <WaveBadge text="Engel yok → Biçim korunur" tone="slate" />
          </CueReveal>
        </div>

        <div className="grid grid-cols-3 gap-4 shrink-0">
          <div className="rounded-xl bg-white/95 border border-sky-200 px-5 py-3 flex items-center justify-between">
            <span className="text-[19px] font-bold text-slate-700">Dalga şekli</span>
            <span className="text-[20px] font-black text-sky-700">Paralel Doğrular</span>
          </div>
          <div className="rounded-xl bg-white/95 border border-sky-200 px-5 py-3 flex items-center justify-between">
            <span className="text-[19px] font-bold text-slate-700">Cephe aralığı</span>
            <span className="text-[20px] font-black text-teal-700">Sabit (λ)</span>
          </div>
          <div className="rounded-xl bg-white/95 border border-sky-200 px-5 py-3 flex items-center justify-between">
            <span className="text-[19px] font-bold text-slate-700">Ortam</span>
            <span className="text-[20px] font-black text-slate-900">Engelsiz Yüzey</span>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 03 — Kırınımın Oluşması ==================== */
export function Scene03DiffractionOccurs(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.8) % 1000;
  const bendP = cueProgress(props, 'bükülerek yayılmaya', 0.18, 0.55, 1.4);
  const showCirc = hasReachedCue(props, 'dairesel dalga', 0.52);
  const showTitle = hasReachedCue(props, 'kırınım denir', 0.78);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Dar yarıktan geçen doğrusal dalgaların bükülerek daireselleşmesi"
      eyebrow="Su Dalgalarında Kırınım"
      title="Dalga Bükülüyor"
      rightTag="KIRINIM"
      thumbnail={props.thumbnail}
    >
      <div className={STAGE_BOX}>
        <CinematicCameraLayer
          progress={bendP}
          zoomFrom={1}
          zoomTo={1.06}
          panXFrom={10}
          panXTo={-14}
          className="w-full h-full"
        >
          <div className={`relative w-full h-full ${TANK_FRAME}`}>
            <RippleTankDiffractionSvg
              width={1176}
              height={498}
              slitHalf={30}
              wavelength={64}
              phase={phase}
              bendStrength={lerp(0.28, 0.98, easeOutCubic(bendP))}
              barrierX={470}
              highlightGap={showCirc ? 0.9 : 0}
              idPrefix="s03"
            />
            <div className="absolute top-5 left-6">
              <WaveBadge text="Gelen: Doğrusal" tone="sky" />
            </div>
            <CueReveal
              visible={showCirc}
              progress={cueProgress(props, 'dairesel dalga', 0.52, 0.72, 0.7)}
              className="absolute top-5 right-6"
            >
              <WaveBadge text="Çıkan: Dairesel Cepheler" tone="teal" />
            </CueReveal>
            <CueReveal
              visible={showTitle}
              progress={cueProgress(props, 'kırınım denir', 0.78, 0.92, 0.6)}
              className="absolute bottom-6 left-1/2 -translate-x-1/2"
            >
              <div className="px-8 py-2.5 rounded-full bg-teal-700 text-white text-[26px] font-black tracking-wide shadow-md">
                KIRINIM
              </div>
            </CueReveal>
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 04 — Dalga Boyu ve Yarık Genişliği ==================== */
export function Scene04WavelengthVsSlit(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.75) % 1000;
  const show1 = hasReachedCue(props, 'küçükse', 0.22);
  const show2 = hasReachedCue(props, 'yaklaşık eşit', 0.52);
  const show3 = hasReachedCue(props, 'büyükse', 0.76);

  const cards = [
    {
      label: 'λ < w',
      sub: 'Dalga boyu yarıktan küçük',
      result: 'Kırınım çok az',
      tone: 'sky' as const,
      slitHalf: 68,
      wl: 38,
      bend: 0.14,
      active: show1,
      alwaysPrimary: true,
    },
    {
      label: 'λ ≈ w',
      sub: 'Dalga boyu yarığa yakın',
      result: 'Bükülme başlar',
      tone: 'amber' as const,
      slitHalf: 42,
      wl: 50,
      bend: 0.5,
      active: show2,
      alwaysPrimary: false,
    },
    {
      label: 'λ > w',
      sub: 'Dalga boyu yarıktan büyük',
      result: 'Kırınım belirgin',
      tone: 'teal' as const,
      slitHalf: 22,
      wl: 62,
      bend: 0.98,
      active: show3,
      alwaysPrimary: false,
    },
  ];

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Üç farklı yarık genişliği için kırınım karşılaştırması"
      eyebrow="Su Dalgalarında Kırınım"
      title="Kırınım Ne Zaman Artar?"
      rightTag="λ ve w İLİŞKİSİ"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch`}>
        {cards.map((c, idx) => (
          <CueReveal
            key={c.label}
            visible={c.alwaysPrimary ? true : c.active}
            dimWhenHidden={!c.alwaysPrimary}
            progress={1}
            className="min-h-0 flex flex-col rounded-2xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden"
          >
            <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between shrink-0 bg-slate-50">
              <span className="text-[28px] font-black text-slate-900">{c.label}</span>
              <WaveBadge text={c.result} tone={c.tone} />
            </div>
            <div className="flex-1 min-h-0 p-3">
              <RippleTankDiffractionSvg
                width={340}
                height={330}
                slitHalf={c.slitHalf}
                wavelength={c.wl}
                phase={phase}
                bendStrength={c.bend}
                barrierX={142}
                idPrefix={`s04-${idx}`}
              />
            </div>
            <div className="px-5 py-2.5 text-[19px] font-bold text-slate-700 text-center bg-slate-50 border-t border-slate-200 shrink-0">
              {c.sub}
            </div>
          </CueReveal>
        ))}
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 05 — Kırınımı Artıran Etkenler ==================== */
export function Scene05IncreasingDiffraction(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.72) % 1000;
  const st = cueStage(props, [
    { phrase: 'yarık genişliğini küçültmek', fallbackProgress: 0.22 },
    { phrase: 'dalga boyunu büyütmek', fallbackProgress: 0.42 },
    { phrase: 'su leğeninin derinliğini', fallbackProgress: 0.6 },
    { phrase: 'frekansını azalttığımızda', fallbackProgress: 0.78 },
  ]);

  const slitNarrowed = st.stage >= 1;
  const deepWater = st.stage >= 3;
  const lowFreq = st.stage >= 4;

  const slitHalf = slitNarrowed ? 24 : 62;
  const wl = lowFreq ? 78 : deepWater ? 66 : st.stage >= 2 ? 56 : 38;
  const bend = lowFreq ? 1 : deepWater ? 0.92 : st.stage >= 2 ? 0.78 : slitNarrowed ? 0.56 : 0.16;

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Yarık genişliği, derinlik ve frekansın kırınıma etkisi"
      eyebrow="Su Dalgalarında Kırınım"
      title="Kırınımı Nasıl Artırırız?"
      rightTag="ETKİLEŞİMLİ DENEY"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5`}>
        <div className={`col-span-8 min-h-0 relative ${TANK_FRAME}`}>
          <RippleTankDiffractionSvg
            width={770}
            height={498}
            slitHalf={slitHalf}
            wavelength={wl}
            phase={phase}
            bendStrength={bend}
            barrierX={330}
            highlightGap={slitNarrowed ? 0.9 : 0}
            idPrefix="s05"
          />
          <div className="absolute top-4 left-5">
            <WaveBadge text={deepWater ? 'Derinlik: Yüksek' : 'Derinlik: Normal'} tone={deepWater ? 'teal' : 'sky'} />
          </div>
          <div className="absolute bottom-4 left-5">
            <WaveBadge text={lowFreq ? 'Frekans: Düşük (λ büyük)' : 'Frekans: Normal'} tone={lowFreq ? 'amber' : 'slate'} />
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className={`rounded-2xl border-2 p-4 bg-white shadow-sm ${slitNarrowed ? 'border-teal-500' : 'border-slate-200'}`}>
            <div className="text-[20px] font-black text-slate-900">1. Yarığı Daralt</div>
            <div className="text-[18px] font-semibold text-slate-600 mt-1">
              Aralık küçüldükçe dalga cepheleri daha çok bükülür.
            </div>
          </div>

          <CueReveal visible={st.stage >= 2} progress={1}>
            <div className={`rounded-2xl border-2 p-4 bg-white shadow-sm ${deepWater ? 'border-sky-500' : 'border-slate-200'}`}>
              <div className="text-[20px] font-black text-slate-900">2. Derinliği Artır</div>
              <div className="text-[18px] font-semibold text-slate-600 mt-1">
                Derin ortamda dalga hızı ve dalga boyu büyür.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={st.stage >= 4} progress={1}>
            <div className="rounded-2xl border-2 border-amber-500 p-4 bg-amber-50 shadow-sm">
              <div className="text-[20px] font-black text-amber-950">3. Frekansı Azalt</div>
              <div className="text-[18px] font-semibold text-amber-900 mt-1">
                Daha seyrek titreşim, daha büyük dalga boyu demektir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 06 — Dalgakıranlar ==================== */
export function Scene06BreakwaterHarbor(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.72) % 1000;
  const calmShow = hasReachedCue(props, 'geniş bir alana', 0.62);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Liman girişindeki dalgakıranlardan bükülerek yayılan deniz dalgaları"
      eyebrow="Günlük Yaşamda Kırınım"
      title="Limanlar Nasıl Korunur?"
      rightTag="DALGAKIRANLAR"
      thumbnail={props.thumbnail}
    >
      <div className={STAGE_BOX}>
        <SceneRevealMask progress={Math.min(1, props.progress * 2.6 + 0.35)} mode="iris" className="w-full h-full">
          <div className={`relative w-full h-full ${TANK_FRAME}`}>
            <svg viewBox="0 0 1176 498" className="w-full h-full block" aria-hidden="true">
              <defs>
                <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0284C7" stopOpacity="0.32" />
                  <stop offset="48%" stopColor="#38BDF8" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.55" />
                </linearGradient>
                <clipPath id="harborClip">
                  <rect x="490" y="0" width="686" height="498" />
                </clipPath>
              </defs>
              <rect x="0" y="0" width="1176" height="498" fill="url(#seaGrad)" />

              {/* Open sea incoming swells */}
              {Array.from({ length: 8 }).map((_, i) => {
                const x = 30 + ((i * 64 + phase * 64) % 455);
                return (
                  <line
                    key={`sw-${i}`}
                    x1={r2(x)}
                    y1="20"
                    x2={r2(x)}
                    y2="478"
                    stroke="#0369A1"
                    strokeWidth="5"
                    strokeLinecap="round"
                    opacity="0.78"
                  />
                );
              })}

              {/* Diffracted calmer arcs inside harbor */}
              <g clipPath="url(#harborClip)">
                {Array.from({ length: 9 }).map((_, i) => {
                  const rad = 28 + ((i * 64 + phase * 64) % 580);
                  const x1 = r2(490 + Math.cos(-1.45) * rad);
                  const y1 = r2(249 + Math.sin(-1.45) * rad);
                  const x2 = r2(490 + Math.cos(1.45) * rad);
                  const y2 = r2(249 + Math.sin(1.45) * rad);
                  const op = r2(Math.max(0.18, 0.72 - rad / 760));
                  return (
                    <path
                      key={`ha-${i}`}
                      d={`M ${x1} ${y1} A ${r2(rad)} ${r2(rad)} 0 0 1 ${x2} ${y2}`}
                      fill="none"
                      stroke="#0D9488"
                      strokeWidth="4"
                      opacity={op}
                    />
                  );
                })}
              </g>

              {/* Breakwater stone piers */}
              <rect x="468" y="0" width="44" height="196" rx="10" fill="#475569" stroke="#1E293B" strokeWidth="3" />
              <rect x="468" y="302" width="44" height="196" rx="10" fill="#475569" stroke="#1E293B" strokeWidth="3" />

              {/* Harbor quay strip on right */}
              <rect x="1080" y="0" width="96" height="498" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
              <text x="1128" y="256" textAnchor="middle" fill="#334155" fontSize="22" fontWeight="800" transform="rotate(-90 1128 256)">
                LİMAN KIYISI
              </text>

              {/* Safe boat markers (simple geometric silhouettes) */}
              <g transform="translate(890, 145)">
                <rect x="-42" y="-14" width="84" height="28" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
                <text x="0" y="7" textAnchor="middle" fill="#0F766E" fontSize="18" fontWeight="800">Gemi</text>
              </g>
              <g transform="translate(920, 355)">
                <rect x="-42" y="-14" width="84" height="28" rx="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
                <text x="0" y="7" textAnchor="middle" fill="#0F766E" fontSize="18" fontWeight="800">Gemi</text>
              </g>

              {/* Labels */}
              <rect x="28" y="24" width="210" height="40" rx="20" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
              <text x="133" y="51" textAnchor="middle" fill="#0C4A6E" fontSize="19" fontWeight="800">Açık Deniz Dalgaları</text>

              <rect x="536" y="24" width="180" height="40" rx="20" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
              <text x="626" y="51" textAnchor="middle" fill="#1E293B" fontSize="19" fontWeight="800">Dalgakıran</text>
            </svg>

            <CueReveal
              visible={calmShow}
              progress={cueProgress(props, 'geniş bir alana', 0.62, 0.85, 0.7)}
              className="absolute bottom-5 left-1/2 -translate-x-1/2"
            >
              <WaveBadge text="Enerji geniş alana dağılır → Liman içi daha sakin kalır" tone="teal" />
            </CueReveal>
          </div>
        </SceneRevealMask>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 07 — Ev Deneyi (Düşünme Sorusu) ==================== */
export function Scene07HomeExperiment(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.7) % 1000;
  // Exact pauseAfterSec-safe fallback computed from narrationSegments (question + 4s pause)
  const answerP = hasReachedCue(props, 'aralık genişken', 0.72);
  const narrowP = cueProgress(props, 'yavaşça küçült', 0.35, 0.56, 1.4);
  const slitHalf = answerP ? 24 : lerp(78, 38, narrowP);
  const bend = answerP ? 0.96 : lerp(0.14, 0.45, narrowP);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Cetvel ve iki silgi ile kırınım deneyi tahmini"
      eyebrow="Düşün & Tahmin Et"
      title="Sen de Deneyebilirsin"
      rightTag="DENEY SORUSU"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX_CAPTION} grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5`}>
        <div className={`col-span-7 min-h-0 relative ${TANK_FRAME}`}>
          <RippleTankDiffractionSvg
            width={670}
            height={446}
            slitHalf={slitHalf}
            wavelength={56}
            phase={phase}
            bendStrength={bend}
            barrierX={290}
            highlightGap={narrowP > 0.3 ? 0.85 : 0}
            idPrefix="s07"
          />
          <div className="absolute top-3 left-4">
            <WaveBadge text="Cetvel (Kaynak)" tone="sky" />
          </div>
          <div className="absolute bottom-3 left-4">
            <WaveBadge text="İki Silgi (Geçit)" tone="slate" />
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-amber-300 p-5 shadow-sm">
            <div className="text-[18px] font-extrabold text-amber-800 uppercase tracking-wider">Tahmin Sorusu</div>
            <div className="text-[23px] font-black text-slate-900 leading-snug mt-2">
              Silgiler arasındaki mesafe küçüldükçe dalgaların şekli nasıl değişir?
            </div>
          </div>

          <div className="flex justify-center mt-2">
            <ThinkTimerPill
              props={props}
              answerPhrase="aralık genişken"
              fallbackProgress={0.72}
              pauseSec={4}
            />
          </div>

          <CueReveal visible={answerP} progress={answerP ? 1 : 0}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-5 shadow-sm">
              <div className="text-[18px] font-extrabold text-teal-800 uppercase tracking-wider">Cevap</div>
              <div className="text-[20px] font-bold text-teal-950 leading-snug mt-1.5">
                Aralık genişken düz kalır; dalga boyuna yaklaştığında bükülerek dairesel yayılır.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
