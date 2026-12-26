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
  SunOrb,
} from './shared';

/** SAHNE 22 — Güneş Enerjisi: Temiz ve Yenilenebilir Kaynak */
export function Scene22SolarEnergyIntroduction(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const raysT = easeOutCubic(cueProgress(props, 'yenilenebilir', 0.15, 0.5, 1.2));
  const techShift = easeInOutCubic(cueProgress(props, 'teknolojiler', 0.58, 0.92, 1.3));
  const pulseT = (sceneTime * 0.45) % 1;

  return (
    <FenStage
      ariaLabel="Güneş temiz ve yenilenebilir enerji kaynağı"
      title="Güneş: Doğal Enerji Kaynağı"
      rightTag="FB.6.4.7"
      caption="Temiz – Yenilenebilir – Çevre dostu"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-7 rounded-2xl bg-gradient-to-br from-sky-900 via-slate-900 to-indigo-950 border-2 border-slate-700 p-5 flex flex-col justify-between overflow-hidden shadow-md">
          <svg viewBox="0 0 620 340" className="w-full h-[310px]">
            <SunOrb cx={115} cy={120} radius={46} pulseT={pulseT} />
            <AnimatedRay x1={170} y1={135} x2={360} y2={195} t={Math.max(0.45, raysT)} color="#FBBF24" strokeWidth={5.5} />
            <AnimatedRay x1={165} y1={160} x2={355} y2={225} t={Math.max(0.45, raysT)} color="#FBBF24" strokeWidth={5} />
            <AnimatedRay x1={175} y1={110} x2={375} y2={165} t={Math.max(0.45, raysT)} color="#FBBF24" strokeWidth={5} />

            {/* Dünya */}
            <g transform={`translate(455, 195) scale(${r2(lerp(1, 1.07, techShift))})`}>
              <circle cx="0" cy="0" r="95" fill="#0284C7" stroke="#7DD3FC" strokeWidth="3.5" />
              <path d="M -45 -35 C -15 -50, 20 -30, 12 5 C 5 35, -35 45, -50 10 Z" fill="#16A34A" fillOpacity="0.88" />
              <path d="M 28 -25 C 55 -15, 65 25, 35 48 C 18 35, 18 5, 28 -25 Z" fill="#22C55E" fillOpacity="0.85" />
            </g>
          </svg>
          <div className="text-[16px] font-semibold text-sky-100 text-center">
            Güneş’ten gelen enerji Dünya için tükenmeyen ve temiz bir kaynaktır.
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white/95 border-2 border-emerald-300 p-5 shadow-sm">
            <div className="text-[20px] font-black text-emerald-900">1. Temiz ve Çevre Dostu</div>
            <div className="text-[16px] font-semibold text-slate-700 mt-1">Zararlı gaz salımı oluşturmaz.</div>
          </div>
          <div className="rounded-2xl bg-white/95 border-2 border-amber-300 p-5 shadow-sm">
            <div className="text-[20px] font-black text-amber-900">2. Yenilenebilir Kaynak</div>
            <div className="text-[16px] font-semibold text-slate-700 mt-1">Fosil yakıtlar gibi tükenmez.</div>
          </div>
          <div
            className="rounded-2xl bg-white/95 border-2 p-5 shadow-sm"
            style={{ borderColor: techShift > 0.3 ? '#0284C7' : '#CBD5E1' }}
          >
            <div className="text-[20px] font-black text-sky-900">3. Yaygın Teknolojiler</div>
            <div className="text-[16px] font-semibold text-slate-700 mt-1">Elektrik, tarım ve ulaşımda kullanılır.</div>
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 23 — Güneş Panelleri Nasıl Çalışır? */
export function Scene23SolarPanelEnergyConversion(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const hitT = easeOutCubic(cueProgress(props, 'ışığı doğrudan', 0.15, 0.45, 1.1));
  const flowT = easeInOutCubic(cueProgress(props, 'elektrik enerjisine dönüştürür', 0.42, 0.82, 1.3));
  const darkPanelZoom = easeInOutCubic(cueProgress(props, 'koyu renkli tasarlanır', 0.65, 0.95, 1.1));
  const pulseT = (sceneTime * 0.6) % 1;

  return (
    <FenStage
      ariaLabel="Güneş panelinin ışığı elektrik enerjisine dönüştürmesi"
      title="Güneş Işığından Elektrik Enerjisine"
      rightTag="FB.6.4.7"
      caption="Güneş ışığı → Elektrik enerjisi"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-5 flex flex-col justify-center">
          <AssetPhotoFrame
            src={videoAssetUrl('isigin-sogurulmasi/solar-panels.jpg')}
            alt="Güneş paneli dizisi"
            caption="Koyu Renkli Güneş Panelleri"
            heightClass="h-[340px]"
            highlight={darkPanelZoom > 0.25}
          />
        </div>

        <div className="col-span-7 rounded-2xl bg-white/95 border-2 border-slate-300 p-5 flex flex-col justify-between shadow-sm">
          <div className="text-[20px] font-black text-slate-900">Enerji Dönüşüm Mekanizması</div>

          <svg viewBox="0 0 600 300" className="w-full h-[280px]">
            <SunOrb cx={88} cy={78} radius={32} pulseT={pulseT} />
            <AnimatedRay x1={125} y1={105} x2={225} y2={185} t={Math.max(0.45, hitT)} color="#F59E0B" strokeWidth={5} />
            <AnimatedRay x1={142} y1={90} x2={265} y2={170} t={Math.max(0.45, hitT)} color="#F59E0B" strokeWidth={4.5} />

            {/* Koyu Güneş Paneli */}
            <g transform="translate(245, 200) skewX(-18)">
              <rect x="-78" y="-42" width="156" height="84" rx="8" fill="#0F172A" stroke="#0284C7" strokeWidth="3.5" />
              <line x1="-26" y1="-42" x2="-26" y2="42" stroke="#38BDF8" strokeWidth="1.5" />
              <line x1="26" y1="-42" x2="26" y2="42" stroke="#38BDF8" strokeWidth="1.5" />
              <line x1="-78" y1="0" x2="78" y2="0" stroke="#38BDF8" strokeWidth="1.5" />
            </g>

            {/* Elektrik kablosu ve akım */}
            <AnimatedRay x1={320} y1={215} x2={475} y2={215} t={Math.max(0.25, flowT)} color="#0284C7" strokeWidth={6} dashed />

            {/* Lamba */}
            <g transform="translate(515, 190)">
              {flowT > 0.45 && (
                <circle cx="0" cy="-12" r={r2(34 + 10 * flowT)} fill="#FDE047" fillOpacity={r2(0.45 * flowT)} />
              )}
              <circle
                cx="0"
                cy="-12"
                r="26"
                fill={flowT > 0.45 ? '#FACC15' : '#E2E8F0'}
                stroke="#475569"
                strokeWidth="3"
              />
              <rect x="-12" y="14" width="24" height="18" rx="4" fill="#64748B" />
              <text x="0" y="56" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">
                {flowT > 0.45 ? 'Lamba Yanar' : 'Lamba'}
              </text>
            </g>
          </svg>

          <div className="text-[17px] font-bold text-slate-700 text-center">
            Koyu renkli yüzey ışığı daha fazla soğurur ve doğrudan elektrik üretir.
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 24 — Güneş Enerjisinin Günlük Yaşamda Kullanımı */
export function Scene24SolarDailyApplications(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'elektrik santrallerinde', fallbackProgress: 0.2 },
    { phrase: 'evlerin çatılarında', fallbackProgress: 0.45 },
    { phrase: 'sokak lambalarında', fallbackProgress: 0.7 },
    { phrase: 'park aydınlatmalarında', fallbackProgress: 0.88 },
  ]);

  return (
    <FenStage
      ariaLabel="Güneş enerjisinin günlük yaşamdaki kullanım alanları"
      title="Güneş Enerjisi Nerelerde Kullanılır?"
      rightTag="FB.6.4.7"
      caption="Ev – Santral – Sokak – Park"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-4 gap-5 items-stretch">
        <AssetPhotoFrame
          src={videoAssetUrl('isigin-sogurulmasi/solar-farm.jpg')}
          alt="Güneş enerjisi santrali"
          caption="Güneş Santralleri"
          highlight={stage === 1}
          heightClass="h-[310px]"
        />
        <AssetPhotoFrame
          src={videoAssetUrl('isigin-sogurulmasi/solar-panels.jpg')}
          alt="Çatı güneş panelleri"
          caption="Ev Çatıları"
          highlight={stage === 2}
          heightClass="h-[310px]"
        />
        <AssetPhotoFrame
          src={videoAssetUrl('isigin-sogurulmasi/solar-streetlight.jpg')}
          alt="Güneş enerjili sokak lambası"
          caption="Sokak & Park Lambaları"
          highlight={stage >= 3}
          heightClass="h-[310px]"
        />
        <AssetPhotoFrame
          src={videoAssetUrl('isigin-sogurulmasi/solar-collector.jpg')}
          alt="Güneş enerjili su kolektörü"
          caption="Su Isıtma Kolektörleri"
          highlight={stage === 4}
          heightClass="h-[310px]"
        />
      </div>
    </FenStage>
  );
}

/** SAHNE 25 — Tarımda Güneş Enerjisi */
export function Scene25SolarAgriculture(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const irrigateT = easeOutCubic(cueProgress(props, 'tarım alanları sulanabilir', 0.2, 0.55, 1.2));
  const greenhouseT = easeOutCubic(cueProgress(props, 'sıcaklık ve nem kontrolü', 0.58, 0.92, 1.2));
  const waveShift = Number((Math.sin(sceneTime * 5) * 6).toFixed(2));

  return (
    <FenStage
      ariaLabel="Tarımsal sulama ve seralarda güneş enerjisi"
      title="Güneş Enerjisi Tarımı Nasıl Destekler?"
      rightTag="FB.6.4.7"
      caption="Sulama – Sıcaklık – Nem"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-2 gap-6 items-stretch">
        <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-4 flex flex-col justify-between shadow-sm">
          <AssetPhotoFrame
            src={videoAssetUrl('isigin-sogurulmasi/solar-irrigation.jpg')}
            alt="Güneş enerjili tarımsal sulama"
            heightClass="h-[250px]"
            highlight={irrigateT > 0.2}
          />
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-sky-50 border border-sky-200 mt-3">
            <span className="text-[18px] font-black text-sky-950">Tarımsal Sulama Pompası</span>
            <span className="text-[16px] font-extrabold text-sky-700" style={{ transform: `translateX(${waveShift}px)` }}>
              Su Akışı Aktif →
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-4 flex flex-col justify-between shadow-sm">
          <AssetPhotoFrame
            src={videoAssetUrl('isigin-sogurulmasi/solar-greenhouse.jpg')}
            alt="Güneş enerjili sera"
            heightClass="h-[250px]"
            highlight={greenhouseT > 0.2}
          />
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-center">
              <div className="text-[13px] font-bold text-amber-800">Sera Sıcaklığı</div>
              <div className="text-[19px] font-black text-amber-950">{Math.round(lerp(20, 26, greenhouseT))}°C</div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
              <div className="text-[13px] font-bold text-emerald-800">Nem Dengesi</div>
              <div className="text-[19px] font-black text-emerald-950">%{Math.round(lerp(55, 68, greenhouseT))}</div>
            </div>
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 26 — Teknolojide Güneş Enerjisi */
export function Scene26SolarTechnologyApplications(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'hesap makinelerinde', fallbackProgress: 0.25 },
    { phrase: 'kol saatlerinde', fallbackProgress: 0.48 },
    { phrase: 'uzay araçlarında', fallbackProgress: 0.78 },
  ]);

  return (
    <FenStage
      ariaLabel="Teknolojide güneş enerjisi uygulamaları"
      title="Güneş Enerjisi ve Teknoloji"
      rightTag="FB.6.4.7"
      caption="Güneş enerjisi teknolojileri"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-3 gap-6 items-stretch">
        <AssetPhotoFrame
          src={videoAssetUrl('isigin-sogurulmasi/solar-calculator.jpg')}
          alt="Güneş enerjili hesap makinesi"
          caption="Güneş Enerjili Hesap Makinesi"
          highlight={stage === 1}
          heightClass="h-[320px]"
        />
        <AssetPhotoFrame
          src={videoAssetUrl('isigin-sogurulmasi/solar-watch.jpg')}
          alt="Güneş enerjili kol saati"
          caption="Güneş Enerjili Kol Saati"
          highlight={stage === 2}
          heightClass="h-[320px]"
        />
        <AssetPhotoFrame
          src={videoAssetUrl('isigin-sogurulmasi/solar-spacecraft.jpg')}
          alt="Güneş panelli uzay aracı"
          caption="Uzay Araçları ve Uydular"
          highlight={stage >= 3}
          heightClass="h-[320px]"
        />
      </div>
    </FenStage>
  );
}

