'use client';

import React from 'react';
import { cueProgress, cueStage, easeOutCubic } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AnimatedRay, FenStage, ScientificEye } from './shared';

function BagSvg({ fill, stroke = '#1E293B' }: { fill: string; stroke?: string }) {
  return (
    <g>
      <path d="M -26 -42 C -26 -64, 26 -64, 26 -42" fill="none" stroke={stroke} strokeWidth="7" strokeLinecap="round" />
      <rect x="-52" y="-40" width="104" height="96" rx="18" fill={fill} stroke={stroke} strokeWidth="3.5" />
      <rect x="-32" y="2" width="64" height="34" rx="8" fill="#0F172A" fillOpacity="0.16" />
    </g>
  );
}

/** SAHNE 18 — Mavi Işık Altında Mavi Çanta */
export function Scene18BlueObjectBlueLight(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const beamIn = easeOutCubic(cueProgress(props, 'mavi ışık gönderdiğimizde', 0.25, 0.58, 1.1));
  const reflectOut = easeOutCubic(cueProgress(props, 'yansıtır', 0.48, 0.8, 1.1));
  const eyeGlow = easeOutCubic(cueProgress(props, 'mavi görürüz', 0.72, 0.96, 1.0));

  return (
    <FenStage
      ariaLabel="Mavi ışık altında mavi çanta"
      title="Kendi Renginde Işık"
      rightTag="FB.6.4.6"
      caption="Mavi cisim + Mavi ışık → Mavi görünüm"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] rounded-2xl bg-slate-900 border-2 border-slate-700 p-5 flex flex-col justify-between shadow-lg">
        <svg viewBox="0 0 1120 380" className="w-full h-[350px]">
          {/* Mavi ışık kaynağı */}
          <rect x="75" y="75" width="70" height="44" rx="10" fill="#1E40AF" stroke="#60A5FA" strokeWidth="2.5" />
          <text x="110" y="145" textAnchor="middle" fill="#93C5FD" fontSize="16" fontWeight="800">
            Mavi Işık
          </text>

          <g transform="translate(540, 240)">
            <BagSvg fill="#2563EB" stroke="#93C5FD" />
            <text x="0" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
              Mavi Çanta
            </text>
          </g>

          <AnimatedRay x1={155} y1={102} x2={480} y2={220} t={Math.max(0.45, beamIn)} color="#3B82F6" strokeWidth={6} />
          <AnimatedRay x1={600} y1={220} x2={910} y2={115} t={Math.max(0.25, reflectOut)} color="#3B82F6" strokeWidth={6} />
          <g transform="translate(960, 105)">
            <ScientificEye x={0} y={0} scale={1.3} glowT={eyeGlow} />
          </g>
        </svg>
        <div className="text-[17px] font-bold text-sky-100 text-center">
          Mavi çanta kendi rengindeki mavi ışığı yansıtır ve mavi görünür.
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 19 — Mavi Çantaya Kırmızı veya Yeşil Işık */
export function Scene19BlueObjectOtherLight(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'kırmızı veya yeşil ışık', fallbackProgress: 0.25 },
    { phrase: 'soğurur', fallbackProgress: 0.55 },
    { phrase: 'siyah görünür', fallbackProgress: 0.8 },
  ]);

  const cases = [
    {
      title: 'Mavi Işık Altında',
      lightColor: '#3B82F6',
      bagFill: '#2563EB',
      result: 'Mavi Görünür (Yansıtır)',
      reflects: true,
      active: stage >= 0,
    },
    {
      title: 'Kırmızı Işık Altında',
      lightColor: '#EF4444',
      bagFill: '#111827',
      result: 'Siyah Görünür (Soğurur)',
      reflects: false,
      active: stage >= 1,
    },
    {
      title: 'Yeşil Işık Altında',
      lightColor: '#22C55E',
      bagFill: '#111827',
      result: 'Siyah Görünür (Soğurur)',
      reflects: false,
      active: stage >= 2,
    },
  ];

  return (
    <FenStage
      ariaLabel="Mavi çantanın farklı ana renk ışıklardaki görünümü"
      title="Farklı Renk Işıkta Ne Olur?"
      rightTag="FB.6.4.6"
      caption="Farklı ana renk ışık → Soğurulur → Siyah görünüm"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-3 gap-6">
        {cases.map((c) => (
          <div
            key={c.title}
            className="rounded-2xl bg-slate-900 border-2 p-5 flex flex-col justify-between shadow-md"
            style={{ borderColor: c.active ? c.lightColor : '#334155' }}
          >
            <div className="text-[19px] font-black text-white text-center">{c.title}</div>
            <svg viewBox="0 0 320 260" className="w-full h-[250px]">
              <AnimatedRay x1={55} y1={35} x2={145} y2={135} t={c.active ? 1 : 0.4} color={c.lightColor} strokeWidth={5.5} />
              {c.reflects && (
                <AnimatedRay x1={175} y1={135} x2={270} y2={35} t={1} color={c.lightColor} strokeWidth={5.5} />
              )}
              <g transform="translate(160, 175)">
                <BagSvg fill={c.bagFill} stroke="#64748B" />
              </g>
            </svg>
            <div className="px-3 py-2 rounded-xl bg-slate-800 text-center text-[16px] font-extrabold text-slate-100">
              {c.result}
            </div>
          </div>
        ))}
      </div>
    </FenStage>
  );
}

