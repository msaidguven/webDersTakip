'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { DKAB_COLORS, DkabBackground, DkabHeader, MosqueSilhouette, PersonFigure } from './shared';

/** SAHNE 9 — Toplumsal faydalara geçiş (Zoom-out from 1 person to community) */
export function Scene09TransitionToSocial(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const pullBackT = easeInOutCubic(cueProgress(props, 'cemaatle kılınan', 0.25, 0.8, 1.4));
  const scale = lerp(1.38, 0.92, pullBackT);

  const colors = ['#1E3A5F', '#0F766E', '#D97706', '#0284C7', '#475569'];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Namazın toplumsal faydaları">
      <DkabBackground accent={DKAB_COLORS.navy} />
      <DkabHeader
        title="Namazın toplumsal faydaları"
        subtitle="Bireyden cemaate ve topluma"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.navy}
      />

      <g transform="translate(88, 134)">
        <clipPath id="scene09-clip">
          <rect width="1104" height="444" rx="30" />
        </clipPath>
        <rect width="1104" height="444" rx="30" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.navy} strokeWidth="3" />
        <g clipPath="url(#scene09-clip)">
          <g transform={`translate(552, 265) scale(${scale}) translate(-552, -265)`}>
            <MosqueSilhouette x={552} y={322} scale={1.08} fill="#D7E5F4" stroke="#7E9FC2" />
            {/* Side figures emerging smoothly */}
            {[-260, -130, 0, 130, 260].map((dx, idx) => (
              <g key={dx} opacity={dx === 0 ? 1 : lerp(0.18, 1, pullBackT)}>
                <PersonFigure
                  x={552 + dx}
                  y={Number((316 + Math.sin(sceneTime * 1.2 + idx) * 2).toFixed(2))}
                  scale={idx % 2 === 0 ? 0.96 : 0.9}
                  shirtColor={colors[idx]}
                  expression="calm"
                />
              </g>
            ))}
          </g>
        </g>
      </g>

      <g transform="translate(260, 608)">
        <rect width="760" height="54" rx="20" fill={DKAB_COLORS.navy} />
        <text x="380" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="800">
          Cemaatle namaz, toplumda birlik ve beraberliği güçlendirir.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 10 — Birlik, beraberlik ve eşitlik (Yatay kamera kaydırması) */
