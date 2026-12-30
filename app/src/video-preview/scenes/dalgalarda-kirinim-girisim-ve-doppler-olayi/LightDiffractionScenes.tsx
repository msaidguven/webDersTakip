'use client';

import React from 'react';
import { VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { CueReveal, OPTIC_WINDOW, r2, STAGE_BOX, WaveBadge } from './shared';

/** Helper: single-slit light diffraction SVG. */
function SingleSlitBenchSvg({
  phase,
  color = '#F59E0B',
  slitHalf = 34,
  obstacleBottom = 0,
  glassBottom = false,
  shiftY = 0,
  fringeScale = 1,
}: {
  phase: number;
  color?: string;
  slitHalf?: number;
  obstacleBottom?: number;
  glassBottom?: boolean;
  shiftY?: number;
  fringeScale?: number;
}) {
  const slitX = 420;
  const screenX = 940;
  const cy = 220;
  const slitBottom = cy + slitHalf;
  const slitTop = cy - slitHalf;

  return (
    <svg viewBox="0 0 1120 440" className="w-full h-full block" aria-hidden="true">
      <rect x="0" y="0" width="1120" height="440" rx="14" fill="#0F172A" />
      <line x1="60" y1="398" x2="1060" y2="398" stroke="#334155" strokeWidth="6" strokeLinecap="round" />

      {/* Incoming beam */}
      <rect x="110" y={slitTop} width={slitX - 110} height={r2(slitHalf * 2 - obstacleBottom)} fill={color} opacity="0.28" />
      <circle cx="110" cy={cy} r="18" fill={color} stroke="#FFFFFF" strokeWidth="3" />
      <text x="110" y="274" textAnchor="middle" fill="#E2E8F0" fontSize="18" fontWeight="800">Kaynak</text>

      {/* Diffracted arcs */}
      {Array.from({ length: 9 }).map((_, i) => {
        const rad = 28 + ((i * 58 + phase * 58) % 500);
        if (slitX + rad > screenX + 10) return null;
        return (
          <path
            key={`sa-${i}`}
            d={`M ${r2(slitX + rad * 0.8)} ${r2(cy - rad * 0.6)} A ${r2(rad)} ${r2(rad)} 0 0 1 ${r2(slitX + rad * 0.8)} ${r2(cy + rad * 0.6)}`}
            fill="none"
            stroke={color}
            strokeWidth="2.6"
            opacity={r2(clamp01(0.62 - rad / 600))}
          />
        );
      })}

      {/* Slit wall */}
      <rect x={slitX - 10} y="24" width="20" height={r2(slitTop - 24)} rx="4" fill="#64748B" />
      <rect x={slitX - 10} y={r2(slitBottom - obstacleBottom)} width="20" height={r2(390 - (slitBottom - obstacleBottom))} rx="4" fill="#64748B" />

      {/* Opaque obstacle overlay */}
      {obstacleBottom > 1 && (
        <rect
          x={slitX - 12}
          y={r2(slitBottom - obstacleBottom)}
          width="24"
          height={r2(obstacleBottom)}
          rx="3"
          fill="#E11D48"
        />
      )}

      {/* Thin glass on bottom half of slit */}
      {glassBottom && (
        <g>
          <rect x={slitX + 14} y={cy} width="16" height={r2(slitHalf)} rx="3" fill="#7DD3FC" fillOpacity="0.65" stroke="#38BDF8" strokeWidth="2.5" />
          <text x={slitX + 54} y={cy + slitHalf / 2 + 6} fill="#BAE6FD" fontSize="18" fontWeight="800">Cam</text>
        </g>
      )}

      {/* Screen */}
      <rect x={screenX} y="28" width="28" height="360" rx="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />

      {/* Central bright fringe (2Δx) + narrower side fringes (Δx) */}
      {[
        { off: -135, h: 24, op: 0.32 },
        { off: -86, h: 24, op: 0.56 },
        { off: 0, h: 58, op: 1 },
        { off: 86, h: 24, op: 0.56 },
        { off: 135, h: 24, op: 0.32 },
      ].map((f, i) => {
        const y = cy + f.off * fringeScale + shiftY;
        const h = f.h * fringeScale;
        if (y - h / 2 < 36 || y + h / 2 > 382) return null;
        return (
          <rect
            key={i}
            x={screenX + 3}
            y={r2(y - h / 2)}
            width="22"
            height={r2(h)}
            rx="4"
            fill={color}
            opacity={f.op}
          />
        );
      })}
      <text x={screenX + 42} y={r2(cy + 6 + shiftY)} fill="#FDE68A" fontSize="22" fontWeight="900">A₀</text>
      <text x={screenX + 14} y="424" textAnchor="middle" fill="#E2E8F0" fontSize="18" fontWeight="800">Perde</text>
    </svg>
  );
}

/* ==================== SAHNE 25 — Tek Yarıkta Kırınım ==================== */
export function Scene25SingleSlit(props: PreviewSceneProps) {
  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Tek dar yarıktan geçen ışığın kırınımı"
      eyebrow="Işıkta Kırınım"
      title="Işık da Bükülür mü?"
      rightTag="TEK YARIKTA KIRINIM"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
          <SingleSlitBenchSvg phase={(props.sceneTime * 0.72) % 1000} />
        </div>
        <div className="flex justify-center shrink-0">
          <WaveBadge text="Işık dar tek yarıktan geçerken kenarlarda bükülüp saçaklar oluşturur" tone="amber" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 26 — Gölge Kenarları ==================== */
export function Scene26ShadowEdges(props: PreviewSceneProps) {
  const showBlur = hasReachedCue(props, 'bulanıklık', 0.48);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Kırınım nedeniyle gölge kenarlarının hafif bulanıklaşması"
      eyebrow="Işıkta Kırınım"
      title="Gölge Neden Tam Keskin Değil?"
      rightTag="GÖLGE KENARI"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6`}>
        <div className="min-h-0 flex flex-col gap-3">
          <WaveBadge text="Beklenen: Keskin Sınır" tone="slate" />
          <div className={`flex-1 min-h-0 p-4 flex items-center justify-center ${OPTIC_WINDOW}`}>
            <svg viewBox="0 0 500 320" className="w-full h-full block" aria-hidden="true">
              <rect x="0" y="0" width="240" height="320" fill="#FDE68A" />
              <rect x="240" y="0" width="260" height="320" fill="#0F172A" />
              <text x="120" y="168" textAnchor="middle" fill="#78350F" fontSize="22" fontWeight="900">Aydınlık</text>
              <text x="370" y="168" textAnchor="middle" fill="#E2E8F0" fontSize="22" fontWeight="900">Tam Karanlık</text>
            </svg>
          </div>
        </div>

        <CueReveal visible={showBlur} dimWhenHidden progress={1} className="min-h-0 flex flex-col gap-3">
          <WaveBadge text="Gerçekte: Kırınımlı Bulanık Kenar" tone="amber" />
          <div className={`flex-1 min-h-0 p-4 flex items-center justify-center ${OPTIC_WINDOW}`}>
            <svg viewBox="0 0 500 320" className="w-full h-full block" aria-hidden="true">
              <defs>
                <linearGradient id="softEdge" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FDE68A" />
                  <stop offset="38%" stopColor="#FDE68A" />
                  <stop offset="50%" stopColor="#94A3B8" />
                  <stop offset="62%" stopColor="#1E293B" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="500" height="320" fill="url(#softEdge)" />
              <text x="105" y="168" textAnchor="middle" fill="#78350F" fontSize="22" fontWeight="900">Aydınlık</text>
              <text x="395" y="168" textAnchor="middle" fill="#E2E8F0" fontSize="22" fontWeight="900">Gölge</text>
              <text x="250" y="290" textAnchor="middle" fill="#FDE68A" fontSize="19" fontWeight="800">Kenarda hafif bulanıklık</text>
            </svg>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 27 — Metal Para Deneyi ==================== */
export function Scene27MetalCoinSpot(props: PreviewSceneProps) {
  const showSpot = hasReachedCue(props, 'parlak bir nokta', 0.45);
  const pulse = r2(0.85 + Math.sin(props.sceneTime * 4) * 0.15);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Metal para gölgesinin merkezinde oluşan parlak kırınım noktası"
      eyebrow="Işıkta Kırınım"
      title="Gölgenin Ortasındaki Parlak Nokta"
      rightTag="METAL PARA DENEYİ"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
          <svg viewBox="0 0 1120 440" className="w-full h-full block" aria-hidden="true">
            <rect x="0" y="0" width="1120" height="440" fill="#0F172A" />
            {/* Laser source */}
            <rect x="58" y="196" width="90" height="48" rx="10" fill="#475569" stroke="#CBD5E1" strokeWidth="2.5" />
            <text x="103" y="226" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">Lazer</text>

            {/* Laser beam hitting coin & bending around edges */}
            <line x1="148" y1="220" x2="430" y2="220" stroke="#EF4444" strokeWidth="6" />
            <line x1="430" y1="152" x2="900" y2="220" stroke="#EF4444" strokeWidth="3.5" strokeDasharray="8 6" opacity="0.85" />
            <line x1="430" y1="288" x2="900" y2="220" stroke="#EF4444" strokeWidth="3.5" strokeDasharray="8 6" opacity="0.85" />

            {/* Metal coin */}
            <ellipse cx="430" cy="220" rx="16" ry="68" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="3" />
            <text x="430" y="328" textAnchor="middle" fill="#E2E8F0" fontSize="20" fontWeight="800">Metal Para</text>

            {/* Screen view of circular shadow + center bright spot */}
            <circle cx="920" cy="220" r="120" fill="#EF4444" opacity="0.32" />
            <circle cx="920" cy="220" r="82" fill="#020617" stroke="#EF4444" strokeWidth="3" />
            {showSpot && (
              <g opacity={pulse}>
                <circle cx="920" cy="220" r="22" fill="#FCA5A5" opacity="0.45" />
                <circle cx="920" cy="220" r="9" fill="#FFFFFF" />
              </g>
            )}
            <text x="920" y="378" textAnchor="middle" fill="#FDE68A" fontSize="20" fontWeight="900">
              Gölge Merkezinde Parlak Nokta
            </text>
          </svg>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 28 — Tek Yarıkta Saçaklar ==================== */
export function Scene28SingleSlitFringes(props: PreviewSceneProps) {
  const show2dx = hasReachedCue(props, 'iki katı', 0.35);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Tek yarıkta merkezî aydınlık saçağın 2Δx genişliğinde ve en parlak olması"
      eyebrow="Işıkta Kırınım"
      title="Merkezî Saçak Neden Özel?"
      rightTag="MERKEZÎ SAÇAK = 2Δx"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col justify-center gap-4`}>
        <div className={`flex-1 min-h-0 p-5 ${OPTIC_WINDOW}`}>
          <svg viewBox="0 0 1100 340" className="w-full h-full block" aria-hidden="true">
            {[
              { x: 100, w: 96, h: 120, op: 0.34, label: 'A₂', measure: 'Δx' },
              { x: 236, w: 96, h: 160, op: 0.58, label: 'A₁', measure: 'Δx' },
              { x: 372, w: 224, h: 205, op: 1, label: 'A₀ (En Parlak)', measure: '2Δx', center: true },
              { x: 636, w: 96, h: 160, op: 0.58, label: 'A₁', measure: 'Δx' },
              { x: 772, w: 96, h: 120, op: 0.34, label: 'A₂', measure: 'Δx' },
            ].map((b, i) => (
              <g key={i}>
                <rect
                  x={b.x}
                  y={r2(248 - b.h)}
                  width={b.w}
                  height={b.h}
                  rx="10"
                  fill={b.center ? '#FBBF24' : '#F59E0B'}
                  opacity={b.op}
                />
                <text
                  x={b.x + b.w / 2}
                  y="286"
                  textAnchor="middle"
                  fill={b.center ? '#FDE68A' : '#E2E8F0'}
                  fontSize={b.center ? 22 : 20}
                  fontWeight="900"
                >
                  {b.label}
                </text>
                {show2dx && (
                  <g>
                    <line x1={b.x} y1={r2(248 - b.h - 14)} x2={b.x + b.w} y2={r2(248 - b.h - 14)} stroke="#E2E8F0" strokeWidth="3" />
                    <text x={b.x + b.w / 2} y={r2(248 - b.h - 24)} textAnchor="middle" fill="#FDE68A" fontSize="20" fontWeight="900">
                      {b.measure}
                    </text>
                  </g>
                )}
              </g>
            ))}
          </svg>
        </div>
        <div className="flex justify-center shrink-0">
          <WaveBadge text="Merkezden uzaklaştıkça parlaklık azalır; yan saçaklar Δx genişliğindedir" tone="amber" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 29 — Kırınım ve Girişim Farkı ==================== */
export function Scene29CompareDoubleVsSingle(props: PreviewSceneProps) {
  const showSingle = hasReachedCue(props, 'tek yarıkta ise', 0.45);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Çift yarık girişimi ile tek yarık kırınım desenlerinin karşılaştırması"
      eyebrow="Kritik Karşılaştırma"
      title="İki Deseni Karıştırma"
      rightTag="Δx vs 2Δx"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6`}>
        <div className="min-h-0 flex flex-col gap-3 rounded-2xl bg-white border-2 border-sky-300 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black text-slate-900">Çift Yarık (Girişim)</span>
            <WaveBadge text="A₀ = Δx" tone="sky" />
          </div>
          <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
            <svg viewBox="0 0 500 280" className="w-full h-full block" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <rect key={i} x={56 + i * 82} y="60" width="58" height="160" rx="8" fill={i === 2 ? '#38BDF8' : '#0284C7'} />
              ))}
              <text x="250" y="256" textAnchor="middle" fill="#E2E8F0" fontSize="20" fontWeight="800">Tüm saçaklar eşit</text>
            </svg>
          </div>
        </div>

        <CueReveal
          visible={showSingle}
          dimWhenHidden
          progress={1}
          className="min-h-0 flex flex-col gap-3 rounded-2xl bg-white border-2 border-amber-400 p-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black text-slate-900">Tek Yarık (Kırınım)</span>
            <WaveBadge text="A₀ = 2Δx" tone="amber" />
          </div>
          <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
            <svg viewBox="0 0 500 280" className="w-full h-full block" aria-hidden="true">
              <rect x="46" y="88" width="52" height="132" rx="8" fill="#F59E0B" opacity="0.5" />
              <rect x="122" y="72" width="52" height="148" rx="8" fill="#F59E0B" opacity="0.72" />
              <rect x="196" y="42" width="108" height="178" rx="10" fill="#FBBF24" />
              <rect x="326" y="72" width="52" height="148" rx="8" fill="#F59E0B" opacity="0.72" />
              <rect x="402" y="88" width="52" height="132" rx="8" fill="#F59E0B" opacity="0.5" />
              <text x="250" y="256" textAnchor="middle" fill="#FDE68A" fontSize="20" fontWeight="900">Merkezî saçak 2 kat geniş</text>
            </svg>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 30 — Yarığın Daraltılması ==================== */
export function Scene30OpaqueObstacle(props: PreviewSceneProps) {
  const closeP = cueProgress(props, 'saydam olmayan', 0.14, 0.56, 1.4);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Tek yarığın alt kısmına opak engel konulduğunda saçak aralığının büyümesi ve yukarı kayması"
      eyebrow="Işıkta Kırınım"
      title="Yarığı Daraltırsak"
      rightTag="YARIK ↓ → Δx ↑"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
          <SingleSlitBenchSvg
            phase={(props.sceneTime * 0.72) % 1000}
            slitHalf={42}
            obstacleBottom={lerp(0, 32, closeP)}
            shiftY={lerp(0, -48, closeP)}
            fringeScale={lerp(1, 1.28, closeP)}
          />
        </div>
        <div className="flex justify-center gap-4 shrink-0">
          <WaveBadge text="Yarık daralır → Saçak aralığı büyür" tone="rose" />
          <WaveBadge text="Desen açık kalan tarafa (yukarı) kayar" tone="amber" />
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* ==================== SAHNE 31 — Yarığa Cam Yerleştirilmesi ==================== */
export function Scene31GlassInSingleSlit(props: PreviewSceneProps) {
  const showGlass = hasReachedCue(props, 'camla kapatalım', 0.18);
  const shiftP = cueProgress(props, 'aşağıya kayar', 0.54, 0.84, 1.1);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Tek yarığın alt kısmına ince cam konulduğunda desenin aşağı kayması"
      eyebrow="Işıkta Kırınım"
      title="Cam Levha Deseni Kaydırır"
      rightTag="AŞAĞI KAYAR · Δx SABİT"
      thumbnail={props.thumbnail}
    >
      <div className={`${STAGE_BOX} flex flex-col gap-3`}>
        <div className={`flex-1 min-h-0 ${OPTIC_WINDOW}`}>
          <SingleSlitBenchSvg
            phase={(props.sceneTime * 0.72) % 1000}
            color="#38BDF8"
            slitHalf={42}
            glassBottom={showGlass}
            shiftY={lerp(0, 56, shiftP)}
            fringeScale={1}
          />
        </div>
        <div className="flex justify-center gap-4 shrink-0">
          <WaveBadge text="Desen cam bulunan tarafa (aşağı) kayar" tone="sky" />
          <WaveBadge text="Saçak genişliği değişmez" tone="slate" />
        </div>
      </div>
    </VideoStageFrame>
  );
}
