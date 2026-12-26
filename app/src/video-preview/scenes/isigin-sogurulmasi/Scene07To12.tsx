'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnimatedRay,
  AssetPhotoFrame,
  FenStage,
  r2,
  SPECTRUM_COLORS,
  SunOrb,
} from './shared';

/** SAHNE 07 — Beyaz Işık Nelerden Oluşur? */
export function Scene07WhiteLightComposition(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const beamT = easeOutCubic(cueProgress(props, 'beyaz olarak gördüğümüz', 0.1, 0.45, 1.3));
  const splitHintT = easeInOutCubic(cueProgress(props, 'tek bir renkten oluşmaz', 0.38, 0.72, 1.3));
  const prismZoom = easeInOutCubic(cueProgress(props, 'cam prizma', 0.65, 0.96, 1.2));

  return (
    <FenStage
      ariaLabel="Beyaz ışığın bileşimi"
      title="Beyaz Işığın Sırrı"
      rightTag="FB.6.4.5"
      caption="Beyaz ışık = Farklı ışık renklerinin birleşimi"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-7 rounded-2xl bg-slate-900 border-2 border-slate-700 p-4 flex flex-col justify-between shadow-md overflow-hidden">
          <div className="text-[16px] font-bold text-sky-200 px-2">Optik Gözlem Penceresi</div>
          <svg viewBox="0 0 640 340" className="w-full h-[310px]">
            <g transform={`translate(320, 170) scale(${r2(lerp(1, 1.08, prismZoom))}) translate(-320, -170)`}>
              <SunOrb cx={82} cy={170} radius={34} pulseT={(sceneTime * 0.45) % 1} />
              {/* Beyaz ışık demeti */}
              <AnimatedRay x1={124} y1={170} x2={430} y2={170} t={Math.max(0.35, beamT)} color="#FFFFFF" strokeWidth={10} />
              {/* Gizli tayf çizgileri */}
              {splitHintT > 0.1 &&
                SPECTRUM_COLORS.map((c, idx) => (
                  <line
                    key={c.name}
                    x1={160}
                    y1={170 + (idx - 3) * 3}
                    x2={r2(lerp(160, 420, splitHintT))}
                    y2={170 + (idx - 3) * 4}
                    stroke={c.hex}
                    strokeWidth="2.5"
                    opacity={r2(0.75 * splitHintT)}
                  />
                ))}
              {/* Cam prizma silueti */}
              <polygon
                points="440,255 520,95 600,255"
                fill="#BAE6FD"
                fillOpacity="0.28"
                stroke="#7DD3FC"
                strokeWidth="3.5"
              />
            </g>
          </svg>
          <div className="text-[16px] font-semibold text-slate-200 text-center">
            Güneş’ten gelen beyaz ışık tek bir renkten oluşmaz.
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-center">
          <AssetPhotoFrame
            src={videoAssetUrl('isigin-sogurulmasi/glass-prism.jpg')}
            alt="Cam optik prizma"
            caption="Gerçek Cam Optik Prizma"
            heightClass="h-[340px]"
            highlight={prismZoom > 0.3}
          />
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 08 — Prizmada Renklerin Ayrılması */
export function Scene08PrismDispersion(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const enterT = easeOutCubic(cueProgress(props, 'cam prizmadan geçtiğinde', 0.08, 0.34, 1.1));
  const refractT = easeInOutCubic(cueProgress(props, 'kırılır', 0.25, 0.55, 1.1));
  const spreadT = easeOutCubic(cueProgress(props, 'renklere ayrılır', 0.42, 0.85, 1.6));
  const firstColors = easeOutCubic(cueProgress(props, 'kırmızı, turuncu, sarı', 0.55, 0.82, 1.0));
  const lastColors = easeOutCubic(cueProgress(props, 'lacivert ve mordur', 0.72, 0.96, 1.0));

  return (
    <FenStage
      ariaLabel="Beyaz ışığın prizmada 7 renge ayrılması"
      title="Beyaz Işık Renklere Ayrılır"
      rightTag="FB.6.4.5"
      caption="Kırmızı – Turuncu – Sarı – Yeşil – Mavi – Lacivert – Mor"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] rounded-2xl bg-slate-900 border-2 border-slate-700 p-5 flex flex-col justify-between shadow-lg overflow-hidden">
        <svg viewBox="0 0 1120 360" className="w-full h-[330px]">
          {/* Gelen beyaz ışın */}
          <AnimatedRay x1={70} y1={210} x2={345} y2={175} t={Math.max(0.45, enterT)} color="#FFFFFF" strokeWidth={10} />

          {/* Cam Prizma */}
          <polygon
            points="290,300 440,65 590,300"
            fill="#E0F2FE"
            fillOpacity="0.22"
            stroke="#7DD3FC"
            strokeWidth="4"
          />

          {/* Prizma içi kırılma demeti */}
          {refractT > 0.05 &&
            SPECTRUM_COLORS.map((c, idx) => (
              <line
                key={`in-${c.name}`}
                x1="345"
                y1="175"
                x2={r2(lerp(345, 495 + idx * 4, refractT))}
                y2={r2(lerp(175, 145 + idx * 14, refractT))}
                stroke={c.hex}
                strokeWidth="3.5"
                opacity="0.88"
              />
            ))}

          {/* Çıkışta 7 renk */}
          {SPECTRUM_COLORS.map((c, idx) => {
            const xStart = 495 + idx * 4;
            const yStart = 145 + idx * 14;
            const yEnd = 75 + idx * 40;
            const rayProg = idx < 4 ? Math.max(spreadT, firstColors) : Math.max(spreadT, lastColors);
            return (
              <g key={c.name}>
                <AnimatedRay
                  x1={xStart}
                  y1={yStart}
                  x2={830}
                  y2={yEnd}
                  t={Math.max(0.25, rayProg)}
                  color={c.hex}
                  strokeWidth={6}
                />
                {rayProg > 0.35 && (
                  <g transform={`translate(855, ${yEnd})`}>
                    <rect x="0" y="-15" width="145" height="30" rx="8" fill={c.hex} fillOpacity="0.92" />
                    <text x="72" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
                      {c.name}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        <div className="flex items-center justify-center gap-2">
          {SPECTRUM_COLORS.map((c) => (
            <span
              key={c.name}
              className="px-3 py-1 rounded-full text-[14px] font-extrabold text-white"
              style={{ backgroundColor: c.hex }}
            >
              {c.name}
            </span>
          ))}
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 09 — Gökkuşağı Nasıl Oluşur? */
export function Scene09RainbowFormation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dropZoom = easeInOutCubic(cueProgress(props, 'yağmur damlalarıdır', 0.25, 0.55, 1.2));
  const refractT = easeOutCubic(cueProgress(props, 'kırılır ve renklere ayrılır', 0.45, 0.8, 1.4));
  const rainbowT = easeOutCubic(cueProgress(props, 'gökkuşağı oluşur', 0.7, 0.96, 1.2));

  return (
    <FenStage
      ariaLabel="Yağmur damlasında kırılma ve gökkuşağı oluşumu"
      title="Gökyüzündeki Doğal Prizma"
      rightTag="FB.6.4.5"
      caption="Yağmur damlası = Doğal prizma"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-6 rounded-2xl bg-slate-900 border-2 border-slate-700 p-5 flex flex-col justify-between shadow-sm overflow-hidden">
          <div className="text-[18px] font-extrabold text-sky-200">Yağmur Damlasında Kırılma</div>
          <svg viewBox="0 0 520 320" className="w-full h-[290px]">
            <g transform={`translate(260, 160) scale(${r2(lerp(1, 1.08, dropZoom))}) translate(-260, -160)`}>
              {/* Su damlası */}
              <path
                d="M 270 50 C 270 50, 365 155, 365 215 A 95 95 0 1 1 175 215 C 175 155, 270 50, 270 50 Z"
                fill="#38BDF8"
                fillOpacity="0.28"
                stroke="#7DD3FC"
                strokeWidth="4"
              />
              {/* Beyaz ışık girişi */}
              <AnimatedRay x1={35} y1={145} x2={190} y2={185} t={Math.max(0.45, refractT)} color="#FFFFFF" strokeWidth={7} />
              {/* Damla içi kırılma ve çıkış */}
              {SPECTRUM_COLORS.map((c, idx) => (
                <AnimatedRay
                  key={c.name}
                  x1={190}
                  y1={185}
                  x2={485}
                  y2={135 + idx * 24}
                  t={Math.max(0.25, refractT)}
                  color={c.hex}
                  strokeWidth={4}
                />
              ))}
            </g>
          </svg>
          <div className="text-[16px] font-semibold text-slate-200 text-center">
            Güneş ışığı yağmur damlalarından geçerken kırılır ve ayrışır.
          </div>
        </div>

        <div className="col-span-6 flex flex-col justify-center">
          <AssetPhotoFrame
            src={videoAssetUrl('isigin-sogurulmasi/rainbow.jpg')}
            alt="Doğal gökkuşağı"
            caption="Gökyüzünde Gökkuşağı"
            heightClass="h-[340px]"
            highlight={rainbowT > 0.3}
          />
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 10 — Günlük Hayatta Işıkların Renk Ayrışması */
export function Scene10DispersionDailyExamples(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: "Bir CD'nin yüzeyinde", fallbackProgress: 0.2 },
    { phrase: 'sabun köpüklerinde', fallbackProgress: 0.5 },
    { phrase: 'avizelerde', fallbackProgress: 0.78 },
  ]);

  return (
    <FenStage
      ariaLabel="Günlük hayatta renk ayrışması örnekleri"
      title="Renkler Her Yerde!"
      rightTag="FB.6.4.5"
      caption="CD – Sabun köpüğü – Avize"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-3 gap-6 items-stretch">
        <AssetPhotoFrame
          src={videoAssetUrl('isigin-sogurulmasi/cd-reflection.jpg')}
          alt="CD yüzeyinde renk ayrışması"
          caption="CD Yüzeyinde Renk Geçişi"
          highlight={stage === 1}
          heightClass="h-[320px]"
        />
        <AssetPhotoFrame
          src={videoAssetUrl('isigin-sogurulmasi/soap-bubble.jpg')}
          alt="Sabun köpüğünde renkler"
          caption="Sabun Köpüğünde Renkler"
          highlight={stage === 2}
          heightClass="h-[320px]"
        />
        <div
          className="rounded-2xl bg-white/95 border-2 p-4 flex flex-col justify-between shadow-md"
          style={{ borderColor: stage >= 3 ? '#0D9488' : '#CBD5E1' }}
        >
          <svg viewBox="0 0 320 300" className="w-full h-[300px]">
            <rect x="145" y="10" width="30" height="40" rx="4" fill="#64748B" />
            <line x1="160" y1="50" x2="160" y2="105" stroke="#475569" strokeWidth="4" />
            {/* Kristal avize gövdesi */}
            <polygon points="105,105 215,105 245,165 75,165" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
            {[-55, -20, 20, 55].map((dx, i) => (
              <polygon
                key={i}
                points={`${160 + dx - 12},165 ${160 + dx + 12},165 ${160 + dx},225`}
                fill="#BAE6FD"
                stroke="#0284C7"
                strokeWidth="2"
              />
            ))}
            {SPECTRUM_COLORS.map((c, idx) => (
              <AnimatedRay
                key={c.name}
                x1={160}
                y1={205}
                x2={65 + idx * 32}
                y2={285}
                t={stage >= 3 ? 1 : 0.45}
                color={c.hex}
                strokeWidth={3.5}
              />
            ))}
          </svg>
          <div className="text-[16px] font-bold text-slate-800 text-center pt-2 border-t border-slate-200">
            Kristal Avizelerde Ayrışma
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 11 — Işığın Ana Renkleri */
export function Scene11LightPrimaryColors(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const redOn = easeOutCubic(cueProgress(props, 'kırmızı', 0.25, 0.48, 0.9));
  const greenOn = easeOutCubic(cueProgress(props, 'yeşil', 0.42, 0.65, 0.9));
  const blueOn = easeOutCubic(cueProgress(props, 'mavidir', 0.58, 0.82, 0.9));

  const lights = [
    { label: 'Kırmızı', color: '#EF4444', t: Math.max(0.55, redOn), cx: 240 },
    { label: 'Yeşil', color: '#22C55E', t: Math.max(0.55, greenOn), cx: 560 },
    { label: 'Mavi', color: '#3B82F6', t: Math.max(0.55, blueOn), cx: 880 },
  ];

  return (
    <FenStage
      ariaLabel="Işığın üç ana rengi: kırmızı, yeşil, mavi"
      title="Işığın Üç Ana Rengi"
      rightTag="FB.6.4.5"
      caption="Kırmızı – Yeşil – Mavi (Işık renkleri)"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] rounded-2xl bg-slate-900 border-2 border-slate-700 p-5 flex flex-col justify-between shadow-lg overflow-hidden">
        <svg viewBox="0 0 1120 350" className="w-full h-[320px]">
          {lights.map((l) => (
            <g key={l.label}>
              {/* Fener kaynağı */}
              <rect x={l.cx - 32} y="24" width="64" height="36" rx="8" fill="#334155" stroke="#64748B" strokeWidth="2.5" />
              {/* Işık konisi */}
              <polygon
                points={`${l.cx - 24},60 ${l.cx + 24},60 ${l.cx + 110},275 ${l.cx - 110},275`}
                fill={l.color}
                fillOpacity={r2(0.32 * l.t)}
              />
              {/* Aydınlanan dairesel alan */}
              <circle
                cx={l.cx}
                cy="210"
                r={r2(72 + 12 * l.t)}
                fill={l.color}
                fillOpacity={r2(0.88 * l.t)}
              />
              <text x={l.cx} y="325" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">
                {l.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </FenStage>
  );
}

/** SAHNE 12 — Işığın Ara Renkleri */
export function Scene12LightSecondaryColors(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mergeT = easeInOutCubic(cueProgress(props, 'sarı', 0.15, 0.52, 1.4));
  const magentaOn = easeOutCubic(cueProgress(props, 'magenta', 0.32, 0.65, 1.0));
  const cyanOn = easeOutCubic(cueProgress(props, 'cyandır', 0.48, 0.8, 1.0));
  const paintWarn = easeOutCubic(cueProgress(props, 'boya renklerini', 0.7, 0.95, 1.0));

  const offset = r2(lerp(135, 68, Math.max(0.45, mergeT)));

  return (
    <FenStage
      ariaLabel="Işığın ara renkleri: sarı, magenta, cyan"
      title="Işığın Ara Renkleri"
      rightTag="FB.6.4.5"
      caption="Sarı – Magenta – Cyan"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-7 rounded-2xl bg-slate-900 border-2 border-slate-700 p-4 flex items-center justify-center shadow-lg">
          <svg viewBox="0 0 600 380" className="w-full h-[350px]">
            <g style={{ mixBlendMode: 'screen' }}>
              <circle cx={r2(300 - offset)} cy={r2(220)} r="108" fill="#FF0000" />
              <circle cx={r2(300 + offset)} cy={r2(220)} r="108" fill="#00FF00" />
              <circle cx={300} cy={r2(220 - offset * 1.15)} r="108" fill="#0000FF" />
            </g>
            {/* Etiketler */}
            <text x="300" y="290" textAnchor="middle" fill="#FEF08A" fontSize="20" fontWeight="900">
              Sarı (K+Y)
            </text>
            {magentaOn > 0.2 && (
              <text x="155" y="125" textAnchor="middle" fill="#F5D0FE" fontSize="19" fontWeight="900">
                Magenta (K+M)
              </text>
            )}
            {cyanOn > 0.2 && (
              <text x="445" y="125" textAnchor="middle" fill="#A5F3FC" fontSize="19" fontWeight="900">
                Cyan (Y+M)
              </text>
            )}
            <text x="300" y="185" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
              Beyaz
            </text>
          </svg>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white/95 border-2 border-amber-300 p-5 shadow-sm">
            <div className="text-[18px] font-black text-amber-900">Kırmızı + Yeşil = Sarı</div>
            <div className="text-[16px] font-semibold text-slate-700 mt-1">Ana ışık renklerinin birleşimi</div>
          </div>
          <div className="rounded-2xl bg-white/95 border-2 border-fuchsia-300 p-5 shadow-sm">
            <div className="text-[18px] font-black text-fuchsia-900">Kırmızı + Mavi = Magenta</div>
            <div className="text-[16px] font-semibold text-slate-700 mt-1">Ana ışık renklerinin birleşimi</div>
          </div>
          <div className="rounded-2xl bg-white/95 border-2 border-cyan-300 p-5 shadow-sm">
            <div className="text-[18px] font-black text-cyan-900">Yeşil + Mavi = Cyan</div>
            <div className="text-[16px] font-semibold text-slate-700 mt-1">Ana ışık renklerinin birleşimi</div>
          </div>
          {paintWarn > 0.2 && (
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 px-5 py-3 text-[16px] font-extrabold text-rose-900">
              Dikkat: Işık renkleri boya renklerinden farklıdır!
            </div>
          )}
        </div>
      </div>
    </FenStage>
  );
}