/** SAHNE 27 — Güneş Enerjisiyle Su Arıtma */
export function Scene27SolarWaterPurification(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const evapT = easeOutCubic(cueProgress(props, 'buharlaştırılır', 0.25, 0.55, 1.2));
  const condT = easeOutCubic(cueProgress(props, 'yoğunlaşarak', 0.5, 0.78, 1.2));
  const collectT = easeOutCubic(cueProgress(props, 'ayrı bir kapta toplanır', 0.72, 0.96, 1.1));
  const pulseT = (sceneTime * 0.55) % 1;

  return (
    <FenStage
      ariaLabel="Güneş enerjisiyle su arıtma düzeneği"
      title="Güneş Işığıyla Su Arıtılabilir mi?"
      rightTag="FB.6.4.7"
      caption="Buharlaşma → Yoğunlaşma → Toplanma"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-5 flex flex-col justify-center">
          <AssetPhotoFrame
            src={videoAssetUrl('isigin-sogurulmasi/solar-water-purification.jpg')}
            alt="Güneş enerjili su arıtma sistemi"
            caption="Güneş Enerjili Su Arıtma"
            heightClass="h-[340px]"
            highlight
          />
        </div>

        <div className="col-span-7 rounded-2xl bg-white/95 border-2 border-slate-300 p-5 flex flex-col justify-between shadow-sm">
          <div className="text-[20px] font-black text-slate-900">Buharlaşma ve Yoğunlaşma Düzeneği</div>
          <svg viewBox="0 0 600 300" className="w-full h-[280px]">
            <SunOrb cx={90} cy={68} radius={28} pulseT={pulseT} />
            <AnimatedRay x1={122} y1={85} x2={245} y2={190} t={1} color="#F59E0B" strokeWidth={4.5} />

            {/* Şeffaf eğimli kapak */}
            <polygon points="150,245 150,155 415,95 415,245" fill="#E0F2FE" fillOpacity="0.4" stroke="#0284C7" strokeWidth="3.5" />

            {/* Tuzlu / Kirli Su Havuzu */}
            <rect x="165" y="205" width="165" height="36" rx="4" fill="#B45309" fillOpacity="0.7" />
            <text x="247" y="229" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
              Arıtılacak Su
            </text>

            {/* Yükselen buhar okları */}
            {evapT > 0.15 &&
              [210, 250, 290].map((bx, i) => (
                <AnimatedRay
                  key={bx}
                  x1={bx}
                  y1={200}
                  x2={bx + 10}
                  y2={132 - i * 6}
                  t={evapT}
                  color="#38BDF8"
                  strokeWidth={3.5}
                  dashed
                />
              ))}

            {/* Yoğunlaşan damlalar */}
            {condT > 0.15 &&
              [0, 1, 2].map((i) => (
                <circle
                  key={i}
                  cx={r2(lerp(280 + i * 35, 385, condT))}
                  cy={r2(lerp(125 - i * 8, 185, condT))}
                  r="5.5"
                  fill="#0284C7"
                />
              ))}

            {/* Temiz su toplama kabı */}
            <rect x="430" y="175" width="110" height="70" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
            <rect
              x="434"
              y={r2(lerp(235, 200, collectT))}
              width="102"
              height={r2(lerp(6, 41, collectT))}
              rx="4"
              fill="#38BDF8"
            />
            <text x="485" y="268" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">
              Temiz Su
            </text>
          </svg>
          <div className="text-[17px] font-bold text-slate-700 text-center">
            Güneş ısısıyla buharlaşan su, temiz yüzeyde yoğunlaşarak ayrı kapta toplanır.
          </div>
        </div>
      </div>
    </FenStage>
  );
}
