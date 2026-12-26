'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnimatedRay,
  AssetPhotoFrame,
  FEN_COLORS,
  FenStage,
  r2,
  SunOrb,
  ThermometerGauge,
} from './shared';

/** SAHNE 01 — Siyah mı, Beyaz mı Daha Fazla Isınır? */
export function Scene01LightAbsorptionOpening(props: PreviewSceneProps) {
  const { progress, sceneTime, durationSec, thumbnail } = props;

  const raysT = easeOutCubic(cueProgress(props, 'altında bekliyor', 0.2, 0.45, 1.2));
  const thermoT = easeInOutCubic(cueProgress(props, 'hangisi daha fazla ısınır', 0.45, 0.72, 1.5));
  const camZoom = easeInOutCubic(cueProgress(props, 'yalnızca renk', 0.62, 0.88, 1.4));
  const titleBandT = easeOutCubic(segment(progress, 0.82, 0.96));

  const blackTemp = lerp(0.18, 0.9, thermoT);
  const whiteTemp = lerp(0.18, 0.4, thermoT);
  const pulseT = (sceneTime * 0.4) % 1;

  if (thumbnail) {
    return (
      <FenStage ariaLabel="Siyah ve beyaz otomobil" thumbnail>
        <svg viewBox="0 0 1280 720" className="w-full h-full">
          <SunOrb cx={640} cy={125} radius={44} />
          <AnimatedRay x1={600} y1={170} x2={370} y2={395} t={1} color="#F59E0B" strokeWidth={5} />
          <AnimatedRay x1={680} y1={170} x2={910} y2={395} t={1} color="#F59E0B" strokeWidth={5} />
          <rect x="230" y="390" width="280" height="110" rx="28" fill="#1E293B" />
          <rect x="770" y="390" width="280" height="110" rx="28" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
        </svg>
      </FenStage>
    );
  }

  return (
    <FenStage
      ariaLabel="Siyah ve beyaz otomobil sıcaklık karşılaştırması"
      eyebrow="6. Sınıf · Fen Bilimleri"
      title="Siyah mı, Beyaz mı?"
      rightTag="FB.6.4.4"
      caption={titleBandT > 0.2 ? 'IŞIĞIN SOĞURULMASI — Renk ve sıcaklık ilişkisi' : 'İki özdeş otomobil aynı Güneş ışığı altında bekliyor'}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] rounded-2xl bg-gradient-to-b from-sky-100 via-sky-50 to-slate-100 border border-slate-300 overflow-hidden shadow-inner">
        <svg viewBox="0 0 1168 480" className="w-full h-full">
          {/* Zemin */}
          <rect x="0" y="355" width="1168" height="125" fill="#CBD5E1" />
          <line x1="0" y1="355" x2="1168" y2="355" stroke="#94A3B8" strokeWidth="3" />

          {/* Kamera yaklaşma grubu */}
          <g
            transform={`translate(${r2(584)}, ${r2(280)}) scale(${r2(lerp(1, 1.07, camZoom))}) translate(${r2(-584)}, ${r2(-280)})`}
          >
            {/* Güneş */}
            <SunOrb cx={584} cy={72} radius={34} pulseT={pulseT} />

            {/* Eşit Güneş ışınları */}
            <AnimatedRay x1={542} y1={108} x2={315} y2={265} t={Math.max(0.25, raysT)} color="#F59E0B" strokeWidth={4.5} />
            <AnimatedRay x1={560} y1={112} x2={380} y2={265} t={Math.max(0.25, raysT)} color="#F59E0B" strokeWidth={4} />
            <AnimatedRay x1={626} y1={108} x2={850} y2={265} t={Math.max(0.25, raysT)} color="#F59E0B" strokeWidth={4.5} />
            <AnimatedRay x1={608} y1={112} x2={785} y2={265} t={Math.max(0.25, raysT)} color="#F59E0B" strokeWidth={4} />

            {/* Sol: Siyah Otomobil */}
            <g transform="translate(335, 320)">
              <path
                d="M -140 15 L -120 -35 L -55 -65 L 55 -65 L 110 -30 L 145 -18 L 145 25 L -140 25 Z"
                fill="#1E293B"
                stroke="#0F172A"
                strokeWidth="3"
              />
              <path d="M -95 -32 L -48 -56 L 45 -56 L 88 -32 Z" fill="#475569" />
              <circle cx="-82" cy="28" r="24" fill="#0F172A" stroke="#64748B" strokeWidth="4" />
              <circle cx="-82" cy="28" r="10" fill="#CBD5E1" />
              <circle cx="88" cy="28" r="24" fill="#0F172A" stroke="#64748B" strokeWidth="4" />
              <circle cx="88" cy="28" r="10" fill="#CBD5E1" />
              <text x="0" y="76" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="800">
                Siyah Otomobil
              </text>
            </g>

            {/* Sağ: Beyaz Otomobil */}
            <g transform="translate(833, 320)">
              <path
                d="M -140 15 L -120 -35 L -55 -65 L 55 -65 L 110 -30 L 145 -18 L 145 25 L -140 25 Z"
                fill="#FFFFFF"
                stroke="#64748B"
                strokeWidth="3"
              />
              <path d="M -95 -32 L -48 -56 L 45 -56 L 88 -32 Z" fill="#BAE6FD" />
              <circle cx="-82" cy="28" r="24" fill="#0F172A" stroke="#64748B" strokeWidth="4" />
              <circle cx="-82" cy="28" r="10" fill="#CBD5E1" />
              <circle cx="88" cy="28" r="24" fill="#0F172A" stroke="#64748B" strokeWidth="4" />
              <circle cx="88" cy="28" r="10" fill="#CBD5E1" />
              <text x="0" y="76" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="800">
                Beyaz Otomobil
              </text>
            </g>

            {/* Termometreler */}
            <g opacity={r2(Math.max(0.75, thermoT))}>
              <ThermometerGauge x={135} y={295} height={135} ratio={blackTemp} label="Daha Sıcak" />
              <ThermometerGauge x={1033} y={295} height={135} ratio={whiteTemp} label="Daha Serin" />
            </g>
          </g>

          {/* Kapanışa doğru kısa konu başlık bandı */}
          {titleBandT > 0.05 && (
            <g opacity={r2(titleBandT)} transform="translate(584, 175)">
              <rect x="-225" y="-32" width="450" height="64" rx="16" fill="#0F172A" fillOpacity="0.92" />
              <text x="0" y="9" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900" letterSpacing="1.5">
                IŞIĞIN SOĞURULMASI
              </text>
            </g>
          )}
        </svg>

        {/* Düşünme süresi göstergesi */}
        {thermoT > 0.85 && titleBandT < 0.25 && (
          <div className="absolute top-4 right-4 px-4 py-2 rounded-full bg-amber-100 border-2 border-amber-400 text-amber-950 text-[16px] font-extrabold shadow-sm">
            Tahmin et: Hangisi daha fazla ısınır? ({Math.max(1, Math.ceil((1 - progress) * durationSec * 0.25))} sn)
          </div>
        )}
      </div>
    </FenStage>
  );
}

