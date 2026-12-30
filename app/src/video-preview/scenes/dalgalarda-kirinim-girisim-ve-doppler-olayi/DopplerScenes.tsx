'use client';

import React from 'react';
import {
  CinematicCameraLayer,
  ParallaxDepthLayer,
  VideoStageFrame,
} from '../../kit';
import { clamp01, cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';
import { CueReveal, OPTIC_WINDOW, r2, STAGE_BOX, TANK_FRAME, WaveBadge } from './shared';

/** Helper: animated moving ambulance with physically accurate Doppler wavefront circles. */
function DopplerAmbulanceSvg({
  sourceX,
  direction = 1, // 1 = right (toward observer on right), -1 = left (away)
  observerX = 940,
  speedShift = 18, // wavefront center offset simulating Doppler compression/expansion
  phase,
  label = 'Gözlemci',
  equalSpeed = false,
}: {
  sourceX: number;
  direction?: number;
  observerX?: number;
  speedShift?: number;
  phase: number;
  label?: string;
  equalSpeed?: boolean;
}) {
  const cy = 220;
  return (
    <svg viewBox="0 0 1120 380" className="w-full h-full block" aria-hidden="true">
      {/* Sky / road light backdrop */}
      <rect x="0" y="0" width="1120" height="380" rx="14" fill="#F0F9FF" />
      <rect x="0" y="258" width="1120" height="122" fill="#E2E8F0" />
      <line x1="0" y1="316" x2="1120" y2="316" stroke="#94A3B8" strokeWidth="4" strokeDasharray="24 18" />

      {/* Emitted wavefront circles shifted behind moving source */}
      {Array.from({ length: 7 }).map((_, i) => {
        const age = i + (phase % 1);
        const rad = age * 46;
        const emitX = equalSpeed ? sourceX : sourceX - direction * age * speedShift;
        return (
          <circle
            key={`dw-${i}`}
            cx={r2(emitX)}
            cy={cy}
            r={r2(rad)}
            fill="none"
            stroke={direction > 0 ? '#0284C7' : '#D97706'}
            strokeWidth="3.2"
            opacity={r2(clamp01(0.85 - age / 7.5))}
          />
        );
      })}

      {/* Simple clean ambulance geometric body */}
      <g transform={`translate(${r2(sourceX)}, 206)`}>
        <rect x="-54" y="-26" width="108" height="58" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
        <rect x="18" y="-16" width="28" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
        {/* Medical cross */}
        <rect x="-32" y="-10" width="10" height="26" rx="2" fill="#E11D48" />
        <rect x="-40" y="-2" width="26" height="10" rx="2" fill="#E11D48" />
        {/* Siren beacon */}
        <rect x="-8" y="-38" width="18" height="12" rx="4" fill="#EF4444" />
        {/* Wheels */}
        <circle cx="-30" cy="36" r="13" fill="#1E293B" />
        <circle cx="30" cy="36" r="13" fill="#1E293B" />
        <text x="0" y="-50" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
          Ambulans
        </text>
      </g>

      {/* Stationary or moving observer */}
      <g transform={`translate(${r2(observerX)}, 204)`}>
        <circle cx="0" cy="-24" r="15" fill="#0F766E" />
        <rect x="-14" y="-6" width="28" height="44" rx="10" fill="#0D9488" />
        <text x="0" y="64" textAnchor="middle" fill="#115E59" fontSize="19" fontWeight="900">
          {label}
        </text>
      </g>
    </svg>
  );
}

/** Helper: light spectrum bar with movable dark absorption lines. */
function SpectrumShiftSvg({ shiftPx, title }: { shiftPx: number; title: string }) {
  const baseLines = [180, 290, 440, 560, 710, 840];
  return (
    <svg viewBox="0 0 1040 190" className="w-full h-full block" aria-hidden="true">
      <defs>
        <linearGradient id="visibleSpec" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="18%" stopColor="#2563EB" />
          <stop offset="38%" stopColor="#06B6D4" />
          <stop offset="56%" stopColor="#22C55E" />
          <stop offset="74%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
      </defs>
      <text x="520" y="28" textAnchor="middle" fill="#E2E8F0" fontSize="20" fontWeight="800">
        {title}
      </text>
      <rect x="60" y="48" width="920" height="86" rx="12" fill="url(#visibleSpec)" stroke="#CBD5E1" strokeWidth="2.5" />

      {/* Reference dashed lines */}
      {baseLines.map((x, i) => (
        <line key={`ref-${i}`} x1={x} y1="44" x2={x} y2="140" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="5 5" opacity="0.5" />
      ))}

      {/* Shifted spectral absorption lines */}
      {baseLines.map((x, i) => (
        <rect key={`abs-${i}`} x={r2(x + shiftPx - 4)} y="48" width="8" height="86" fill="#0F172A" />
      ))}

      <text x="80" y="170" fill="#93C5FD" fontSize="18" fontWeight="800">Kısa λ (Mavi)</text>
      <text x="960" y="170" textAnchor="end" fill="#FCA5A5" fontSize="18" fontWeight="800">Uzun λ (Kırmızı)</text>
    </svg>
  );
}

/* ==================== SAHNE 32 — Ambulans Yaklaşıyor ==================== */
export function Scene32AmbulanceApproach(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 1.1) % 1000;
  const sourceX = lerp(210, 680, clamp01(props.progress * 0.92));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Sabit gözlemciye yaklaşan ambulans ve ses dalgaları"
      eyebrow="Doppler Olayı"
      title="Siren Neden Değişiyor?"
      rightTag="DOPPLER GİRİŞ"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <CinematicCameraLayer progress={props.progress} zoomFrom={1} zoomTo={1.04} className="flex-1 min-h-0">
          <div className={`w-full h-full ${TANK_FRAME}`}>
            <ParallaxDepthLayer progress={props.progress} depth={0.2} className="w-full h-full">
              <DopplerAmbulanceSvg sourceX={sourceX} observerX={940} direction={1} speedShift={18} phase={phase} />
            </ParallaxDepthLayer>
          </div>
        </CinematicCameraLayer>
        <div className="flex justify-center shrink-0">
          <WaveBadge text="Siren mi değişiyor, yoksa bizim duyduğumuz ses mi?" tone="amber" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 33 — Doppler Olayının Tanımı ==================== */
export function Scene33DopplerDefinition(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 1.0) % 1000;
  const show1842 = hasReachedCue(props, '1842', 0.48);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Christian Doppler ve bağıl hareket tanımı"
      eyebrow="Doppler Olayı"
      title="Doppler Olayı"
      rightTag="DOPPLER = BAĞIL HAREKET"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5`}>
        <div className={`col-span-8 min-h-0 ${TANK_FRAME}`}>
          <DopplerAmbulanceSvg sourceX={440} observerX={920} direction={1} speedShift={16} phase={phase} />
        </div>
        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-teal-400 p-5 shadow-sm">
            <div className="text-[21px] font-black text-teal-950">Bağıl Hareket</div>
            <div className="text-[19px] font-semibold text-slate-700 mt-1.5">
              Kaynak ile gözlemci arasındaki uzaklık değişirse algılanan frekans değişir.
            </div>
          </div>
          <CueReveal visible={show1842} progress={1}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-5 shadow-sm">
              <div className="text-[21px] font-black text-sky-950">Christian Doppler (1842)</div>
              <div className="text-[18px] font-bold text-sky-900 mt-1">
                Olayı ilk kez sistemli olarak açıklayan fizikçi.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 34 — Yaklaşan Kaynak ==================== */
export function Scene34ApproachingSource(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 1.15) % 1000;
  const sourceX = lerp(240, 590, clamp01(props.progress));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Yaklaşan kaynakta ön dalga cephelerinin sıkışması ve frekansın artması"
      eyebrow="Doppler Olayı"
      title="Kaynak Yaklaşırken"
      rightTag="λ AZALIR → f ARTAR"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${TANK_FRAME}`}>
          <DopplerAmbulanceSvg sourceX={sourceX} observerX={940} direction={1} speedShift={24} phase={phase} />
        </div>
        <div className="flex justify-center gap-4 shrink-0">
          <WaveBadge text="Öndeki dalgalar sıkışır (λ küçülür)" tone="sky" />
          <WaveBadge text="Frekans artar → Ses daha ince duyulur" tone="teal" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 35 — Uzaklaşan Kaynak ==================== */
