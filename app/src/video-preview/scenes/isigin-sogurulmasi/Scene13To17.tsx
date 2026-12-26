'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnimatedRay,
  AssetPhotoFrame,
  FenStage,
  r2,
  ScientificEye,
  SPECTRUM_COLORS,
  SunOrb,
} from './shared';

/** SAHNE 13 — Newton Çarkı */
export function Scene13NewtonDiscRotation(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const zoomSlices = easeInOutCubic(cueProgress(props, 'yedi renge boyanır', 0.25, 0.55, 1.0));
  const fastSpin = hasReachedCue(props, 'hızla döndürüldüğünde', 0.52);
  const whiteMerge = easeOutCubic(cueProgress(props, 'beyaz renkte görünür', 0.7, 0.96, 1.2));

  const angle = fastSpin ? r2((sceneTime * 720) % 360) : r2((sceneTime * 65) % 360);
  const sliceCount = SPECTRUM_COLORS.length;

  return (
    <FenStage
      ariaLabel="Newton çarkı dönüşü ve beyaz görünüm"
      title="Renkler Birleşince Ne Olur?"
      rightTag="FB.6.4.5"
      caption="Yedi renk → Beyaz görünüm"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-5 flex flex-col justify-center">
          <AssetPhotoFrame
            src={videoAssetUrl('isigin-sogurulmasi/newton-disc.jpg')}
            alt="Newton renk çarkı"
            caption="Newton Renk Çarkı"
            fit="contain"
            heightClass="h-[340px]"
            highlight
          />
        </div>

        <div className="col-span-7 rounded-2xl bg-white/95 border-2 border-slate-300 p-5 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">Hızlanan Çark Simülasyonu</span>
            <span className="px-3.5 py-1 rounded-full bg-sky-100 text-sky-900 text-[15px] font-extrabold">
              {fastSpin ? 'Yüksek Hız: Beyaz Görünüm' : '7 Renkli Çark'}
            </span>
          </div>

          <svg viewBox="0 0 540 310" className="w-full h-[290px]">
            <g transform={`translate(270, 155) scale(${r2(lerp(1, 1.07, zoomSlices * (1 - whiteMerge * 0.5)))})`}>
              <g transform={`rotate(${angle})`}>
                {SPECTRUM_COLORS.map((c, idx) => {
                  const a1 = (idx * 2 * Math.PI) / sliceCount;
                  const a2 = ((idx + 1) * 2 * Math.PI) / sliceCount;
                  const r = 118;
                  const x1 = Number((Math.cos(a1) * r).toFixed(2));
                  const y1 = Number((Math.sin(a1) * r).toFixed(2));
                  const x2 = Number((Math.cos(a2) * r).toFixed(2));
                  const y2 = Number((Math.sin(a2) * r).toFixed(2));
                  return (
                    <path
                      key={c.name}
                      d={`M 0 0 L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
                      fill={c.hex}
                    />
                  );
                })}
              </g>
              {/* Hızlı dönüşte beyazlaşma katmanı */}
              <circle
                cx="0"
                cy="0"
                r="118"
                fill="#F8FAFC"
                fillOpacity={r2(0.84 * whiteMerge)}
                stroke="#334155"
                strokeWidth="4"
              />
              <circle cx="0" cy="0" r="10" fill="#0F172A" />
            </g>
          </svg>

          <div className="text-[17px] font-bold text-slate-700 text-center">
            Çark hızla döndüğünde renkler gözümüzde birleşir ve beyaz görünür.
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 14 — Kemaleddin el-Farisi'nin Açıklaması */
export function Scene14FarisiRainbowHistory(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const beamIn = easeOutCubic(cueProgress(props, 'karanlık odaya giren ışık', 0.25, 0.55, 1.2));
  const sphereZoom = easeInOutCubic(cueProgress(props, 'cam küre kullanarak', 0.48, 0.78, 1.1));
  const geomPath = easeOutCubic(cueProgress(props, 'geometrik modellemeyle', 0.65, 0.96, 1.3));

  return (
    <FenStage
      ariaLabel="Kemaleddin el-Farisi gökkuşağı deneyi"
      title="Gökkuşağının Bilimsel Açıklaması"
      rightTag="FB.6.4.5"
      caption="Gözlem – Deney – Açıklama"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-5 flex flex-col justify-center">
          <AssetPhotoFrame
            src={videoAssetUrl('isigin-sogurulmasi/farisi.jpg')}
            alt="Kemaleddin el-Farisi gökkuşağı çizimi"
            caption="Kemaleddin el-Farisi’nin Gökkuşağı Modeli"
            fit="contain"
            heightClass="h-[340px]"
            highlight
          />
        </div>

        <div className="col-span-7 rounded-2xl bg-slate-900 border-2 border-slate-700 p-5 flex flex-col justify-between shadow-md overflow-hidden">
          <div className="text-[18px] font-extrabold text-amber-200">
            Karanlık Oda ve Su Dolu Cam Küre Deneyi
          </div>
          <svg viewBox="0 0 600 310" className="w-full h-[290px]">
            <g transform={`translate(340, 155) scale(${r2(lerp(1, 1.08, sphereZoom))}) translate(-340, -155)`}>
              {/* Oda açıklığı */}
              <rect x="20" y="20" width="24" height="110" fill="#334155" />
              <rect x="20" y="160" width="24" height="130" fill="#334155" />

              {/* Cam küre */}
              <circle cx="350" cy="155" r="102" fill="#38BDF8" fillOpacity="0.22" stroke="#7DD3FC" strokeWidth="4" />

              {/* Giren ışık */}
              <AnimatedRay x1={15} y1={145} x2={255} y2={120} t={Math.max(0.45, beamIn)} color="#FFFFFF" strokeWidth={6} />
              {/* Küre içi kırılma & yansıma */}
              <AnimatedRay x1={255} y1={120} x2={445} y2={155} t={Math.max(0.25, geomPath)} color="#FBBF24" strokeWidth={4.5} />
              <AnimatedRay x1={445} y1={155} x2={285} y2={232} t={geomPath} color="#F97316" strokeWidth={4.5} />
              {/* Çıkışta renk ayrışması */}
              {SPECTRUM_COLORS.slice(0, 5).map((c, idx) => (
                <AnimatedRay
                  key={c.name}
                  x1={285}
                  y1={232}
                  x2={125 + idx * 18}
                  y2={292}
                  t={geomPath}
                  color={c.hex}
                  strokeWidth={3.5}
                />
              ))}
            </g>
          </svg>
          <div className="text-[16px] font-semibold text-slate-200 text-center">
            Cam küre içinde kırılma ve yansıma geometrik olarak modellendi.
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 15 — Cisimleri Neden Görebiliriz? */
export function Scene15ObjectVisibility(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const toObj = easeOutCubic(cueProgress(props, 'yansıyan ışınların', 0.25, 0.58, 1.1));
  const toEye = easeOutCubic(cueProgress(props, 'gözümüze ulaşması gerekir', 0.55, 0.92, 1.2));

  return (
    <FenStage
      ariaLabel="Cisimlerin görülmesi için yansıyan ışığın göze ulaşması"
      title="Cisimleri Nasıl Görürüz?"
      rightTag="FB.6.4.6"
      caption="Işık → Cisim → Göz"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] rounded-2xl bg-white/95 border-2 border-slate-300 p-5 shadow-sm">
        <svg viewBox="0 0 1120 410" className="w-full h-full">
          <SunOrb cx={155} cy={115} radius={40} pulseT={(sceneTime * 0.4) % 1} />
          <text x="155" y="190" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">
            1. Işık Kaynağı
          </text>

          {/* Kırmızı Kutu Cisim */}
          <g transform="translate(560, 275)">
            <rect x="-78" y="-58" width="156" height="116" rx="18" fill="#EF4444" stroke="#991B1B" strokeWidth="3.5" />
            <text x="0" y="92" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="800">
              2. Cisim
            </text>
          </g>

          {/* Göz */}
          <ScientificEye x={965} y={120} scale={1.45} glowT={toEye} />

          {/* Işınlar */}
          <AnimatedRay x1={202} y1={135} x2={485} y2={252} t={Math.max(0.45, toObj)} color="#F59E0B" strokeWidth={5.5} />
          <AnimatedRay x1={635} y1={250} x2={910} y2={132} t={Math.max(0.25, toEye)} color="#EF4444" strokeWidth={5.5} />
        </svg>
      </div>
    </FenStage>
  );
}

/** SAHNE 16 — Kırmızı Elma Neden Kırmızı Görünür? */
export function Scene16RedAppleColor(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const whiteIn = easeOutCubic(cueProgress(props, 'beyaz ışık', 0.18, 0.48, 1.1));
  const redReflect = easeOutCubic(cueProgress(props, 'kırmızı ışığı yansıtır', 0.42, 0.78, 1.2));
  const eyeSee = easeOutCubic(cueProgress(props, 'kırmızı görürüz', 0.7, 0.96, 1.0));

  return (
    <FenStage
      ariaLabel="Kırmızı elmanın kırmızı ışığı yansıtması"
      title="Cisimler Neden Renkli Görünür?"
      rightTag="FB.6.4.6"
      caption="Yansıyan ışık = Görülen renk"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-5 flex flex-col justify-center">
          <AssetPhotoFrame
            src={videoAssetUrl('isigin-sogurulmasi/red-apple.jpg')}
            alt="Kırmızı elma"
            caption="Kırmızı Elma"
            heightClass="h-[340px]"
            accentColor="#DC2626"
            highlight
          />
        </div>

        <div className="col-span-7 rounded-2xl bg-white/95 border-2 border-slate-300 p-5 flex flex-col justify-between shadow-sm">
          <div className="text-[20px] font-black text-slate-900">
            Kırmızı Işığı Yansıtır, Diğerlerini Soğurur
          </div>

          <svg viewBox="0 0 600 300" className="w-full h-[280px]">
            {/* Gelen beyaz ışık bileşenleri */}
            {[
              { color: '#EF4444', dy: -36 },
              { color: '#F97316', dy: -18 },
              { color: '#EAB308', dy: 0 },
              { color: '#22C55E', dy: 18 },
              { color: '#3B82F6', dy: 36 },
            ].map((r, i) => (
              <AnimatedRay
                key={i}
                x1={35}
                y1={140 + r.dy}
                x2={235}
                y2={155 + r.dy * 0.5}
                t={Math.max(0.45, whiteIn)}
                color={r.color}
                strokeWidth={4.5}
              />
            ))}

            {/* Elma temsili hedef */}
            <circle cx="285" cy="160" r="56" fill="#DC2626" stroke="#991B1B" strokeWidth="3" />
            <text x="285" y="166" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
              Elma
            </text>

            {/* Yansıyan kırmızı ışın */}
            <AnimatedRay
              x1={340}
              y1={145}
              x2={485}
              y2={95}
              t={Math.max(0.25, redReflect)}
              color="#EF4444"
              strokeWidth={6}
            />
            <ScientificEye x={530} y={85} scale={1.15} glowT={eyeSee} />
          </svg>

          <div className="text-[17px] font-bold text-slate-700 text-center">
            Gözümüze yalnızca yansıyan kırmızı ışık ulaştığı için elmayı kırmızı görürüz.
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 17 — Beyaz ve Siyah Cisimlerin Farkı */
export function Scene17WhiteBlackObject(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const whiteRef = easeOutCubic(cueProgress(props, 'bütün renklerini yansıttıkları', 0.15, 0.55, 1.3));
  const blackAbs = easeOutCubic(cueProgress(props, 'bütün renklerini soğurdukları', 0.5, 0.92, 1.3));

  return (
    <FenStage
      ariaLabel="Beyaz ve siyah cisimlerin ışığı yansıtma ve soğurma farkı"
      title="Beyaz ve Siyah Cisimler"
      rightTag="FB.6.4.6"
      caption="Beyaz: Tüm renkleri yansıtır | Siyah: Tüm renkleri soğurur"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-5 flex flex-col justify-between shadow-sm">
          <div className="text-[22px] font-black text-slate-900 text-center">Beyaz Cisim</div>
          <svg viewBox="0 0 480 280" className="w-full h-[270px]">
            <rect x="130" y="175" width="220" height="75" rx="14" fill="#FFFFFF" stroke="#64748B" strokeWidth="3.5" />
            {SPECTRUM_COLORS.slice(0, 5).map((c, i) => (
              <g key={c.name}>
                <AnimatedRay x1={70 + i * 24} y1={35} x2={170 + i * 28} y2={175} t={Math.max(0.45, whiteRef)} color={c.hex} strokeWidth={4} />
                <AnimatedRay x1={170 + i * 28} y1={175} x2={270 + i * 32} y2={35} t={Math.max(0.25, whiteRef)} color={c.hex} strokeWidth={4} />
              </g>
            ))}
          </svg>
          <div className="text-[17px] font-bold text-slate-700 text-center">
            Gelen tüm ışık renklerini yansıtır, bu yüzden beyaz görünür.
          </div>
        </div>

        <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-5 flex flex-col justify-between shadow-sm">
          <div className="text-[22px] font-black text-slate-900 text-center">Siyah Cisim</div>
          <svg viewBox="0 0 480 280" className="w-full h-[270px]">
            <rect x="130" y="175" width="220" height="75" rx="14" fill="#0F172A" stroke="#020617" strokeWidth="3.5" />
            {SPECTRUM_COLORS.slice(0, 5).map((c, i) => (
              <AnimatedRay key={c.name} x1={90 + i * 32} y1={35} x2={175 + i * 30} y2={175} t={Math.max(0.45, blackAbs)} color={c.hex} strokeWidth={4} />
            ))}
          </svg>
          <div className="text-[17px] font-bold text-slate-700 text-center">
            Gelen tüm ışık renklerini soğurur, yansıyan ışık olmadığı için siyah görünür.
          </div>
        </div>
      </div>
    </FenStage>
  );
}
