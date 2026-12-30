'use client';

import React from 'react';
import { CinematicCameraLayer, VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { buildSinePath, CueReveal, r2, STAGE_BOX, TANK_FRAME, WaveBadge } from './shared';

/** Helper: two circular point-source wave rings on a light water tank. */
function TwoSourceWaveSvg({
  width,
  height,
  s1y,
  s2y,
  sx,
  wavelength,
  phase,
  showLines = false,
  highlightCenter = false,
  idPrefix,
}: {
  width: number;
  height: number;
  s1y: number;
  s2y: number;
  sx: number;
  wavelength: number;
  phase: number;
  showLines?: boolean;
  highlightCenter?: boolean;
  idPrefix: string;
}) {
  const cy = (s1y + s2y) / 2;
  const maxR = Math.hypot(width, height) * 0.72;
  const count = Math.ceil(maxR / wavelength);
  const rings: number[] = [];
  for (let i = 0; i < count; i++) {
    const r = i * wavelength + (phase % 1) * wavelength;
    if (r > 10 && r < maxR) rings.push(r2(r));
  }

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full block" aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#CCFBF1" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width={width} height={height} rx="14" fill={`url(#${idPrefix}-bg)`} />

      {/* Concentric rings from S1 & S2 */}
      {rings.map((rad, i) => (
        <g key={`r-${i}`}>
          <circle
            cx={sx}
            cy={s1y}
            r={rad}
            fill="none"
            stroke="#0284C7"
            strokeWidth="2.8"
            opacity={r2(clamp01(0.75 - rad / (maxR * 1.15)))}
          />
          <circle
            cx={sx}
            cy={s2y}
            r={rad}
            fill="none"
            stroke="#0D9488"
            strokeWidth="2.8"
            opacity={r2(clamp01(0.75 - rad / (maxR * 1.15)))}
          />
        </g>
      ))}

      {/* Schematic antinodal (katar) & nodal (düğüm) lines */}
      {showLines && (
        <g>
          {/* Central line (0. katar) */}
          <line
            x1={sx - 30}
            y1={cy}
            x2={width - 20}
            y2={cy}
            stroke={highlightCenter ? '#D97706' : '#0F766E'}
            strokeWidth={highlightCenter ? 6 : 4}
            strokeLinecap="round"
          />
          {/* Nodal dashed curves */}
          <path
            d={`M ${sx + 20} ${cy - 28} Q ${width * 0.45} ${cy - 68} ${width - 20} ${cy - 110}`}
            fill="none"
            stroke="#E11D48"
            strokeWidth="3.5"
            strokeDasharray="10 8"
          />
          <path
            d={`M ${sx + 20} ${cy + 28} Q ${width * 0.45} ${cy + 68} ${width - 20} ${cy + 110}`}
            fill="none"
            stroke="#E11D48"
            strokeWidth="3.5"
            strokeDasharray="10 8"
          />
          {/* First katar curves */}
          <path
            d={`M ${sx + 20} ${cy - 56} Q ${width * 0.45} ${cy - 135} ${width - 20} ${cy - 210}`}
            fill="none"
            stroke="#0F766E"
            strokeWidth="3.5"
          />
          <path
            d={`M ${sx + 20} ${cy + 56} Q ${width * 0.45} ${cy + 135} ${width - 20} ${cy + 210}`}
            fill="none"
            stroke="#0F766E"
            strokeWidth="3.5"
          />
        </g>
      )}

      {/* Point sources S1 & S2 */}
      <circle cx={sx} cy={s1y} r="13" fill="#0369A1" stroke="#FFFFFF" strokeWidth="3.5" />
      <text x={sx - 34} y={s1y + 7} fill="#0C4A6E" fontSize="22" fontWeight="900">K₁</text>
      <circle cx={sx} cy={s2y} r="13" fill="#0F766E" stroke="#FFFFFF" strokeWidth="3.5" />
      <text x={sx - 34} y={s2y + 7} fill="#115E59" fontSize="22" fontWeight="900">K₂</text>
    </svg>
  );
}

