'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnalogClock,
  DKAB_COLORS,
  DkabBackground,
  DkabHeader,
  MosqueSilhouette,
  PersonFigure,
} from './shared';

/** SAHNE 1 — Günlük hayattan bir sorunla başlangıç */
export function Scene01DailyLifeProblem(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const tidyT = easeInOutCubic(cueProgress(props, 'temizlik alışkanlıklarımızı', 0.44, 0.72, 1.1));
  const askReached = hasReachedCue(props, 'Namazın insan hayatına', 0.72);
  const floatY = Number((Math.sin(sceneTime * 2.2) * 3).toFixed(2));
  const clockAngle = sceneTime * 90;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Namaz hayatımıza neler kazandırır?">
      <DkabBackground accent={DKAB_COLORS.emerald} />
      <DkabHeader
        title="Namaz hayatımıza neler kazandırır?"
        subtitle="Günlük hayattan bir başlangıç"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.emerald}
      />

      {/* Left card: Dağınık sabah / zaman karmaşası */}
      <g transform="translate(80, 145)">
        <rect
          width="520"
          height="420"
          rx="26"
          fill={DKAB_COLORS.cream}
          stroke={tidyT < 0.5 ? DKAB_COLORS.gold : DKAB_COLORS.border}
          strokeWidth="3"
        />
        <text x="260" y="46" textAnchor="middle" fill={DKAB_COLORS.gold} fontSize="22" fontWeight="800">
          Plansız Bir Sabah
        </text>
        {/* Wall clock spinning fast */}
        <AnalogClock x={430} y={118} radius={40} hourAngle={clockAngle * 0.15 + 45} minuteAngle={clockAngle} accent={DKAB_COLORS.gold} />

        {/* Desk */}
        <rect x="48" y="292" width="424" height="18" rx="6" fill="#CBD5E1" />
        <rect x="74" y="310" width="16" height="84" rx="4" fill="#94A3B8" />
        <rect x="430" y="310" width="16" height="84" rx="4" fill="#94A3B8" />

        {/* Messy books tilting */}
        <g transform={`translate(115, ${258 + floatY * 0.4}) rotate(-11)`}>
          <rect width="74" height="18" rx="3" fill="#EF4444" />
          <rect x="6" y="18" width="68" height="16" rx="3" fill="#F59E0B" />
        </g>
        <g transform="translate(320, 260) rotate(13)">
          <rect width="78" height="17" rx="3" fill="#3B82F6" />
          <rect x="4" y="16" width="64" height="15" rx="3" fill="#8B5CF6" />
        </g>

        {/* Student worried */}
        <PersonFigure
          x={250}
          y={224}
          scale={1.08}
          shirtColor="#1E3A5F"
          expression={tidyT < 0.45 ? 'worried' : 'thinking'}
          headTilt={Number((Math.sin(sceneTime * 1.8) * 3).toFixed(2))}
        />

        {/* Floating question tag */}
        <g transform={`translate(135, ${102 + floatY})`}>
          <rect width="128" height="44" rx="16" fill={DKAB_COLORS.goldSoft} stroke={DKAB_COLORS.gold} strokeWidth="2" />
          <text x="64" y="29" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="17" fontWeight="800">
            Geç mi kaldım?
          </text>
        </g>
      </g>

      {/* Center transition arrow */}
      <g transform="translate(640, 355)">
        <circle r="30" fill={DKAB_COLORS.emerald} />
        <path
          d="M-10 0 L10 0 M3 -8 L11 0 L3 8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={`translate(${(tidyT - 0.5) * 6}, 0)`}
        />
      </g>

      {/* Right card: Düzenli ve temiz gün */}
      <g transform="translate(680, 145)">
        <rect
          width="520"
          height="420"
          rx="26"
          fill={DKAB_COLORS.emeraldSoft}
          stroke={DKAB_COLORS.emerald}
          strokeWidth="3"
        />
        <text x="260" y="46" textAnchor="middle" fill={DKAB_COLORS.emerald} fontSize="22" fontWeight="800">
          Düzenli ve Planlı Gün
        </text>
        <AnalogClock x={430} y={118} radius={40} hourAngle={210} minuteAngle={sceneTime * 22} accent={DKAB_COLORS.emerald} />

        {/* Desk */}
        <rect x="48" y="292" width="424" height="18" rx="6" fill="#99D5CD" />
        <rect x="74" y="310" width="16" height="84" rx="4" fill="#64B5AA" />
        <rect x="430" y="310" width="16" height="84" rx="4" fill="#64B5AA" />

        {/* Neat stacked books */}
        <rect x="92" y="256" width="76" height="18" rx="3" fill={DKAB_COLORS.emerald} />
        <rect x="96" y="274" width="68" height="18" rx="3" fill={DKAB_COLORS.navy} />

        {/* Daily checklist */}
        <g transform="translate(318, 198)">
          <rect width="128" height="86" rx="12" fill="#FFFFFF" stroke={DKAB_COLORS.emerald} strokeWidth="2" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(14, ${18 + i * 24})`}>
              <circle r="7" cy="2" fill={tidyT > i * 0.25 ? DKAB_COLORS.emeraldBright : '#CBD5E1'} />
              <rect x="16" y="-4" width={lerp(36, 78, tidyT)} height="10" rx="5" fill="#CBD5E1" />
            </g>
          ))}
        </g>

        <PersonFigure
          x={238}
          y={224}
          scale={1.08}
          shirtColor={DKAB_COLORS.emerald}
          expression="happy"
          headTilt={Number((Math.sin(sceneTime * 1.4) * 1.5).toFixed(2))}
        />
      </g>

      {/* Bottom reflection banner */}
      <g transform={`translate(240, ${602 + (askReached ? 0 : 12)})`}>
        <rect width="800" height="58" rx="22" fill={DKAB_COLORS.navy} />
        <text x="400" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="800">
          {askReached
            ? 'Namaz, temizlik ve zaman düzenimizi nasıl destekler?'
            : 'Günlük yaşamımızı daha düzenli hâle getirebilir miyiz?'}
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 2 — Konunun tanıtılması: Bireysel & Toplumsal */
export function Scene02TopicIntro(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const indT = easeOutCubic(cueProgress(props, 'kendi hayatına', 0.18, 0.52, 0.9));
  const socT = easeOutCubic(cueProgress(props, 'toplumla ilişkilerine', 0.44, 0.78, 0.9));
  const linkProgress = easeInOutCubic(cueProgress(props, 'katkılar sağlar', 0.55, 0.85, 0.8));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Namazın İnsana Kazandırdıkları">
      <DkabBackground accent={DKAB_COLORS.emerald} />
      <DkabHeader
        title="Namazın İnsana Kazandırdıkları"
        subtitle="İki temel katkı alanı"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.emerald}
      />

      {/* Calm Mosque Silhouette behind */}
      <MosqueSilhouette x={640} y={Number((420 + Math.sin(sceneTime * 0.9) * 2).toFixed(2))} scale={1.18} fill="#C6D9EC" stroke="#6E94BD" />

      {/* Connecting curved bridge */}
      <path
        d="M420 492 Q640 420 860 492"
        fill="none"
        stroke={DKAB_COLORS.gold}
        strokeWidth="6"
        strokeDasharray="480"
        strokeDashoffset={480 * (1 - linkProgress)}
        strokeLinecap="round"
      />

      {/* Left pillar: Bireysel hayat */}
      <g transform={`translate(120, ${448 - indT * 10})`}>
        <rect width="420" height="164" rx="28" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.emerald} strokeWidth="3.5" />
        <circle cx="64" cy="82" r="34" fill={DKAB_COLORS.emeraldSoft} stroke={DKAB_COLORS.emerald} strokeWidth="2.5" />
        <circle cx="64" cy="70" r="11" fill={DKAB_COLORS.emerald} />
        <path d="M46 102 Q64 84 82 102" fill="none" stroke={DKAB_COLORS.emerald} strokeWidth="6" strokeLinecap="round" />
        <text x="120" y="76" fill={DKAB_COLORS.ink} fontSize="28" fontWeight="900">
          Bireysel hayat
        </text>
        <text x="120" y="108" fill={DKAB_COLORS.subdued} fontSize="18" fontWeight="600">
          Kulluk bilinci, ahlak, temizlik, zaman
        </text>
      </g>

      {/* Right pillar: Toplumsal hayat */}
      <g transform={`translate(740, ${448 - socT * 10})`}>
        <rect width="420" height="164" rx="28" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.navy} strokeWidth="3.5" />
        <circle cx="64" cy="82" r="34" fill={DKAB_COLORS.skySoft} stroke={DKAB_COLORS.navy} strokeWidth="2.5" />
        <circle cx="52" cy="71" r="8" fill={DKAB_COLORS.navy} />
        <circle cx="76" cy="71" r="8" fill={DKAB_COLORS.navy} />
        <path d="M38 100 Q52 86 64 98 Q76 86 90 100" fill="none" stroke={DKAB_COLORS.navy} strokeWidth="5" strokeLinecap="round" />
        <text x="120" y="76" fill={DKAB_COLORS.ink} fontSize="28" fontWeight="900">
          Toplumsal hayat
        </text>
        <text x="120" y="108" fill={DKAB_COLORS.subdued} fontSize="18" fontWeight="600">
          Birlik, eşitlik, yardımlaşma, eğitim
        </text>
      </g>

      {/* Center badge */}
      <g transform="translate(540, 444)">
        <rect width="200" height="44" rx="22" fill={DKAB_COLORS.gold} />
        <text x="100" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">
          Birlikte Keşfedelim
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 3 — Kulluk Bilinci (Saygılı temsili secde illüstrasyonu, Allah görselleştirilmez) */
export function Scene03ServitudeAwareness(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const sujudT = easeInOutCubic(cueProgress(props, 'secde', 0.42, 0.72, 1.4));
  const c1 = hasReachedCue(props, 'yaratıldığını', 0.08);
  const c2 = hasReachedCue(props, 'kulluk bilincini', 0.28);
  const c3 = hasReachedCue(props, 'dua eder', 0.72);
  const zoom = lerp(1, 1.07, sujudT);

  // Subtle dignified bowing angle from kneeling to prostration
  const torsoAngle = lerp(0, 74, sujudT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kulluk Bilinci">
      <DkabBackground accent={DKAB_COLORS.emerald} />
      <DkabHeader
        title="Kulluk Bilinci"
        subtitle="Yaratılış amacı ve manevi yöneliş"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.emerald}
      />

      {/* Left calm worship interior */}
      <g transform="translate(88, 136)">
        <clipPath id="scene03-clip">
          <rect width="630" height="492" rx="30" />
        </clipPath>
        <rect width="630" height="492" rx="30" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.emerald} strokeWidth="3" />
        <g clipPath="url(#scene03-clip)">
          <g transform={`translate(315, 290) scale(${zoom}) translate(-315, -290)`}>
            {/* Simple arched window wall */}
            <rect x="0" y="0" width="630" height="360" fill="#EDF3F9" />
            <path d="M235 320 L235 120 Q315 55 395 120 L395 320 Z" fill="#DDE9F6" stroke="#94B0D4" strokeWidth="3" />
            {/* Subtle calm geometric carpet floor */}
            <rect x="0" y="340" width="630" height="152" fill="#D5EAE4" />
            {/* Prayer rug (seccade) */}
            <polygon points="105,436 530,436 475,358 160,358" fill={DKAB_COLORS.emerald} />
            <polygon points="128,426 508,426 462,368 174,368" fill="none" stroke={DKAB_COLORS.goldSoft} strokeWidth="3" />
            <path d="M368 380 L432 396 L368 412 Z" fill="none" stroke={DKAB_COLORS.goldSoft} strokeWidth="2.5" />

            {/* Respectful silhouette kneeling -> sujud (side profile, calm & unadorned) */}
            <g transform="translate(275, 386)">
              {/* Legs tucked calmly */}
              <path d="M-76 6 Q-32 10 10 6 L10 18 Q-35 22 -76 18 Z" fill={DKAB_COLORS.navy} />
              {/* Rotating torso & head into sujud */}
              <g transform={`translate(-8, 6) rotate(${torsoAngle})`}>
                <path d="M-22 0 Q-20 -72 0 -92 Q20 -72 22 0 Z" fill={DKAB_COLORS.navy} />
                <circle cx="0" cy="-114" r="21" fill="#E3B795" />
                <path d="M-19 -118 Q-12 -136 8 -134 Q19 -128 21 -116 Q2 -124 -19 -118 Z" fill="#334155" />
              </g>
            </g>

            {/* Quiet floor line shadow */}
            <ellipse cx="290" cy="404" rx={lerp(60, 108, sujudT)} ry="8" fill={DKAB_COLORS.navy} opacity="0.12" />
          </g>
        </g>
        {/* Subtle caption strip inside frame */}
        <rect x="24" y="428" width="582" height="44" rx="14" fill="#FFFFFF" stroke={DKAB_COLORS.creamBorder} strokeWidth="2" />
        <text x="315" y="457" textAnchor="middle" fill={DKAB_COLORS.navy} fontSize="18" fontWeight="700">
          Secde, kulun Rabbine manevi olarak en yakın olduğu andır.
        </text>
      </g>

      {/* Right concept cards — fixed clarity opacity: 1 */}
      <g transform="translate(766, 152)">
        {[
          { title: 'Kulluk bilinci', desc: 'Rabbimize olan bağlılığımızı canlı tutar.', active: c2, color: DKAB_COLORS.emerald },
          { title: 'Yaratılış amacını hatırlama', desc: 'Neden yaratıldığımızı ve hayatın anlamını düşündürür.', active: c1, color: DKAB_COLORS.navy },
          { title: 'Dua ve yöneliş', desc: 'İsteklerimizi ve dileklerimizi Allah’a iletiriz.', active: c3, color: DKAB_COLORS.gold },
        ].map((item, idx) => (
          <g key={item.title} transform={`translate(0, ${idx * 158})`}>
            <rect
              width="426"
              height="134"
              rx="24"
              fill={DKAB_COLORS.cream}
              stroke={item.color}
              strokeWidth="3"
            />
            <rect x="22" y="26" width="12" height="82" rx="6" fill={item.color} />
            <text x="52" y="54" fill={DKAB_COLORS.ink} fontSize="22" fontWeight="800">
              {item.title}
            </text>
            <foreignObject x="52" y="68" width="346" height="54">
              <div
                style={{
                  color: DKAB_COLORS.subdued,
                  fontSize: '16.5px',
                  lineHeight: '1.32',
                  fontWeight: 600,
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                {item.desc}
              </div>
            </foreignObject>
            {item.active && (
              <circle cx="388" cy="36" r="10" fill={item.color} opacity={Number((0.85 + Math.sin(sceneTime * 3) * 0.15).toFixed(2))} />
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}

/** SAHNE 4 — Namazın kötülüklerden koruması (Ankebût suresi 45. ayet) */
export function Scene04ProtectionFromWrong(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const verseReached = hasReachedCue(props, 'Ankebût', 0.36);
  const reflectT = easeInOutCubic(cueProgress(props, 'davranışlarına', 0.62, 0.9, 1.0));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="İyi davranışlara yönelmek">
      <DkabBackground accent={DKAB_COLORS.emerald} />
      <DkabHeader
        title="İyi davranışlara yönelmek"
        subtitle="Yanlıştan uzaklaşıp doğruya yönelmeye yardımcı olur"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.emerald}
      />

      {/* Left: İzinsiz alma durumu */}
      <g transform="translate(86, 150)">
        <rect width="510" height="352" rx="26" fill={DKAB_COLORS.redSoft} stroke={DKAB_COLORS.red} strokeWidth="3" />
        <rect x="26" y="22" width="168" height="36" rx="14" fill={DKAB_COLORS.red} />
        <text x="110" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
          Yanlış Davranış
        </text>
        {/* Pencil case on table */}
        <rect x="302" y="242" width="110" height="34" rx="12" fill={DKAB_COLORS.gold} stroke={DKAB_COLORS.navy} strokeWidth="2" />
        <rect x="64" y="276" width="382" height="14" rx="5" fill="#CBD5E1" />
        <PersonFigure
          x={198}
          y={202}
          scale={1.0}
          shirtColor="#64748B"
          expression="worried"
          armRaise={lerp(0.2, 0, reflectT)}
        />
        <text x="255" y="326" textAnchor="middle" fill="#7F1D1D" fontSize="19" fontWeight="700">
          Arkadaşının eşyasını izinsiz almak
        </text>
      </g>

      {/* Right: Durup düşünerek izin isteme */}
      <g transform="translate(684, 150)">
        <rect width="510" height="352" rx="26" fill={DKAB_COLORS.greenSoft} stroke={DKAB_COLORS.emeraldBright} strokeWidth="3" />
        <rect x="26" y="22" width="168" height="36" rx="14" fill={DKAB_COLORS.emeraldBright} />
        <text x="110" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
          Doğru Davranış
        </text>
        <rect x="64" y="276" width="382" height="14" rx="5" fill="#A7F3D0" />
        <PersonFigure x={165} y={202} scale={0.98} shirtColor={DKAB_COLORS.emerald} expression="happy" headTilt={Number((Math.sin(sceneTime * 1.5) * 2).toFixed(2))} />
        <PersonFigure x={350} y={202} scale={0.98} shirtColor={DKAB_COLORS.navy} expression="happy" />
        {/* Speech bubble */}
        <g transform="translate(184, 102)">
          <rect width="166" height="48" rx="16" fill="#FFFFFF" stroke={DKAB_COLORS.emeraldBright} strokeWidth="2.5" />
          <text x="83" y="30" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="17" fontWeight="800">
            Ödünç alabilir miyim?
          </text>
        </g>
        <text x="255" y="326" textAnchor="middle" fill="#065F46" fontSize="19" fontWeight="700">
          Durup düşünmek ve izin istemek
        </text>
      </g>

      {/* Center arrow */}
      <g transform="translate(640, 326)">
        <circle r="28" fill={DKAB_COLORS.emerald} />
        <text x="0" y="9" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900">
          →
        </text>
      </g>

      {/* Bottom Quran Verse Reference Banner */}
      <g transform="translate(130, 540)">
        <rect
          width="1020"
          height="112"
          rx="26"
          fill={DKAB_COLORS.cream}
          stroke={verseReached ? DKAB_COLORS.gold : DKAB_COLORS.navy}
          strokeWidth="3"
        />
        <rect x="26" y="24" width="230" height="64" rx="18" fill={DKAB_COLORS.navy} />
        <text x="141" y="52" textAnchor="middle" fill="#FDE68A" fontSize="15" fontWeight="800">
          KUR’AN-I KERİM
        </text>
        <text x="141" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
          Ankebût Suresi, 45
        </text>
        <text x="284" y="52" fill={DKAB_COLORS.ink} fontSize="22" fontWeight="800">
          Namaz, hayâsızlıktan ve kötülükten alıkoymaya yardımcı olur.
        </text>
        <text x="284" y="84" fill={DKAB_COLORS.subdued} fontSize="17" fontWeight="600">
          İnsan, namazda hatırladığı ahlaki değerleri günlük davranışlarına yansıtmaya çalışır.
        </text>
      </g>
    </svg>
  );
}