export function Scene10UnityAndEquality(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const panT = easeInOutCubic(cueProgress(props, 'aynı safta', 0.12, 0.78, 1.8));
  const panX = lerp(24, -24, panT);
  const values = [
    { label: 'Birlik', color: DKAB_COLORS.emerald },
    { label: 'Beraberlik', color: DKAB_COLORS.navy },
    { label: 'Eşitlik', color: DKAB_COLORS.gold },
    { label: 'Kardeşlik', color: DKAB_COLORS.sky },
  ];

  const people = [
    { dx: 160, shirt: '#1E3A5F', hair: '#1E293B', scale: 1.0 },
    { dx: 272, shirt: '#0F766E', hair: '#64748B', scale: 1.0 },
    { dx: 384, shirt: '#D97706', hair: '#334155', scale: 0.9 },
    { dx: 496, shirt: '#0284C7', hair: '#475569', scale: 1.0 },
    { dx: 608, shirt: '#475569', hair: '#94A3B8', scale: 1.0 },
    { dx: 720, shirt: '#059669', hair: '#1E293B', scale: 0.96 },
    { dx: 832, shirt: '#7C3AED', hair: '#334155', scale: 0.98 },
    { dx: 944, shirt: '#1E3A5F', hair: '#64748B', scale: 1.0 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Birlik, Beraberlik ve Eşitlik">
      <DkabBackground accent={DKAB_COLORS.navy} />
      <DkabHeader
        title="Birlik, Beraberlik ve Eşitlik"
        subtitle="Farklı insanlar, aynı safta omuz omuza"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.navy}
      />

      <g transform="translate(88, 138)">
        <clipPath id="scene10-clip">
          <rect width="1104" height="372" rx="28" />
        </clipPath>
        <rect width="1104" height="372" rx="28" fill="#EEF4FA" stroke={DKAB_COLORS.navy} strokeWidth="3" />
        <g clipPath="url(#scene10-clip)">
          {/* Carpet rows */}
          <rect x="0" y="250" width="1104" height="122" fill="#D4ECE5" />
          <g transform={`translate(${panX}, 0)`}>
            {people.map((p, idx) => (
              <PersonFigure
                key={idx}
                x={p.dx}
                y={Number((220 + Math.sin(sceneTime + idx * 0.4) * 1.5).toFixed(2))}
                scale={p.scale}
                shirtColor={p.shirt}
                hairColor={p.hair}
                expression="calm"
              />
            ))}
            {/* Exact equal alignment line under feet */}
            <line x1="88" y1="306" x2="1016" y2="306" stroke={DKAB_COLORS.emerald} strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Four value badges */}
      <g transform="translate(106, 548)">
        {values.map((v, idx) => (
          <g key={v.label} transform={`translate(${idx * 276}, 0)`}>
            <rect width="242" height="76" rx="22" fill={DKAB_COLORS.cream} stroke={v.color} strokeWidth="3" />
            <circle cx="38" cy="38" r="14" fill={v.color} />
            <text x="70" y="46" fill={DKAB_COLORS.ink} fontSize="24" fontWeight="900">
              {v.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** SAHNE 11 — Yardımlaşma ve dayanışma (Taşınan yardım kolileri) */
export function Scene11CooperationAndAid(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const moveT = (sceneTime * 0.22) % 1;
  const boxX = lerp(320, 820, moveT);
  const solidarityReached = hasReachedCue(props, 'birlikte hareket', 0.48);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yardımlaşma ve dayanışma">
      <DkabBackground accent={DKAB_COLORS.emerald} />
      <DkabHeader
        title="Yardımlaşma ve dayanışma"
        subtitle="Cami çıkışında birlikte hareket etmek"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.emerald}
      />

      <g transform="translate(88, 140)">
        <rect width="1104" height="404" rx="30" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.emerald} strokeWidth="3" />
        {/* Ground courtyard */}
        <rect x="0" y="310" width="1104" height="94" rx="0" fill="#DFECE8" />
        {/* Left mosque entrance */}
        <MosqueSilhouette x={170} y={310} scale={0.62} fill="#CBD9EC" stroke="#6E94BD" />
        {/* Right dignified family home */}
        <g transform="translate(890, 198)">
          <rect width="142" height="112" rx="6" fill="#FFFFFF" stroke={DKAB_COLORS.navy} strokeWidth="2.5" />
          <polygon points="-14,4 71,-52 156,4" fill={DKAB_COLORS.emerald} stroke="#065F46" strokeWidth="2.5" />
          <rect x="52" y="54" width="38" height="58" rx="4" fill={DKAB_COLORS.gold} />
        </g>

        {/* Volunteers standing cooperatively */}
        {[340, 550, 760].map((vx, i) => (
          <PersonFigure
            key={vx}
            x={vx}
            y={236}
            scale={0.96}
            shirtColor={i === 1 ? DKAB_COLORS.emerald : DKAB_COLORS.navy}
            expression="happy"
            armRaise={Number((0.28 + Math.sin(sceneTime * 2 + i) * 0.1).toFixed(2))}
          />
        ))}

        {/* Moving aid box carried smoothly along the chain */}
        <g transform={`translate(${boxX - 88}, ${Number((246 - Math.sin(moveT * Math.PI) * 18).toFixed(2))})`}>
          <rect x="-34" y="-22" width="68" height="46" rx="8" fill={DKAB_COLORS.gold} stroke="#92400E" strokeWidth="2.5" />
          <line x1="-34" y1="0" x2="34" y2="0" stroke="#FEF3C7" strokeWidth="5" />
          <line x1="0" y1="-22" x2="0" y2="24" stroke="#FEF3C7" strokeWidth="5" />
        </g>
        {/* Second stacked prepared box near mosque */}
        <g transform="translate(245, 276)">
          <rect x="-26" y="-20" width="52" height="40" rx="6" fill={DKAB_COLORS.goldSoft} stroke={DKAB_COLORS.gold} strokeWidth="2.5" />
          <line x1="0" y1="-20" x2="0" y2="20" stroke={DKAB_COLORS.gold} strokeWidth="3" />
        </g>
      </g>

      <g transform="translate(180, 580)">
        <rect width="920" height="72" rx="22" fill={DKAB_COLORS.navy} />
        <text x="460" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">
          {solidarityReached
            ? 'İhtiyaç sahiplerine birlikte ve onurlu biçimde destek olunur.'
            : 'Camilerde insanlar tanışır, sevinç ve üzüntülerini paylaşır.'}
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 12 — Camilerde eğitim ve bilgilenme */
export function Scene12MosqueEducation(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const childrenReached = hasReachedCue(props, 'Çocuklar', 0.45);
  const pulse = Number((Math.sin(sceneTime * 2) * 2).toFixed(2));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Camilerde Eğitim ve Bilgilenme">
      <DkabBackground accent={DKAB_COLORS.navy} />
      <DkabHeader
        title="Camilerde Eğitim ve Bilgilenme"
        subtitle="Hutbe, vaaz ve Kur’an-ı Kerim eğitimi"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.navy}
      />

      {/* Left: Hutbe dinleyen cemaat */}
      <g transform="translate(86, 150)">
        <rect
          width="528"
          height="418"
          rx="28"
          fill={DKAB_COLORS.cream}
          stroke={childrenReached ? DKAB_COLORS.creamBorder : DKAB_COLORS.navy}
          strokeWidth="3"
        />
        <text x="264" y="46" textAnchor="middle" fill={DKAB_COLORS.navy} fontSize="24" fontWeight="900">
          Bilgilenme (Hutbe ve Vaaz)
        </text>
        {/* Simple minber stairs */}
        <path d="M84 294 L164 294 L164 186 L124 186 L84 246 Z" fill="#D6C2A3" stroke="#8C6D46" strokeWidth="2.5" />
        {/* Listening congregation */}
        {[240, 336, 432].map((px, idx) => (
          <PersonFigure
            key={px}
            x={px}
            y={254 + (idx === 1 ? pulse * 0.4 : 0)}
            scale={0.88}
            shirtColor={idx % 2 === 0 ? DKAB_COLORS.navy : DKAB_COLORS.emerald}
            expression="calm"
          />
        ))}
        <text x="264" y="378" textAnchor="middle" fill={DKAB_COLORS.subdued} fontSize="18" fontWeight="700">
          Dinî ve ahlaki konularda rehberlik
        </text>
      </g>

      {/* Right: Kur'an öğrenen çocuklar */}
      <g transform="translate(666, 150)">
        <rect
          width="528"
          height="418"
          rx="28"
          fill={DKAB_COLORS.emeraldSoft}
          stroke={DKAB_COLORS.emerald}
          strokeWidth="3"
        />
        <text x="264" y="46" textAnchor="middle" fill={DKAB_COLORS.emerald} fontSize="24" fontWeight="900">
          Dinî ve Ahlaki Eğitim
        </text>
        {/* Teacher & students */}
        <PersonFigure x={126} y={248} scale={0.96} shirtColor={DKAB_COLORS.emerald} expression="happy" />
        <PersonFigure x={290} y={258} scale={0.84} shirtColor={DKAB_COLORS.sky} expression="happy" />
        <PersonFigure x={410} y={258} scale={0.84} shirtColor={DKAB_COLORS.gold} expression="happy" />
        {/* Open book on rahle */}
        <g transform={`translate(215, ${242 + pulse * 0.5})`}>
          <path d="M-24 22 L0 10 L24 22 L24 44 L0 32 L-24 44 Z" fill="#FFFFFF" stroke={DKAB_COLORS.navy} strokeWidth="2.5" />
          <line x1="-18" y1="54" x2="18" y2="38" stroke="#8C6D46" strokeWidth="4" />
          <line x1="18" y1="54" x2="-18" y2="38" stroke="#8C6D46" strokeWidth="4" />
        </g>
        <text x="264" y="378" textAnchor="middle" fill="#065F46" fontSize="18" fontWeight="700">
          Kur’an-ı Kerim ve temel değerler eğitimi
        </text>
      </g>

      <g transform="translate(270, 602)">
        <rect width="740" height="54" rx="20" fill={DKAB_COLORS.navy} />
        <text x="370" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="800">
          Camiler, her yaş için yaşayan bir öğrenme ortamıdır.
        </text>
      </g>
    </svg>
  );
}