/* ==================== SAHNE 08 — İki Dalga Kaynağı ==================== */
export function Scene08TwoSources(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.65) % 1000;
  const showMeet = hasReachedCue(props, 'aynı bölgede', 0.52);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="İki noktasal kaynaktan yayılan dairesel su dalgaları"
      eyebrow="Su Dalgalarında Girişim"
      title="İki Kaynak, Tek Yüzey"
      rightTag="İKİ NOKTASAL KAYNAK"
      thumbnail={props.thumbnail}
    >
      <div className={STAGE_BOX}>
        <div className={`relative w-full h-full ${TANK_FRAME}`}>
          <TwoSourceWaveSvg
            width={1176}
            height={498}
            sx={170}
            s1y={145}
            s2y={353}
            wavelength={64}
            phase={phase}
            idPrefix="s08"
          />
          <div className="absolute top-5 right-6">
            <WaveBadge text="Eş zamanlı iki dairesel kaynak" tone="sky" />
          </div>
          <CueReveal
            visible={showMeet}
            progress={cueProgress(props, 'aynı bölgede', 0.52, 0.72, 0.7)}
            className="absolute bottom-5 left-1/2 -translate-x-1/2"
          >
            <WaveBadge text="Dalgalar karşılaştığında ne olur?" tone="amber" />
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 09 — Yapıcı Girişim ==================== */
export function Scene09ConstructiveInterference(props: PreviewSceneProps) {
  const p = cueProgress(props, 'aynı noktada karşılaşırsa', 0.12, 0.52, 1.4);
  const phase = props.sceneTime * 2.4;
  const showKatar = hasReachedCue(props, 'dalga katarı', 0.72);
  const offset = lerp(70, 0, p);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="İki dalga tepesinin üst üste gelerek genliği büyütmesi"
      eyebrow="Su Dalgalarında Girişim"
      title="Dalgalar Birleşirse"
      rightTag="YAPICI GİRİŞİM"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5`}>
        <div className={`col-span-8 min-h-0 p-4 flex flex-col justify-between ${TANK_FRAME}`}>
          <svg viewBox="0 0 740 440" className="w-full h-full block" aria-hidden="true">
            <line x1="20" y1="88" x2="720" y2="88" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
            <line x1="20" y1="208" x2="720" y2="208" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
            <line x1="20" y1="348" x2="720" y2="348" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 6" />

            <text x="24" y="34" fill="#0369A1" fontSize="20" fontWeight="800">1. Dalga (Tepe)</text>
            <path d={buildSinePath(20, 720, 88, 36, 180, phase - offset * 0.04)} fill="none" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />

            <text x="24" y="154" fill="#0F766E" fontSize="20" fontWeight="800">2. Dalga (Tepe)</text>
            <path d={buildSinePath(20, 720, 208, 36, 180, phase + offset * 0.04)} fill="none" stroke="#0D9488" strokeWidth="5" strokeLinecap="round" />

            <text x="24" y="274" fill="#065F46" fontSize="21" fontWeight="900">Bileşke Dalga (Güçlenmiş Genlik)</text>
            <path d={buildSinePath(20, 720, 348, lerp(36, 70, p), 180, phase)} fill="none" stroke="#059669" strokeWidth="6.5" strokeLinecap="round" />
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-teal-300 p-5 shadow-sm">
            <div className="text-[22px] font-black text-slate-900">Tepe + Tepe</div>
            <div className="text-[19px] font-semibold text-slate-700 mt-1.5">
              İki dalga tepesi aynı noktada birbirini güçlendirir.
            </div>
          </div>
          <div className="rounded-2xl bg-white border-2 border-sky-300 p-5 shadow-sm">
            <div className="text-[22px] font-black text-slate-900">Çukur + Çukur</div>
            <div className="text-[19px] font-semibold text-slate-700 mt-1.5">
              İki çukur karşılaştığında da titreşim büyür.
            </div>
          </div>
          <CueReveal visible={showKatar} progress={1}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 shadow-sm">
              <div className="text-[20px] font-black text-emerald-950">Dalga Katarı (Karın)</div>
              <div className="text-[18px] font-bold text-emerald-900 mt-1">
                Maksimum genlikli titreşim noktalarıdır.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 10 — Yıkıcı Girişim ==================== */
export function Scene10DestructiveInterference(props: PreviewSceneProps) {
  const cancelP = cueProgress(props, 'tamamen söndürürler', 0.42, 0.72, 1.3);
  const phase = props.sceneTime * 2.3;
  const showNode = hasReachedCue(props, 'düğüm çizgisi', 0.76);
  const sumAmp = lerp(34, 2, cancelP);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Bir dalga tepesi ile bir dalga çukurunun birbirini söndürmesi"
      eyebrow="Su Dalgalarında Girişim"
      title="Dalgalar Birbirini Söndürürse"
      rightTag="YIKICI GİRİŞİM"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5`}>
        <div className={`col-span-8 min-h-0 p-4 flex flex-col justify-between ${TANK_FRAME}`}>
          <svg viewBox="0 0 740 440" className="w-full h-full block" aria-hidden="true">
            <line x1="20" y1="88" x2="720" y2="88" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
            <line x1="20" y1="208" x2="720" y2="208" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
            <line x1="20" y1="348" x2="720" y2="348" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 6" />

            <text x="24" y="34" fill="#0369A1" fontSize="20" fontWeight="800">1. Dalga (Tepe)</text>
            <path d={buildSinePath(20, 720, 88, 36, 180, phase)} fill="none" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />

            <text x="24" y="154" fill="#BE123C" fontSize="20" fontWeight="800">2. Dalga (Çukur)</text>
            <path d={buildSinePath(20, 720, 208, 36, 180, phase + Math.PI)} fill="none" stroke="#E11D48" strokeWidth="5" strokeLinecap="round" />

            <text x="24" y="294" fill="#9F1239" fontSize="21" fontWeight="900">Bileşke Yüzey (Söndürme)</text>
            <path d={buildSinePath(20, 720, 348, sumAmp, 180, phase)} fill="none" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-rose-300 p-5 shadow-sm">
            <div className="text-[22px] font-black text-slate-900">Tepe + Çukur</div>
            <div className="text-[19px] font-semibold text-slate-700 mt-1.5">
              Eşit büyüklükteki tepe ve çukur birbirinin etkisini sıfırlar.
            </div>
          </div>
          <CueReveal visible={showNode} progress={1}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-500 p-5 shadow-sm">
              <div className="text-[21px] font-black text-rose-950">Düğüm Çizgisi</div>
              <div className="text-[19px] font-bold text-rose-900 mt-1.5">
                Titreşimsiz noktaların oluşturduğu çizgidir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 11 — Girişim Deseni ==================== */