export function Scene35RecedingSource(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 1.05) % 1000;
  const sourceX = lerp(520, 820, clamp01(props.progress));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Uzaklaşan kaynakta arka dalgaların seyrekleşmesi ve frekansın azalması"
      eyebrow="Doppler Olayı"
      title="Kaynak Uzaklaşırken"
      rightTag="λ ARTAR → f AZALIR"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${TANK_FRAME}`}>
          <DopplerAmbulanceSvg sourceX={sourceX} observerX={180} direction={1} speedShift={24} phase={phase} />
        </div>
        <div className="flex justify-center gap-4 shrink-0">
          <WaveBadge text="Arkadan gelen dalgalar seyrekleşir (λ büyür)" tone="amber" />
          <WaveBadge text="Frekans azalır → Ses daha kalın duyulur" tone="rose" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 36 — Bağıl Hız Sıfırsa ==================== */
export function Scene36ZeroRelativeSpeed(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.95) % 1000;
  const shift = lerp(0, 260, clamp01(props.progress));

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Aynı yönde ve eşit hızla giden kaynak ile gözlemcide Doppler oluşmaması"
      eyebrow="Kavram Kontrolü"
      title="Her Hareket Doppler Oluşturur mu?"
      rightTag="BAĞIL HIZ = 0 → DOPPLER YOK"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${TANK_FRAME}`}>
          <DopplerAmbulanceSvg
            sourceX={220 + shift}
            observerX={680 + shift}
            direction={1}
            speedShift={0}
            equalSpeed
            phase={phase}
            label="Gözlemci (v)"
          />
        </div>
        <div className="flex justify-center shrink-0">
          <WaveBadge text="Aynı hız ve aynı yön → Mesafe sabit → Doppler etkisi gözlenmez" tone="slate" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 37 — Maviye Kayma ==================== */