/** SAHNE 02 — Işık Maddeyle Karşılaşınca Ne Olur? */
export function Scene02LightMatterInteraction(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'ışığın geçmesine', fallbackProgress: 0.25 },
    { phrase: 'geri yansıtabilir', fallbackProgress: 0.52 },
    { phrase: 'soğurulma denir', fallbackProgress: 0.78 },
  ]);

  const passT = easeOutCubic(cueProgress(props, 'ışığın geçmesine', 0.2, 0.45, 1.2));
  const reflectT = easeOutCubic(cueProgress(props, 'geri yansıtabilir', 0.45, 0.72, 1.2));
  const absorbT = easeOutCubic(cueProgress(props, 'soğurulma denir', 0.72, 0.95, 1.2));

  return (
    <FenStage
      ariaLabel="Işığın maddeyle üç etkileşimi"
      title="Işığın Maddeyle Etkileşimi"
      rightTag="FB.6.4.4"
      caption="Geçme – Yansıma – Soğurulma"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-3 gap-6">
        {/* 1. Saydam Madde (Geçme) */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-5 flex flex-col justify-between shadow-sm"
          style={{ borderColor: stage >= 1 ? FEN_COLORS.sky : FEN_COLORS.slateBorder }}
        >
          <div className="text-[22px] font-black text-slate-900 text-center">1. Geçme</div>
          <svg viewBox="0 0 320 260" className="w-full h-[250px]">
            <rect x="148" y="30" width="24" height="200" rx="6" fill="#BAE6FD" fillOpacity="0.65" stroke="#0284C7" strokeWidth="2.5" />
            <AnimatedRay x1={25} y1={130} x2={148} y2={130} t={Math.max(0.5, passT)} color="#F59E0B" strokeWidth={5} />
            <AnimatedRay x1={172} y1={130} x2={295} y2={130} t={passT} color="#F59E0B" strokeWidth={5} />
          </svg>
          <div className="text-[17px] font-bold text-slate-700 text-center">
            Saydam maddelerden ışık geçer.
          </div>
        </div>

        {/* 2. Parlak Yüzey (Yansıma) */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-5 flex flex-col justify-between shadow-sm"
          style={{ borderColor: stage >= 2 ? FEN_COLORS.teal : FEN_COLORS.slateBorder }}
        >
          <div className="text-[22px] font-black text-slate-900 text-center">2. Yansıma</div>
          <svg viewBox="0 0 320 260" className="w-full h-[250px]">
            <rect x="180" y="30" width="18" height="200" rx="4" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
            <AnimatedRay x1={30} y1={70} x2={180} y2={130} t={Math.max(0.5, reflectT)} color="#F59E0B" strokeWidth={5} />
            <AnimatedRay x1={180} y1={130} x2={30} y2={190} t={reflectT} color="#0D9488" strokeWidth={5} />
          </svg>
          <div className="text-[17px] font-bold text-slate-700 text-center">
            Ayna gibi yüzeyler ışığı geri yansıtır.
          </div>
        </div>

        {/* 3. Koyu Cisim (Soğurulma) */}
        <div
          className="rounded-2xl bg-white/95 border-2 p-5 flex flex-col justify-between shadow-sm"
          style={{ borderColor: stage >= 3 ? FEN_COLORS.amber : FEN_COLORS.slateBorder }}
        >
          <div className="text-[22px] font-black text-slate-900 text-center">3. Soğurulma</div>
          <svg viewBox="0 0 320 260" className="w-full h-[250px]">
            <rect x="170" y="45" width="76" height="170" rx="14" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            <AnimatedRay x1={30} y1={130} x2={170} y2={130} t={Math.max(0.5, absorbT)} color="#F59E0B" strokeWidth={5} />
            {absorbT > 0.2 && (
              <circle cx="208" cy="130" r={r2(18 + absorbT * 20)} fill="#F97316" fillOpacity={r2(0.35 * absorbT)} />
            )}
          </svg>
          <div className="text-[17px] font-bold text-slate-700 text-center">
            Cisim tarafından ışığın tutulmasıdır.
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 03 — Işık Enerjisi Isı Enerjisine Dönüşür */
export function Scene03AbsorptionHeatConversion(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const absorbT = easeOutCubic(cueProgress(props, 'ışığı soğurduğunda', 0.15, 0.45, 1.3));
  const heatT = easeInOutCubic(cueProgress(props, 'ısı enerjisine dönüşür', 0.4, 0.72, 1.4));
  const thermoT = easeOutCubic(cueProgress(props, 'sıcaklığı artabilir', 0.58, 0.9, 1.4));
  const pulseT = (sceneTime * 0.5) % 1;

  return (
    <FenStage
      ariaLabel="Soğurulan ışığın ısı enerjisine dönüşmesi"
      title="Soğurulan Işık Isı Oluşturur"
      rightTag="FB.6.4.4"
      caption="Işık enerjisi → Isı enerjisi"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] rounded-2xl bg-white/95 border border-slate-300 shadow-sm overflow-hidden">
        <svg viewBox="0 0 1168 480" className="w-full h-full">
          <SunOrb cx={200} cy={100} radius={42} pulseT={pulseT} />
          <AnimatedRay x1={245} y1={132} x2={495} y2={280} t={Math.max(0.35, absorbT)} color="#F59E0B" strokeWidth={5} />
          <AnimatedRay x1={228} y1={150} x2={455} y2={315} t={Math.max(0.35, absorbT)} color="#F59E0B" strokeWidth={4.5} />
          <AnimatedRay x1={262} y1={115} x2={545} y2={265} t={Math.max(0.35, absorbT)} color="#F59E0B" strokeWidth={4.5} />

          {/* Koyu renkli yüzey */}
          <g transform="translate(560, 315)">
            <rect x="-185" y="-42" width="370" height="84" rx="18" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            <text x="0" y="7" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">
              Koyu Renkli Yüzey
            </text>
            {/* Yükselen ısı dalgaları */}
            {heatT > 0.1 &&
              [-90, 0, 90].map((hx, idx) => (
                <path
                  key={idx}
                  d={`M ${hx} -54 Q ${hx - 14} -85 ${hx} -112 T ${hx} -162`}
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  opacity={r2(0.85 * heatT)}
                  transform={`translate(0, ${Number((-12 * Math.sin((pulseT + idx * 0.3) * Math.PI * 2)).toFixed(2))})`}
                />
              ))}
          </g>

          {/* Enerji Dönüşüm Kutusu */}
          <g transform="translate(560, 108)">
            <rect x="-210" y="-34" width="420" height="68" rx="16" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" />
            <text x="0" y="8" textAnchor="middle" fill="#92400E" fontSize="22" fontWeight="900">
              Işık Enerjisi → Isı Enerjisi
            </text>
          </g>

          {/* Termometre */}
          <ThermometerGauge
            x={945}
            y={325}
            height={175}
            ratio={lerp(0.2, 0.92, thermoT)}
            label="Sıcaklık Artar"
          />
        </svg>
      </div>
    </FenStage>
  );
}

/** SAHNE 04 — Açık ve Koyu Renklerin Farkı */
export function Scene04DarkLightAbsorption(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const darkT = easeOutCubic(cueProgress(props, 'büyük bir kısmını soğurur', 0.15, 0.45, 1.3));
  const lightT = easeOutCubic(cueProgress(props, 'büyük bir kısmını yansıtır', 0.42, 0.72, 1.3));
  const compareT = easeInOutCubic(cueProgress(props, 'daha fazla ısınabilir', 0.68, 0.95, 1.2));

  return (
    <FenStage
      ariaLabel="Siyah ve beyaz kumaş karşılaştırması"
      title="Renkler Isınmayı Nasıl Etkiler?"
      rightTag="FB.6.4.4"
      caption="Koyu renk: Daha fazla soğurma · Açık renk: Daha fazla yansıma"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-2 gap-6">
        {/* Siyah Kumaş */}
        <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-5 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black text-slate-900">Siyah Kumaş</span>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-[15px] font-extrabold">
              Çok Soğurur
            </span>
          </div>
          <svg viewBox="0 0 500 280" className="w-full h-[270px]">
            <AnimatedRay x1={70} y1={30} x2={185} y2={145} t={Math.max(0.4, darkT)} color="#F59E0B" strokeWidth={5} />
            <AnimatedRay x1={150} y1={30} x2={225} y2={145} t={Math.max(0.4, darkT)} color="#F59E0B" strokeWidth={5} />
            <AnimatedRay x1={230} y1={30} x2={265} y2={145} t={Math.max(0.4, darkT)} color="#F59E0B" strokeWidth={5} />
            <rect x="115" y="145" width="210" height="95" rx="16" fill="#0F172A" />
            <ThermometerGauge x={410} y={220} height={155} ratio={lerp(0.2, 0.94, Math.max(darkT, compareT))} />
          </svg>
          <div className="text-[17px] font-bold text-slate-700 text-center">
            Gelen ışığın büyük kısmı tutulur, sıcaklık hızla artar.
          </div>
        </div>

        {/* Beyaz Kumaş */}
        <div className="rounded-2xl bg-white/95 border-2 border-slate-300 p-5 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black text-slate-900">Beyaz Kumaş</span>
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[15px] font-extrabold">
              Çok Yansıtır
            </span>
          </div>
          <svg viewBox="0 0 500 280" className="w-full h-[270px]">
            <AnimatedRay x1={70} y1={30} x2={165} y2={145} t={Math.max(0.4, lightT)} color="#F59E0B" strokeWidth={5} />
            <AnimatedRay x1={165} y1={145} x2={255} y2={35} t={lightT} color="#0D9488" strokeWidth={5} />
            <AnimatedRay x1={190} y1={30} x2={245} y2={145} t={Math.max(0.4, lightT)} color="#F59E0B" strokeWidth={5} />
            <AnimatedRay x1={245} y1={145} x2={315} y2={35} t={lightT} color="#0D9488" strokeWidth={5} />
            <rect x="115" y="145" width="210" height="95" rx="16" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
            <ThermometerGauge x={410} y={220} height={155} ratio={lerp(0.2, 0.42, Math.max(lightT, compareT))} />
          </svg>
          <div className="text-[17px] font-bold text-slate-700 text-center">
            Gelen ışığın büyük kısmı geri yansır, daha az ısınır.
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 05 — Günlük Hayatta Renk Tercihleri */
export function Scene05ClothingSeasonExample(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const summerT = easeOutCubic(cueProgress(props, 'yaz aylarında', 0.12, 0.45, 1.2));
  const winterT = easeOutCubic(cueProgress(props, 'kış aylarında', 0.42, 0.78, 1.2));
  const absorbHintT = easeOutCubic(cueProgress(props, 'daha fazla ışık soğurur', 0.7, 0.96, 1.1));

  return (
    <FenStage
      ariaLabel="Yazın açık kışın koyu giysi tercihi"
      title="Yazın Neden Açık Renk Giyeriz?"
      rightTag="FB.6.4.4"
      caption="Yazın açık, kışın koyu"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-2 gap-6">
        {/* Yaz */}
        <div
          className="rounded-2xl bg-gradient-to-b from-amber-50 to-white border-2 p-6 flex flex-col justify-between shadow-sm"
          style={{
            borderColor: summerT > 0.2 ? '#D97706' : '#CBD5E1',
            transform: `scale(${r2(lerp(1, 1.02, summerT * (1 - winterT * 0.5)))})`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[24px] font-black text-amber-950">Yaz Mevsimi</span>
            <span className="px-3.5 py-1 rounded-full bg-amber-200 text-amber-950 text-[15px] font-extrabold">
              Açık Renk Tişört
            </span>
          </div>
          <svg viewBox="0 0 480 260" className="w-full h-[250px]">
            {/* Tişört vektör şekli */}
            <path
              d="M 175 55 L 210 55 Q 240 78 270 55 L 305 55 L 350 95 L 322 132 L 298 116 L 298 225 L 182 225 L 182 116 L 158 132 L 130 95 Z"
              fill="#F8FAFC"
              stroke="#64748B"
              strokeWidth="3.5"
            />
            <AnimatedRay x1={70} y1={45} x2={195} y2={125} t={Math.max(0.4, summerT)} color="#F59E0B" strokeWidth={5} />
            <AnimatedRay x1={195} y1={125} x2={90} y2={200} t={summerT} color="#0D9488" strokeWidth={5} />
          </svg>
          <div className="text-[18px] font-bold text-slate-800 text-center">
            Açık renkler ışığı yansıtır, vücudu serin tutar.
          </div>
        </div>

        {/* Kış */}
        <div
          className="rounded-2xl bg-gradient-to-b from-slate-100 to-white border-2 p-6 flex flex-col justify-between shadow-sm"
          style={{
            borderColor: winterT > 0.2 ? '#0F172A' : '#CBD5E1',
            transform: `scale(${r2(lerp(1, 1.02, winterT))})`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[24px] font-black text-slate-900">Kış Mevsimi</span>
            <span className="px-3.5 py-1 rounded-full bg-slate-800 text-white text-[15px] font-extrabold">
              Koyu Renk Mont
            </span>
          </div>
          <svg viewBox="0 0 480 260" className="w-full h-[250px]">
            <path
              d="M 170 50 L 210 50 Q 240 72 270 50 L 310 50 L 360 110 L 330 145 L 302 124 L 302 225 L 178 225 L 178 124 L 150 145 L 120 110 Z"
              fill="#1E293B"
              stroke="#0F172A"
              strokeWidth="3.5"
            />
            <line x1="240" y1="70" x2="240" y2="225" stroke="#475569" strokeWidth="3" />
            <AnimatedRay x1={70} y1={45} x2={195} y2={125} t={Math.max(0.4, winterT)} color="#F59E0B" strokeWidth={5} />
            {absorbHintT > 0.1 && (
              <circle cx="235" cy="145" r={r2(24 + absorbHintT * 18)} fill="#F97316" fillOpacity={r2(0.32 * absorbHintT)} />
            )}
          </svg>
          <div className="text-[18px] font-bold text-slate-800 text-center">
            Koyu renkler daha fazla ışık soğurur, sıcak tutar.
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 06 — Radyometre Nasıl Çalışır? */
export function Scene06RadiometerOperation(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const lightHit = easeOutCubic(cueProgress(props, 'ışığın soğurulmasıyla', 0.25, 0.55, 1.3));
  const spinActive = hasReachedCue(props, 'hareket enerjisine dönüşür', 0.52);
  const measureGlow = easeOutCubic(cueProgress(props, 'ışık şiddetinin ölçülmesinde', 0.72, 0.95, 1.2));

  // Deterministik dönme açısı (hızlanarak)
  const spinAngle = spinActive ? r2((sceneTime * 190) % 360) : r2((sceneTime * 35) % 360);

  return (
    <FenStage
      ariaLabel="Crookes radyometresi çalışma ilkesi"
      title="Radyometre"
      rightTag="FB.6.4.4"
      caption="Işık enerjisi → Hareket enerjisi"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-5 flex flex-col justify-center">
          <AssetPhotoFrame
            src={videoAssetUrl('isigin-sogurulmasi/radiometer.jpg')}
            alt="Crookes Radyometresi"
            caption="Gerçek Crookes Radyometresi"
            fit="contain"
            heightClass="h-[340px]"
            highlight
          />
        </div>

        <div className="col-span-7 rounded-2xl bg-white/95 border-2 border-slate-300 p-5 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">Kanatçıkların Dönme Mekanizması</span>
            <span
              className="px-3.5 py-1 rounded-full text-[14px] font-extrabold"
              style={{
                backgroundColor: measureGlow > 0.3 ? '#CCFBF1' : '#E0F2FE',
                color: '#0F172A',
              }}
            >
              Işık Şiddeti Ölçümü
            </span>
          </div>

          <svg viewBox="0 0 600 320" className="w-full h-[300px]">
            {/* Işık kaynağı */}
            <SunOrb cx={95} cy={150} radius={32} pulseT={(sceneTime * 0.6) % 1} />
            <AnimatedRay x1={135} y1={150} x2={295} y2={150} t={Math.max(0.45, lightHit)} color="#F59E0B" strokeWidth={5} />
            <AnimatedRay x1={132} y1={128} x2={295} y2={128} t={Math.max(0.45, lightHit)} color="#F59E0B" strokeWidth={4} />

            {/* Cam fanus */}
            <circle cx="385" cy="155" r="115" fill="#F0F9FF" fillOpacity="0.65" stroke="#0284C7" strokeWidth="3.5" />
            <rect x="355" y="266" width="60" height="24" rx="6" fill="#475569" />

            {/* Dönen kanatçıklar */}
            <g transform={`translate(385, 155) rotate(${spinAngle})`}>
              <line x1="-68" y1="0" x2="68" y2="0" stroke="#334155" strokeWidth="3.5" />
              <line x1="0" y1="-68" x2="0" y2="68" stroke="#334155" strokeWidth="3.5" />
              {/* Siyah & Beyaz yüzeyler */}
              <rect x="-78" y="-14" width="24" height="28" rx="3" fill="#0F172A" />
              <rect x="54" y="-14" width="24" height="28" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
              <rect x="-14" y="-78" width="28" height="24" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
              <rect x="-14" y="54" width="28" height="24" rx="3" fill="#0F172A" />
            </g>
            <circle cx="385" cy="155" r="7" fill="#0D9488" />
          </svg>

          <div className="text-[17px] font-bold text-slate-700 text-center">
            Siyah yüzeyler ışığı daha fazla soğurur, kanatçıklar hızla döner.
          </div>
        </div>
      </div>
    </FenStage>
  );
}