export function Scene11InterferencePattern(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.6) % 1000;
  const showLines = hasReachedCue(props, 'dalga katarlarını', 0.35);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Katar ve düğüm çizgilerinin düzenli girişim deseni"
      eyebrow="Su Dalgalarında Girişim"
      title="Katarlar ve Düğümler"
      rightTag="SİMETRİK DESEN"
      thumbnail={props.thumbnail}
    >
      <div className={STAGE_BOX}>
        <div className={`relative w-full h-full ${TANK_FRAME}`}>
          <TwoSourceWaveSvg
            width={1176}
            height={498}
            sx={145}
            s1y={138}
            s2y={360}
            wavelength={62}
            phase={phase}
            showLines={showLines}
            idPrefix="s11"
          />
          <div className="absolute top-4 right-5 flex flex-col gap-2.5">
            <WaveBadge text="— Katar Çizgisi (Maksimum)" tone="teal" />
            <WaveBadge text="--- Düğüm Çizgisi (Sıfır)" tone="rose" />
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 12 — Merkez Doğrusu ==================== */
export function Scene12CentralLine(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.6) % 1000;
  const zoomP = cueProgress(props, 'merkez doğrusudur', 0.42, 0.78, 1.4);
  const showBadge = hasReachedCue(props, 'sıfırıncı dalga katarıdır', 0.68);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Merkez doğrusunun sıfırıncı dalga katarı olarak vurgulanması"
      eyebrow="Su Dalgalarında Girişim"
      title="Desenin Merkezi"
      rightTag="0. KATAR"
      thumbnail={props.thumbnail}
    >
      <div className={STAGE_BOX}>
        <CinematicCameraLayer progress={zoomP} zoomFrom={1} zoomTo={1.07} className="w-full h-full">
          <div className={`relative w-full h-full ${TANK_FRAME}`}>
            <TwoSourceWaveSvg
              width={1176}
              height={498}
              sx={145}
              s1y={138}
              s2y={360}
              wavelength={62}
              phase={phase}
              showLines
              highlightCenter
              idPrefix="s12"
            />
            <CueReveal
              visible={showBadge}
              progress={cueProgress(props, 'sıfırıncı dalga katarıdır', 0.68, 0.85, 0.7)}
              className="absolute top-1/2 -translate-y-1/2 right-8"
            >
              <div className="px-6 py-3 rounded-2xl bg-amber-50 border-2 border-amber-500 text-amber-950 shadow-md">
                <div className="text-[22px] font-black">Merkez Doğrusu = 0. Katar</div>
                <div className="text-[18px] font-bold text-amber-900">K₁ ve K₂ kaynaklarına eşit uzaklıkta</div>
              </div>
            </CueReveal>
          </div>
        </CinematicCameraLayer>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 13 — Çizgiler Arasındaki Uzaklık ==================== */