export function Scene37Blueshift(props: PreviewSceneProps) {
  const shiftP = cueProgress(props, 'mavi ucuna', 0.42, 0.78, 1.4);
  const starX = lerp(220, 420, shiftP);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Dünya'ya yaklaşan yıldız ışığının tayfta maviye kayması"
      eyebrow="Işıkta Doppler Olayı"
      title="Yıldız Bize Yaklaşıyorsa"
      rightTag="MAVİYE KAYMA"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-4`}>
        <div className={`flex-1 min-h-0 p-4 flex flex-col gap-3 ${OPTIC_WINDOW}`}>
          <svg viewBox="0 0 1040 160" className="w-full h-[140px] shrink-0 block" aria-hidden="true">
            <circle cx={r2(starX)} cy="80" r="34" fill="#60A5FA" opacity="0.32" />
            <circle cx={r2(starX)} cy="80" r="18" fill="#EFF6FF" />
            <text x={r2(starX)} y="138" textAnchor="middle" fill="#BFDBFE" fontSize="18" fontWeight="800">Yaklaşan Yıldız →</text>
            <circle cx="880" cy="80" r="26" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth="3" />
            <text x="880" y="138" textAnchor="middle" fill="#E0F2FE" fontSize="18" fontWeight="800">Dünya</text>
          </svg>
          <div className="flex-1 min-h-0">
            <SpectrumShiftSvg shiftPx={lerp(0, -68, shiftP)} title="Tayf Çizgileri Mavi Uca Kayar" />
          </div>
        </div>
        <div className="flex justify-center shrink-0">
          <WaveBadge text="Yaklaşan ışık kaynağında λ küçülür, frekans artar (Maviye Kayma)" tone="sky" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 38 — Kırmızıya Kayma ==================== */
export function Scene38Redshift(props: PreviewSceneProps) {
  const shiftP = cueProgress(props, 'kırmızı ucuna', 0.34, 0.72, 1.4);
  const galX = lerp(420, 200, shiftP);
  const showHubble = hasReachedCue(props, 'hubble', 0.62);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Uzaklaşan galaksi ışığının kırmızıya kayması ve genişleyen evren"
      eyebrow="Işıkta Doppler Olayı"
      title="Galaksi Uzaklaşıyorsa"
      rightTag="KIRMIZIYA KAYMA"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-4`}>
        <div className={`flex-1 min-h-0 p-4 flex flex-col gap-3 ${OPTIC_WINDOW}`}>
          <svg viewBox="0 0 1040 160" className="w-full h-[140px] shrink-0 block" aria-hidden="true">
            <ellipse cx={r2(galX)} cy="80" rx="48" ry="20" fill="#F87171" opacity="0.45" />
            <ellipse cx={r2(galX)} cy="80" rx="22" ry="10" fill="#FEF2F2" />
            <text x={r2(galX)} y="138" textAnchor="middle" fill="#FECACA" fontSize="18" fontWeight="800">← Uzaklaşan Galaksi</text>
            <circle cx="880" cy="80" r="26" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth="3" />
            <text x="880" y="138" textAnchor="middle" fill="#E0F2FE" fontSize="18" fontWeight="800">Dünya</text>
          </svg>
          <div className="flex-1 min-h-0">
            <SpectrumShiftSvg shiftPx={lerp(0, 72, shiftP)} title="Tayf Çizgileri Kırmızı Uca Kayar" />
          </div>
        </div>
        <div className="flex justify-center shrink-0">
          <CueReveal visible={showHubble} progress={1}>
            <WaveBadge text="Edwin Hubble: Kırmızıya kayma evrenin genişlediğinin kanıtıdır" tone="rose" />
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 39 — Trafik Radarları ==================== */
export function Scene39TrafficRadar(props: PreviewSceneProps) {
  const pulse = (props.sceneTime * 0.9) % 1;
  const carX = lerp(840, 560, clamp01(props.progress * 0.85));
  const waveX = pulse < 0.5 ? lerp(210, carX, pulse * 2) : lerp(carX, 210, (pulse - 0.5) * 2);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Trafik polis radarının Doppler etkisiyle araç süratini ölçmesi"
      eyebrow="Teknolojide Doppler"
      title="Radarlar Hızı Nasıl Ölçer?"
      rightTag="TRAFİK RADARLARI"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${TANK_FRAME}`}>
          <svg viewBox="0 0 1120 420" className="w-full h-full block" aria-hidden="true">
            <rect x="0" y="0" width="1120" height="420" fill="#F8FAFC" />
            <rect x="0" y="290" width="1120" height="130" fill="#E2E8F0" />
            <line x1="0" y1="355" x2="1120" y2="355" stroke="#94A3B8" strokeWidth="4" strokeDasharray="24 18" />

            {/* Radar unit */}
            <rect x="110" y="185" width="90" height="84" rx="14" fill="#1E293B" stroke="#0284C7" strokeWidth="3" />
            <text x="155" y="220" textAnchor="middle" fill="#38BDF8" fontSize="18" fontWeight="900">RADAR</text>
            <text x="155" y="248" textAnchor="middle" fill="#FDE68A" fontSize="22" fontWeight="900">92 km/s</text>

            {/* Traveling EM pulse */}
            <line x1="205" y1="226" x2={r2(carX - 60)} y2="226" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="8 8" />
            <circle cx={r2(waveX)} cy="226" r="16" fill={pulse < 0.5 ? '#0284C7' : '#059669'} opacity="0.28" />
            <circle cx={r2(waveX)} cy="226" r="8" fill={pulse < 0.5 ? '#0284C7' : '#059669'} />

            {/* Moving car */}
            <g transform={`translate(${r2(carX)}, 236)`}>
              <rect x="-58" y="-20" width="116" height="44" rx="10" fill="#0D9488" stroke="#0F172A" strokeWidth="3" />
              <rect x="-32" y="-42" width="64" height="24" rx="8" fill="#CCFBF1" stroke="#0F172A" strokeWidth="2.5" />
              <circle cx="-34" cy="28" r="12" fill="#1E293B" />
              <circle cx="34" cy="28" r="12" fill="#1E293B" />
              <text x="0" y="-54" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">← Araç</text>
            </g>
          </svg>
        </div>
        <div className="flex justify-center shrink-0">
          <WaveBadge text="Yansıyan elektromanyetik dalganın frekans değişiminden sürat ölçülür" tone="teal" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 40 — Tıpta Doppler ==================== */
export function Scene40MedicalDoppler(props: PreviewSceneProps) {
  const flow = (props.sceneTime * 110) % 420;
  const showPhoto = hasReachedCue(props, 'akış hızını', 0.45);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Kan akışını ölçen renkli Doppler ultrason görüntüsü"
      eyebrow="Tıpta Doppler"
      title="Kan Akışını Görebilir miyiz?"
      rightTag="DOPPLER ULTRASON"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch`}>
        <div className={`col-span-5 min-h-0 flex flex-col rounded-2xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden`}>
          <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-[20px] font-black text-slate-900 shrink-0">
            Damar İçi Kan Hücreleri
          </div>
          <div className="flex-1 min-h-0 p-3">
            <svg viewBox="0 0 420 340" className="w-full h-full block" aria-hidden="true">
              <rect x="0" y="0" width="420" height="340" rx="12" fill="#FFF1F2" />
              {/* Blood vessel walls */}
              <rect x="0" y="135" width="420" height="110" fill="#FFE4E6" stroke="#BE123C" strokeWidth="4" />
              {/* Moving red blood cells */}
              {[0, 90, 180, 270, 360].map((ox, i) => {
                const x = (ox + flow) % 420;
                return <ellipse key={i} cx={r2(x)} cy={175 + (i % 2) * 30} rx="18" ry="11" fill="#E11D48" />;
              })}
              {/* Ultrasound probe at top */}
              <rect x="165" y="14" width="90" height="44" rx="10" fill="#1E293B" />
              <text x="210" y="42" textAnchor="middle" fill="#38BDF8" fontSize="18" fontWeight="800">Prob</text>
              <line x1="210" y1="62" x2="210" y2="148" stroke="#0284C7" strokeWidth="4" strokeDasharray="8 6" />
              <text x="210" y="295" textAnchor="middle" fill="#9F1239" fontSize="19" fontWeight="800">
                Yansıyan dalga frekansı değişir
              </text>
            </svg>
          </div>
        </div>

        <CueReveal
          visible={showPhoto}
          dimWhenHidden
          progress={1}
          className="col-span-7 min-h-0 flex flex-col rounded-2xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
            <span className="text-[20px] font-black text-slate-900">Gerçek Renkli Doppler Ultrason</span>
            <WaveBadge text="Karotis Arter" tone="sky" />
          </div>
          <div className="flex-1 min-h-0 bg-slate-100 p-2 flex items-center justify-center overflow-hidden">
            <img
              src={videoAssetUrl('dalgalarda-kirinim-girisim-ve-doppler-olayi/doppler-ultrasound.jpg')}
              alt="Sol ana karotis arterde renkli Doppler ultrason görüntüsü"
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          </div>
          <div className="px-4 py-2 text-[18px] font-bold text-slate-700 text-center bg-slate-50 border-t border-slate-200 shrink-0">
            Renkler kanın proba doğru veya probdan uzağa akışını gösterir
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 41 — Önemli Not ==================== */
export function Scene41RealVsPerceived(props: PreviewSceneProps) {
  const showSpectrum = hasReachedCue(props, 'yıldızın gerçek renginin', 0.56);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Doppler olayında gerçek frekansın değişmemesi, algılanan frekansın değişmesi"
      eyebrow="Kritik Kavram Ayrımı"
      title="Gerçek Frekans Değişir mi?"
      rightTag="GERÇEK f SABİT"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 content-center`}>
        <div className="rounded-2xl bg-white border-2 border-teal-500 p-7 shadow-sm flex flex-col justify-center gap-4">
          <WaveBadge text="Değişmeyen Özellik" tone="teal" />
          <div className="text-[30px] font-black text-slate-900 leading-tight">
            Kaynağın ürettiği gerçek frekans değişmez.
          </div>
          <div className="text-[20px] font-semibold text-slate-700">
            Ambulansın sireni sabit periyotla ses dalgası üretmeye devam eder.
          </div>
        </div>

        <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 p-7 shadow-sm flex flex-col justify-center gap-4">
          <WaveBadge text="Değişen Özellik" tone="amber" />
          <div className="text-[30px] font-black text-amber-950 leading-tight">
            Gözlemcinin algıladığı frekans değişir.
          </div>
          <div className="text-[20px] font-semibold text-amber-900">
            Bağıl hareket nedeniyle dalgalar sıklaşır veya seyrekleşir.
          </div>
        </div>

        <CueReveal visible={showSpectrum} progress={1} className="col-span-2">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 px-7 py-4 text-center text-[21px] font-black text-sky-950">
            Maviye ve kırmızıya kayma, yıldızın gerçek renginin değişmesi değil; tayf çizgilerinin yer değiştirmesidir.
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}
