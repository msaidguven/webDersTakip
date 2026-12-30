'use client';

import React from 'react';
import {
  CinematicCameraLayer,
  SceneRevealMask,
  VideoStageFrame,
} from '../../kit';
import { clamp01, cueProgress, cueStage, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';
import { CueReveal, OPTIC_WINDOW, r2, STAGE_BOX, WaveBadge } from './shared';

/** Helper: interactive optical bench SVG for Young double-slit experiments. */
function DoubleSlitBenchSvg({
  color = '#22C55E',
  fringeCount = 9,
  phase,
  sourceX = 110,
  sourceY = 220,
  shiftY = 0,
  brightness = 1,
  glassTop = false,
  showWavelength = true,
  screenX = 950,
  slitSep = 48,
}: {
  color?: string;
  fringeCount?: number;
  phase: number;
  sourceX?: number;
  sourceY?: number;
  shiftY?: number;
  brightness?: number;
  glassTop?: boolean;
  showWavelength?: boolean;
  screenX?: number;
  slitSep?: number;
}) {
  const slitX = 430;
  const s1y = 220 - slitSep;
  const s2y = 220 + slitSep;
  const fringeSpacing = r2(340 / Math.max(3, fringeCount));

  return (
    <svg viewBox="0 0 1120 440" className="w-full h-full block" aria-hidden="true">
      <rect x="0" y="0" width="1120" height="440" rx="14" fill="#0F172A" />

      {/* Optical bench rail */}
      <line x1="60" y1="398" x2="1060" y2="398" stroke="#334155" strokeWidth="6" strokeLinecap="round" />

      {/* Light rays from source to slits */}
      <line x1={sourceX} y1={sourceY} x2={slitX} y2={s1y} stroke={color} strokeWidth="3.5" opacity="0.72" />
      <line x1={sourceX} y1={sourceY} x2={slitX} y2={s2y} stroke={color} strokeWidth="3.5" opacity="0.72" />

      {/* Animated wave arcs from S1 & S2 */}
      {showWavelength &&
        Array.from({ length: 10 }).map((_, i) => {
          const rad = 28 + ((i * 58 + phase * 58) % 520);
          const op = r2(clamp01(0.55 - rad / 620) * brightness);
          if (slitX + rad > screenX + 20) return null;
          return (
            <g key={`arc-${i}`}>
              <path
                d={`M ${r2(slitX + rad * 0.85)} ${r2(s1y - rad * 0.52)} A ${r2(rad)} ${r2(rad)} 0 0 1 ${r2(slitX + rad * 0.85)} ${r2(s1y + rad * 0.52)}`}
                fill="none"
                stroke={color}
                strokeWidth="2.5"
                opacity={op}
              />
              <path
                d={`M ${r2(slitX + rad * 0.85)} ${r2(s2y - rad * 0.52)} A ${r2(rad)} ${r2(rad)} 0 0 1 ${r2(slitX + rad * 0.85)} ${r2(s2y + rad * 0.52)}`}
                fill="none"
                stroke={color}
                strokeWidth="2.5"
                opacity={op}
              />
            </g>
          );
        })}

      {/* Light source */}
      <circle cx={sourceX} cy={sourceY} r="28" fill={color} opacity={r2(0.28 * brightness)} />
      <circle cx={sourceX} cy={sourceY} r="16" fill={color} stroke="#FFFFFF" strokeWidth="3" />
      <text x={sourceX} y={sourceY + 46} textAnchor="middle" fill="#E2E8F0" fontSize="18" fontWeight="800">
        Kaynak
      </text>

      {/* Double slit barrier */}
      <rect x={slitX - 10} y="24" width="20" height={r2(s1y - 12 - 24)} rx="4" fill="#64748B" />
      <rect x={slitX - 10} y={r2(s1y + 12)} width="20" height={r2(s2y - 12 - (s1y + 12))} rx="4" fill="#64748B" />
      <rect x={slitX - 10} y={r2(s2y + 12)} width="20" height={r2(390 - (s2y + 12))} rx="4" fill="#64748B" />

      {/* Thin glass plate in front of upper slit */}
      {glassTop && (
        <g>
          <rect x={slitX + 14} y={s1y - 26} width="16" height="52" rx="3" fill="#7DD3FC" fillOpacity="0.65" stroke="#38BDF8" strokeWidth="2.5" />
          <text x={slitX + 22} y={s1y - 36} textAnchor="middle" fill="#BAE6FD" fontSize="18" fontWeight="800">Cam</text>
        </g>
      )}

      {/* Screen */}
      <rect x={screenX} y="28" width="28" height="360" rx="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />

      {/* Equal-width bright fringes on screen */}
      {Array.from({ length: fringeCount }).map((_, i) => {
        const idx = i - Math.floor(fringeCount / 2);
        const y = 210 + idx * fringeSpacing + shiftY;
        if (y < 42 || y > 372) return null;
        const h = Math.max(10, fringeSpacing * 0.56);
        const op = r2(clamp01((1 - Math.abs(idx) / (fringeCount * 0.72)) * brightness));
        return (
          <rect
            key={`fr-${i}`}
            x={screenX + 3}
            y={r2(y - h / 2)}
            width="22"
            height={r2(h)}
            rx="4"
            fill={color}
            opacity={op}
          />
        );
      })}

      {/* A0 center marker */}
      <text x={screenX + 42} y={r2(216 + shiftY)} fill="#FDE68A" fontSize="22" fontWeight="900">
        A₀
      </text>
      <text x={screenX + 14} y="424" textAnchor="middle" fill="#E2E8F0" fontSize="18" fontWeight="800">
        Perde
      </text>
    </svg>
  );
}

/* ==================== SAHNE 15 — Thomas Young ==================== */
export function Scene15ThomasYoung(props: PreviewSceneProps) {
  const showResult = hasReachedCue(props, 'tanecik modeliyle', 0.62);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Thomas Young portresi ve 1801 çift yarık deneyi"
      eyebrow="Işıkta Girişim"
      title="Işığın Sırrını Araştıran Bilim İnsanı"
      rightTag="THOMAS YOUNG – 1801"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch`}>
        <div className="col-span-5 min-h-0 flex flex-col rounded-2xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-2.5 border-b border-slate-200 bg-slate-50 shrink-0 flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">Thomas Young</span>
            <span className="text-[18px] font-bold text-teal-800">1773 – 1829</span>
          </div>
          <div className="flex-1 min-h-0 bg-slate-100 p-3 flex items-center justify-center overflow-hidden">
            <img
              src={videoAssetUrl('dalgalarda-kirinim-girisim-ve-doppler-olayi/thomas-young.jpg')}
              alt="Thomas Young portresi"
              className="max-h-full max-w-full object-contain rounded-lg shadow-sm"
            />
          </div>
        </div>

        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-5">
          <CueReveal visible={true} progress={1}>
            <div className="rounded-2xl bg-white border-2 border-teal-300 p-6 shadow-sm">
              <div className="text-[28px] font-black text-teal-800">1801 Yılı</div>
              <div className="text-[21px] font-bold text-slate-800 mt-2 leading-snug">
                Işığı birbirine yakın iki dar yarıktan geçirerek perde üzerinde oluşan deseni inceledi.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showResult} progress={1}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-6 shadow-sm">
              <div className="text-[22px] font-black text-amber-950">Deneyin Önemi</div>
              <div className="text-[20px] font-bold text-amber-900 mt-2 leading-snug">
                Oluşan düzenli saçaklar, ışığın yalnızca tanecik modeliyle açıklanamayacağını kanıtladı.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 16 — Çift Yarık Deneyi ==================== */
export function Scene16DoubleSlitSetup(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.72) % 1000;
  const showPattern = hasReachedCue(props, 'saçak deseni', 0.65);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Young çift yarık deney düzeneği"
      eyebrow="Işıkta Girişim"
      title="Işık İki Yarıkla Buluşuyor"
      rightTag="ÇİFT YARIK DENEYİ"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
          <DoubleSlitBenchSvg phase={phase} color="#22C55E" fringeCount={9} />
        </div>
        <div className="flex justify-center shrink-0">
          <CueReveal visible={showPattern} progress={1}>
            <WaveBadge text="Perdede yalnızca iki çizgi değil, düzenli bir saçak deseni oluşur" tone="teal" />
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 17 — Aydınlık ve Karanlık Saçaklar ==================== */
export function Scene17BrightDarkFringes(props: PreviewSceneProps) {
  const phase = (props.sceneTime * 0.72) % 1000;
  const showProof = hasReachedCue(props, 'dalga karakterini kanıtlar', 0.72);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Işığın dalga karakterini gösteren aydınlık ve karanlık saçaklar"
      eyebrow="Işıkta Girişim"
      title="Işığın Dalga Karakteri"
      rightTag="YAPICI & YIKICI"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5`}>
        <div className={`col-span-8 min-h-0 ${OPTIC_WINDOW}`}>
          <DoubleSlitBenchSvg phase={phase} color="#38BDF8" fringeCount={9} />
        </div>
        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-5">
            <div className="text-[21px] font-black text-sky-950">Aydınlık Saçak</div>
            <div className="text-[19px] font-semibold text-sky-900 mt-1">
              Tepeler üst üste gelir (Yapıcı girişim).
            </div>
          </div>
          <div className="rounded-2xl bg-slate-100 border-2 border-slate-400 p-5">
            <div className="text-[21px] font-black text-slate-900">Karanlık Saçak</div>
            <div className="text-[19px] font-semibold text-slate-700 mt-1">
              Tepe ve çukur birbirini söndürür (Yıkıcı girişim).
            </div>
          </div>
          <CueReveal visible={showProof} progress={1}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 text-center">
              <div className="text-[19px] font-black text-teal-950">Işığın dalga doğası kanıtlanır</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 18 — Merkezî Aydınlık Saçak ==================== */
export function Scene18CentralFringe(props: PreviewSceneProps) {
  const showEqual = hasReachedCue(props, 'eşit genişlikte', 0.56);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Çift yarıkta merkezî aydınlık saçak ve eşit genişlikte diğer saçaklar"
      eyebrow="Işıkta Girişim"
      title="Desenin Tam Ortası"
      rightTag="A₀ · EŞİT GENİŞLİK"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col justify-center gap-5`}>
        <CinematicCameraLayer progress={props.progress} zoomFrom={1} zoomTo={1.04} className="flex-1 min-h-0">
          <div className={`w-full h-full p-5 flex items-center justify-center ${OPTIC_WINDOW}`}>
            <svg viewBox="0 0 1100 320" className="w-full h-full block" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const idx = i - 3;
                const x = 140 + i * 124;
                const isCenter = idx === 0;
                const label = isCenter ? 'A₀' : `A${Math.abs(idx)}`;
                return (
                  <g key={i}>
                    <rect
                      x={x}
                      y="55"
                      width="88"
                      height="165"
                      rx="10"
                      fill={isCenter ? '#FBBF24' : '#38BDF8'}
                      opacity={isCenter ? 1 : r2(0.88 - Math.abs(idx) * 0.14)}
                    />
                    <text
                      x={x + 44}
                      y="252"
                      textAnchor="middle"
                      fill={isCenter ? '#FDE68A' : '#E2E8F0'}
                      fontSize="24"
                      fontWeight="900"
                    >
                      {label}
                    </text>
                    {showEqual && (
                      <g>
                        <line x1={x} y1="36" x2={x + 88} y2="36" stroke="#E2E8F0" strokeWidth="3" />
                        <text x={x + 44} y="24" textAnchor="middle" fill="#CBD5E1" fontSize="18" fontWeight="800">
                          Δx
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </CinematicCameraLayer>

        <div className="flex justify-center shrink-0">
          <WaveBadge text="Çift yarıkta A₀ dahil bütün aydınlık saçaklar eşit genişliktedir" tone="amber" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 19 — Saçak Aralığı Değişkenleri ==================== */
export function Scene19FringeVariables(props: PreviewSceneProps) {
  const st = cueStage(props, [
    { phrase: 'perde ile yarıklar', fallbackProgress: 0.25 },
    { phrase: 'dalga boyu arttığında', fallbackProgress: 0.48 },
    { phrase: 'yarıklar arasındaki mesafe', fallbackProgress: 0.68 },
    { phrase: 'kırıcılık indisi arttığında', fallbackProgress: 0.84 },
  ]);

  const fringeCount = st.stage === 1 ? 6 : st.stage === 2 ? 5 : st.stage >= 3 ? 11 : 8;
  const color = st.stage === 2 ? '#EF4444' : '#22C55E';
  const slitSep = st.stage >= 3 ? 72 : 44;
  const screenX = st.stage === 1 ? 1010 : 940;

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Saçak aralığını etkileyen L, λ, d ve n değişkenleri"
      eyebrow="Işıkta Girişim"
      title="Saçak Aralığı Neye Bağlı?"
      rightTag="L · λ · d · n"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5`}>
        <div className={`col-span-8 min-h-0 ${OPTIC_WINDOW}`}>
          <DoubleSlitBenchSvg
            phase={(props.sceneTime * 0.7) % 1000}
            color={color}
            fringeCount={fringeCount}
            slitSep={slitSep}
            screenX={screenX}
          />
        </div>
        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-3.5">
          {[
            { k: 'L ↑', desc: 'Perde uzaklığı artar → Δx büyür', tone: 'teal', show: st.stage >= 1 },
            { k: 'λ ↑', desc: 'Dalga boyu artar → Δx büyür', tone: 'amber', show: st.stage >= 2 },
            { k: 'd ↑', desc: 'Yarıklar açılır → Δx küçülür', tone: 'rose', show: st.stage >= 3 },
            { k: 'n ↑', desc: 'Kırıcılık indisi artar → Δx küçülür', tone: 'indigo', show: st.stage >= 4 },
          ].map((item, i) => (
            <CueReveal key={i} visible={item.show || i === 0} progress={1}>
              <div className="rounded-xl bg-white border-2 border-slate-200 px-4 py-3 flex items-center gap-3 shadow-sm">
                <WaveBadge text={item.k} tone={item.tone as 'teal' | 'amber' | 'rose' | 'indigo'} />
                <span className="text-[18px] font-bold text-slate-800">{item.desc}</span>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 20 — Kırmızı ve Yeşil Işık ==================== */
export function Scene20RedVsGreen(props: PreviewSceneProps) {
  const showRed = hasReachedCue(props, 'kırmızı ışık', 0.35);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Yeşil ve kırmızı ışıkla oluşan saçak aralıklarının karşılaştırılması"
      eyebrow="Işıkta Girişim"
      title="Hangi Işık Daha Geniş Saçak Oluşturur?"
      rightTag="KIRMIZI λ > YEŞİL λ"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6`}>
        <div className="min-h-0 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <WaveBadge text="Yeşil Işık (Kısa λ)" tone="teal" />
            <span className="text-[19px] font-bold text-slate-700">Daha sık saçaklar</span>
          </div>
          <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
            <DoubleSlitBenchSvg phase={(props.sceneTime * 0.72) % 1000} color="#22C55E" fringeCount={11} />
          </div>
        </div>

        <CueReveal visible={showRed} dimWhenHidden progress={1} className="min-h-0 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <WaveBadge text="Kırmızı Işık (Uzun λ)" tone="rose" />
            <span className="text-[19px] font-bold text-slate-700">Daha geniş saçaklar</span>
          </div>
          <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
            <DoubleSlitBenchSvg phase={(props.sceneTime * 0.62) % 1000} color="#EF4444" fringeCount={6} />
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 21 — Kaynağın Yaklaştırılması ==================== */
export function Scene21SourceCloser(props: PreviewSceneProps) {
  const moveP = cueProgress(props, 'yaklaştırdığımızı', 0.14, 0.56, 1.4);
  const srcX = lerp(90, 265, moveP);
  const brightness = lerp(0.75, 1.25, moveP);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Işık kaynağının yarıklara yaklaştırılmasıyla parlaklığın artması"
      eyebrow="Işıkta Girişim"
      title="Kaynağı Yaklaştırırsak"
      rightTag="PARLAKLIK ↑ · Δx SABİT"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
          <DoubleSlitBenchSvg
            phase={(props.sceneTime * 0.7) % 1000}
            color="#38BDF8"
            fringeCount={8}
            sourceX={srcX}
            brightness={Math.min(1, brightness)}
          />
        </div>
        <div className="flex justify-center gap-4 shrink-0">
          <WaveBadge text="Saçak aralığı değişmez" tone="slate" />
          <WaveBadge text="Aydınlık saçaklar daha parlak olur" tone="amber" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 22 — Kaynağın Yukarı Kaydırılması ==================== */
export function Scene22SourceShiftedUp(props: PreviewSceneProps) {
  const moveP = cueProgress(props, 'yukarı kaydırdığımızda', 0.16, 0.58, 1.4);
  const srcY = lerp(220, 128, moveP);
  const shiftY = lerp(0, 68, moveP);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Işık kaynağı yukarı kaydırıldığında saçak deseninin aşağı kayması"
      eyebrow="Işıkta Girişim"
      title="Saçaklar Hangi Yöne Kayar?"
      rightTag="KAYNAK ↑ / DESEN ↓"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
          <DoubleSlitBenchSvg
            phase={(props.sceneTime * 0.7) % 1000}
            color="#22C55E"
            fringeCount={7}
            sourceY={srcY}
            shiftY={shiftY}
          />
        </div>
        <div className="flex justify-center shrink-0">
          <WaveBadge text="Desen, kaynağın hareket yönünün tersine kayar" tone="teal" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 23 — İnce Cam Levha ==================== */
export function Scene23ThinGlassPlate(props: PreviewSceneProps) {
  const showGlass = hasReachedCue(props, 'cam levha', 0.22);
  const shiftP = cueProgress(props, 'cam konulan yarık tarafına', 0.55, 0.85, 1.1);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Üst yarığın önüne ince cam konulduğunda desenin cam tarafına kayması"
      eyebrow="Işıkta Girişim"
      title="Cam Deseni Nasıl Değiştirir?"
      rightTag="CAM TARAFINA KAYMA"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
          <DoubleSlitBenchSvg
            phase={(props.sceneTime * 0.7) % 1000}
            color="#38BDF8"
            fringeCount={7}
            glassTop={showGlass}
            shiftY={lerp(0, -64, shiftP)}
          />
        </div>
        <div className="flex justify-center shrink-0">
          <CueReveal visible={showGlass} progress={1}>
            <WaveBadge text="Işık camda yavaşlar → Desen cam konulan yarık tarafına kayar" tone="sky" />
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 24 — Günlük Hayatta Girişim ==================== */
export function Scene24DailyLifeInterference(props: PreviewSceneProps) {
  const showBubble = hasReachedCue(props, 'sabun köpüğündeki', 0.24);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="CD yüzeyi ve sabun köpüğünde günlük yaşamda girişim renkleri"
      eyebrow="Günlük Yaşamda Girişim"
      title="CD ve Sabun Köpüğü"
      rightTag="GERÇEK GÖRÜNTÜLER"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch`}>
        <div className="min-h-0 flex flex-col rounded-2xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
            <span className="text-[22px] font-black text-slate-900">CD Yüzeyinde Kırınım</span>
            <WaveBadge text="Gökkuşağı Bandı" tone="sky" />
          </div>
          <div className="flex-1 min-h-0 bg-slate-100 flex items-center justify-center overflow-hidden p-2">
            <SceneRevealMask progress={Math.min(1, props.progress * 2.5 + 0.4)} mode="wipe-right" className="w-full h-full flex items-center justify-center">
              <img
                src={videoAssetUrl('dalgalarda-kirinim-girisim-ve-doppler-olayi/cd-rainbow.jpg')}
                alt="CD yüzeyinde ışık kırınımı ve gökkuşağı yansıması"
                className="max-h-full max-w-full object-contain rounded-lg"
              />
            </SceneRevealMask>
          </div>
          <div className="px-5 py-2.5 text-[18px] font-bold text-slate-700 text-center bg-slate-50 border-t border-slate-200 shrink-0">
            Yansıyan dalgalar farklı renklerde güçlenir veya söner
          </div>
        </div>

        <CueReveal
          visible={showBubble}
          dimWhenHidden
          progress={1}
          className="min-h-0 flex flex-col rounded-2xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
            <span className="text-[22px] font-black text-slate-900">Sabun Köpüğü</span>
            <WaveBadge text="İnce Film Girişimi" tone="teal" />
          </div>
          <div className="flex-1 min-h-0 bg-slate-100 flex items-center justify-center overflow-hidden p-2">
            <img
              src={videoAssetUrl('dalgalarda-kirinim-girisim-ve-doppler-olayi/soap-bubble.jpg')}
              alt="Sabun köpüğünde yanardöner girişim renkleri"
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          </div>
          <div className="px-5 py-2.5 text-[18px] font-bold text-slate-700 text-center bg-slate-50 border-t border-slate-200 shrink-0">
            İnce zarın ön ve arka yüzeyinden yansıyan ışınlar girişim yapar
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}