export function Scene13LineSpacing(props: PreviewSceneProps) {
  const show1 = hasReachedCue(props, 'iki dalga katarı', 0.14);
  const show2 = hasReachedCue(props, 'iki düğüm çizgisi', 0.45);
  const show3 = hasReachedCue(props, 'çeyrek dalga boyu', 0.74);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Katar ve düğüm çizgileri arasındaki yarım ve çeyrek dalga boyu aralıkları"
      eyebrow="Su Dalgalarında Girişim"
      title="Dalga Deseninde Mesafeler"
      rightTag="λ/2 – λ/2 – λ/4"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-5 justify-center`}>
        <div className={`p-6 ${TANK_FRAME}`}>
          <svg viewBox="0 0 1120 260" className="w-full h-full block" aria-hidden="true">
            {/* Baseline */}
            <line x1="90" y1="150" x2="1030" y2="150" stroke="#94A3B8" strokeWidth="3" />
            {/* Alternating Katar & Düğüm lines */}
            {[
              { x: 160, label: 'K₁', type: 'k' },
              { x: 310, label: 'D₁', type: 'd' },
              { x: 460, label: 'K₀', type: 'k' },
              { x: 610, label: 'D₁', type: 'd' },
              { x: 760, label: 'K₁', type: 'k' },
              { x: 910, label: 'D₂', type: 'd' },
            ].map((item, idx) => (
              <g key={idx}>
                <line
                  x1={item.x}
                  y1="70"
                  x2={item.x}
                  y2="210"
                  stroke={item.type === 'k' ? '#0F766E' : '#E11D48'}
                  strokeWidth={item.type === 'k' ? 5 : 4}
                  strokeDasharray={item.type === 'd' ? '8 6' : undefined}
                />
                <text
                  x={item.x}
                  y="242"
                  textAnchor="middle"
                  fill={item.type === 'k' ? '#0F766E' : '#BE123C'}
                  fontSize="22"
                  fontWeight="900"
                >
                  {item.label}
                </text>
              </g>
            ))}

            {/* Distance 1: K1 - K0 = λ/2 */}
            <g opacity={show1 ? 1 : 0.2}>
              <line x1="164" y1="44" x2="456" y2="44" stroke="#0F766E" strokeWidth="4" />
              <rect x="274" y="14" width="72" height="32" rx="16" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
              <text x="310" y="37" textAnchor="middle" fill="#115E59" fontSize="20" fontWeight="900">λ/2</text>
            </g>

            {/* Distance 2: D1 - D1 = λ/2 */}
            <g opacity={show2 ? 1 : 0.2}>
              <line x1="314" y1="92" x2="606" y2="92" stroke="#E11D48" strokeWidth="4" />
              <rect x="424" y="62" width="72" height="32" rx="16" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
              <text x="460" y="85" textAnchor="middle" fill="#9F1239" fontSize="20" fontWeight="900">λ/2</text>
            </g>

            {/* Distance 3: K1 - D2 = λ/4 */}
            <g opacity={show3 ? 1 : 0.2}>
              <line x1="764" y1="44" x2="906" y2="44" stroke="#D97706" strokeWidth="4" />
              <rect x="799" y="14" width="72" height="32" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
              <text x="835" y="37" textAnchor="middle" fill="#92400E" fontSize="20" fontWeight="900">λ/4</text>
            </g>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-4 text-center">
            <div className="text-[20px] font-black text-teal-950">Katar ↔ Katar</div>
            <div className="text-[24px] font-black text-teal-700 mt-1">λ / 2</div>
          </div>
          <CueReveal visible={show2} progress={1}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-400 p-4 text-center">
              <div className="text-[20px] font-black text-rose-950">Düğüm ↔ Düğüm</div>
              <div className="text-[24px] font-black text-rose-700 mt-1">λ / 2</div>
            </div>
          </CueReveal>
          <CueReveal visible={show3} progress={1}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 text-center">
              <div className="text-[20px] font-black text-amber-950">Katar ↔ Düğüm</div>
              <div className="text-[24px] font-black text-amber-700 mt-1">λ / 4</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 14 — Frekansın Desene Etkisi ==================== */
export function Scene14FrequencyEffect(props: PreviewSceneProps) {
  const incP = cueProgress(props, 'frekansını artıralım', 0.16, 0.58, 1.8);
  const phase = (props.sceneTime * lerp(0.55, 1.15, incP)) % 1000;
  const wl = lerp(84, 38, incP);
  const showCount = hasReachedCue(props, 'sayısı artar', 0.65);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Kaynak frekansı arttıkça dalga boyunun küçülmesi ve çizgi sayısının artması"
      eyebrow="Su Dalgalarında Girişim"
      title="Frekans Artarsa"
      rightTag="f ↑  →  λ ↓"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5`}>
        <div className={`col-span-8 min-h-0 relative ${TANK_FRAME}`}>
          <TwoSourceWaveSvg
            width={770}
            height={498}
            sx={120}
            s1y={135}
            s2y={363}
            wavelength={wl}
            phase={phase}
            showLines={showCount}
            idPrefix="s14"
          />
          <div className="absolute top-4 right-5">
            <WaveBadge text={`λ = ${Math.round(wl)} br`} tone="sky" />
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-5">
          <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 shadow-sm">
            <div className="text-[19px] font-extrabold text-slate-700 mb-3">Kaynak Frekansı (f)</div>
            <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-teal-600 rounded-full"
                style={{ width: `${Math.round(lerp(28, 92, incP))}%` }}
              />
            </div>
            <div className="flex justify-between text-[18px] font-bold text-slate-600 mt-2">
              <span>Düşük</span>
              <span className="text-teal-800">Yüksek</span>
            </div>
          </div>

          <CueReveal visible={incP > 0.25} progress={incP}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-5">
              <div className="text-[20px] font-black text-sky-950">Dalga Boyu Küçülür</div>
              <div className="text-[18px] font-semibold text-sky-900 mt-1">
                Aynı ortamda dalga halkaları birbirine yaklaşır.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showCount} progress={1}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-5">
              <div className="text-[20px] font-black text-teal-950">Çizgi Sayısı Artar</div>
              <div className="text-[18px] font-semibold text-teal-900 mt-1">
                Kaynaklar arasına daha fazla katar ve düğüm sığar.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