/** SAHNE 20 — Beyaz Çanta ve Yeşil Şapka */
export function Scene20WhiteAndGreenObject(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const whiteReflect = easeOutCubic(cueProgress(props, 'mavi görünür', 0.2, 0.52, 1.1));
  const greenAbsorb = easeOutCubic(cueProgress(props, 'siyah görünür', 0.58, 0.92, 1.1));

  return (
    <FenStage
      ariaLabel="Mavi ışık altında beyaz çanta ve yeşil şapka"
      title="Beyaz Cisimler Her Rengi Yansıtır"
      rightTag="FB.6.4.6"
      caption="Beyaz cisim: Gelen rengi yansıtır | Farklı renk: Soğurur"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-2 gap-6">
        {/* Beyaz Çanta */}
        <div className="rounded-2xl bg-slate-900 border-2 border-blue-400 p-5 flex flex-col justify-between shadow-md">
          <div className="text-[21px] font-black text-white text-center">Beyaz Çanta + Mavi Işık</div>
          <svg viewBox="0 0 480 270" className="w-full h-[260px]">
            <AnimatedRay x1={85} y1={35} x2={220} y2={145} t={Math.max(0.5, whiteReflect)} color="#3B82F6" strokeWidth={6} />
            <AnimatedRay x1={260} y1={145} x2={395} y2={35} t={Math.max(0.35, whiteReflect)} color="#3B82F6" strokeWidth={6} />
            <g transform="translate(240, 185)">
              <BagSvg fill="#3B82F6" stroke="#93C5FD" />
            </g>
          </svg>
          <div className="text-[17px] font-bold text-sky-200 text-center">
            Beyaz cisim mavi ışığı yansıtır → Mavi görünür.
          </div>
        </div>

        {/* Yeşil Şapka */}
        <div className="rounded-2xl bg-slate-900 border-2 border-slate-600 p-5 flex flex-col justify-between shadow-md">
          <div className="text-[21px] font-black text-white text-center">Yeşil Şapka + Mavi Işık</div>
          <svg viewBox="0 0 480 270" className="w-full h-[260px]">
            <AnimatedRay x1={85} y1={35} x2={220} y2={155} t={Math.max(0.5, greenAbsorb)} color="#3B82F6" strokeWidth={6} />
            {/* Şapka şekli */}
            <g transform="translate(240, 185)">
              <path
                d="M -72 18 C -72 -42, 65 -42, 65 18 Z"
                fill={greenAbsorb > 0.35 ? '#111827' : '#16A34A'}
                stroke="#64748B"
                strokeWidth="3.5"
              />
              <path d="M -82 18 L 102 18 C 108 28, 95 34, 65 32 L -82 30 Z" fill={greenAbsorb > 0.35 ? '#0F172A' : '#15803D'} stroke="#64748B" strokeWidth="3" />
            </g>
          </svg>
          <div className="text-[17px] font-bold text-slate-200 text-center">
            Yeşil cisim mavi ışığı soğurur → Siyah görünür.
          </div>
        </div>
      </div>
    </FenStage>
  );
}

/** SAHNE 21 — Kırmızı Kalem: Beyaz ve Yeşil Işık */
export function Scene21RedPencilLightComparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const whiteStep = easeOutCubic(cueProgress(props, 'beyaz ışık altında', 0.12, 0.48, 1.1));
  const greenStep = easeOutCubic(cueProgress(props, 'siyah görünür', 0.55, 0.92, 1.1));

  return (
    <FenStage
      ariaLabel="Kırmızı kalemin beyaz ve yeşil ışık altındaki görünümü"
      title="Aynı Cisim, Farklı Işık"
      rightTag="FB.6.4.6"
      caption="Aynı kalem – Farklı ışık"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-2 gap-6">
        <div className="rounded-2xl bg-slate-900 border-2 border-red-400 p-5 flex flex-col justify-between shadow-md">
          <div className="text-[21px] font-black text-white text-center">1. Beyaz Işık Altında</div>
          <svg viewBox="0 0 480 270" className="w-full h-[260px]">
            <AnimatedRay x1={85} y1={35} x2={220} y2={155} t={Math.max(0.5, whiteStep)} color="#FFFFFF" strokeWidth={7} />
            <AnimatedRay x1={260} y1={155} x2={395} y2={35} t={Math.max(0.4, whiteStep)} color="#EF4444" strokeWidth={6} />
            {/* Kalem */}
            <g transform="translate(240, 185) rotate(-12)">
              <rect x="-85" y="-16" width="145" height="32" rx="6" fill="#DC2626" stroke="#FCA5A5" strokeWidth="2.5" />
              <polygon points="60,-16 96,0 60,16" fill="#FDE68A" />
              <polygon points="82,-6 96,0 82,6" fill="#0F172A" />
            </g>
          </svg>
          <div className="text-[17px] font-bold text-red-200 text-center">
            Kırmızı ışığı yansıtır → Kırmızı görünür.
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 border-2 border-emerald-500 p-5 flex flex-col justify-between shadow-md">
          <div className="text-[21px] font-black text-white text-center">2. Yeşil Işık Altında</div>
          <svg viewBox="0 0 480 270" className="w-full h-[260px]">
            <AnimatedRay x1={85} y1={35} x2={220} y2={155} t={Math.max(0.5, greenStep)} color="#22C55E" strokeWidth={7} />
            <g transform="translate(240, 185) rotate(-12)">
              <rect x="-85" y="-16" width="145" height="32" rx="6" fill={greenStep > 0.3 ? '#111827' : '#DC2626'} stroke="#64748B" strokeWidth="2.5" />
              <polygon points="60,-16 96,0 60,16" fill={greenStep > 0.3 ? '#334155' : '#FDE68A'} />
            </g>
          </svg>
          <div className="text-[17px] font-bold text-slate-200 text-center">
            Yeşil ışığı soğurur → Siyah görünür.
          </div>
        </div>
      </div>
    </FenStage>
  );
}
