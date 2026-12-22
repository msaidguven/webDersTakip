'use client';

import React from 'react';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ECLIPSE_COLORS,
  EarthSphere,
  EclipseHeader,
  EclipseSlideBg,
  ModelNotePill,
  MoonSphere,
  SpaceViewport,
  SunSphere,
} from './shared';

/** SAHNE 1 — GÜNDÜZ NEDEN KARARIYOR? */
export function GeScene01GunduzKarariyor(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dimT = easeInOutCubic(cueProgress(props, 'kararmaya başlıyor', 0.22, 0.58, 2.8));
  const askReached = hasReachedCue(props, 'engelliyor olabilir', 0.48);
  const spaceReached = hasReachedCue(props, 'Güneş ve Ay tutulmaları', 0.72);
  const spaceT = easeOutCubic(cueProgress(props, 'Güneş ve Ay tutulmaları', 0.72, 0.96, 1.8));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.warnBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="42" fontWeight="900">
          Gündüz Neden Kararıyor?
        </text>
        <text x="640" y="395" textAnchor="middle" fill={ECLIPSE_COLORS.warnText} fontSize="24" fontWeight="700">
          Merak Uyandıran Olay
        </text>
      </svg>
    );
  }

  const skyR = Math.round(lerp(56, 15, dimT));
  const skyG = Math.round(lerp(189, 28, dimT));
  const skyB = Math.round(lerp(248, 56, dimT));
  const skyColor = `rgb(${skyR}, ${skyG}, ${skyB})`;

  const moonCoverX = lerp(960, 840, dimT);
  const moonCoverY = lerp(110, 128, dimT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.warnBorder} />
      <EclipseHeader
        title={spaceReached ? 'GÜNEŞ VE AY TUTULMALARI' : 'Gündüz Neden Kararıyor?'}
        subtitle={spaceReached ? 'Gök cisimlerinin uzaydaki hizalanması' : 'Gökyüzündeki beklenmedik değişimi gözlemle'}
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.warnText}
      />

      {!spaceReached ? (
        <g transform="translate(80, 108)">
          <defs>
            <clipPath id="ge-s1-sky">
              <rect x="0" y="0" width="1120" height="450" rx="26" />
            </clipPath>
          </defs>
          <rect x="0" y="0" width="1120" height="450" rx="26" fill={skyColor} stroke={ECLIPSE_COLORS.border} strokeWidth="3" />
          <g clipPath="url(#ge-s1-sky)">
            {/* Sun and passing Moon silhouette */}
            <SunSphere cx={840} cy={128} r={52} uid="ge-s1-sun" glowScale={lerp(1.1, 0.55, dimT)} />
            <circle cx={moonCoverX} cy={moonCoverY} r={49} fill="#1E293B" />

            {/* Rolling hills & city silhouettes */}
            <path d="M 0 365 Q 240 310 520 355 T 1120 340 L 1120 450 L 0 450 Z" fill={dimT > 0.5 ? '#1E3A2F' : '#22C55E'} opacity="0.85" />
            <g fill={dimT > 0.5 ? '#1E293B' : '#334155'}>
              <rect x="110" y="295" width="48" height="80" rx="4" />
              <rect x="170" y="265" width="56" height="110" rx="4" />
              <rect x="240" y="310" width="42" height="65" rx="4" />
            </g>

            {/* Birds flying toward roost as sky darkens */}
            {[0, 1, 2].map((b) => {
              const bx = lerp(420 + b * 48, 260 + b * 36, dimT);
              const by = lerp(165 + b * 22, 235 + b * 14, dimT);
              return (
                <path
                  key={b}
                  d={`M ${bx - 12} ${by} Q ${bx - 6} ${by - 8} ${bx} ${by} Q ${bx + 6} ${by - 8} ${bx + 12} ${by}`}
                  fill="none"
                  stroke="#F8FAFC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              );
            })}
          </g>
        </g>
      ) : (
        <SpaceViewport x={80} y={108} width={1120} height={450} clipId="ge-s1-space">
          {/* Alignment reveal in space */}
          <line x1={180} y1={225} x2={940} y2={225} stroke="#FACC15" strokeWidth="2" strokeDasharray="8 8" opacity={0.45 * spaceT} />
          <SunSphere cx={200} cy={225} r={88 * (0.7 + 0.3 * spaceT)} uid="ge-s1-sp-sun" />
          <MoonSphere cx={540} cy={225} r={24} uid="ge-s1-sp-moon" litSide="left" />
          <EarthSphere cx={900} cy={225} r={54} uid="ge-s1-sp-earth" nightSide="right" />

          <g transform="translate(200, 355)" textAnchor="middle">
            <text fill="#FEF08A" fontSize="20" fontWeight="800">Güneş</text>
          </g>
          <g transform="translate(540, 290)" textAnchor="middle">
            <text fill="#E2E8F0" fontSize="20" fontWeight="800">Ay</text>
          </g>
          <g transform="translate(900, 320)" textAnchor="middle">
            <text fill="#93C5FD" fontSize="20" fontWeight="800">Dünya</text>
          </g>
        </SpaceViewport>
      )}

      {/* Bottom question / title strip */}
      <g transform="translate(180, 582)">
        <rect
          width="920"
          height="78"
          rx="20"
          fill={spaceReached ? ECLIPSE_COLORS.infoBg : ECLIPSE_COLORS.warnBg}
          stroke={spaceReached ? ECLIPSE_COLORS.skyBlue : ECLIPSE_COLORS.warnBorder}
          strokeWidth="2.5"
        />
        <text
          x="460"
          y="48"
          textAnchor="middle"
          fill={spaceReached ? ECLIPSE_COLORS.infoText : ECLIPSE_COLORS.warnText}
          fontSize="26"
          fontWeight="900"
        >
          {spaceReached
            ? 'GÜNEŞ VE AY TUTULMALARI'
            : askReached
              ? 'Sence Güneş’in ışığını ne engelliyor olabilir?'
              : 'Gündüz neden kararıyor?'}
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 2 — ÜÇ GÖK CİSMİ, İKİ FARKLI OLAY */
export function GeScene02UcGokCismi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Güneş ışık', fallbackProgress: 0.22 },
    { phrase: 'Dünya üzerinde', fallbackProgress: 0.48 },
    { phrase: 'Ay ise', fallbackProgress: 0.72 },
  ]);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Üç Gök Cismi: Güneş – Dünya – Ay
        </text>
      </svg>
    );
  }

  const cards = [
    {
      title: 'Güneş',
      role: 'Işık kaynağımız',
      x: 90,
      border: ECLIPSE_COLORS.warnBorder,
      bg: ECLIPSE_COLORS.warnBg,
      text: ECLIPSE_COLORS.warnText,
      active: stage >= 1,
    },
    {
      title: 'Dünya',
      role: 'Üzerinde yaşadığımız gezegen',
      x: 470,
      border: ECLIPSE_COLORS.skyBlue,
      bg: ECLIPSE_COLORS.infoBg,
      text: ECLIPSE_COLORS.infoText,
      active: stage >= 2,
    },
    {
      title: 'Ay',
      role: 'Dünya’nın doğal uydusu',
      x: 850,
      border: ECLIPSE_COLORS.purpleBorder,
      bg: ECLIPSE_COLORS.purpleBg,
      text: ECLIPSE_COLORS.purpleText,
      active: stage >= 3,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
      <EclipseHeader
        title="Üç Gök Cismi, İki Farklı Olay"
        subtitle="Güneş – Dünya – Ay"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.skyBlue}
      />

      <SpaceViewport x={80} y={106} width={1120} height={360} clipId="ge-s2-space">
        <SunSphere cx={230} cy={180} r={96} uid="ge-s2-sun" glowScale={stage >= 1 ? 1.1 : 0.95} />
        <EarthSphere cx={620} cy={180} r={54} uid="ge-s2-earth" nightSide="right" />
        <MoonSphere cx={920} cy={180} r={24} uid="ge-s2-moon" litSide="left" />

        <text x="230" y="320" textAnchor="middle" fill="#FEF08A" fontSize="22" fontWeight="800">
          Güneş
        </text>
        <text x="620" y="275" textAnchor="middle" fill="#93C5FD" fontSize="22" fontWeight="800">
          Dünya
        </text>
        <text x="920" y="245" textAnchor="middle" fill="#E2E8F0" fontSize="22" fontWeight="800">
          Ay
        </text>
      </SpaceViewport>

      <ModelNotePill x={944} y={120} />

      {/* Three role cards — always opacity 1 per VIDEO_SYSTEM_RULES */}
      <g transform="translate(0, 492)">
        {cards.map((c) => (
          <g key={c.title} transform={`translate(${c.x}, 0)`}>
            <rect width="340" height="156" rx="20" fill={c.bg} stroke={c.border} strokeWidth="2.5" />
            <text x="170" y="56" textAnchor="middle" fill={c.text} fontSize="28" fontWeight="900">
              {c.title}
            </text>
            <text x="170" y="102" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="19" fontWeight="700">
              {c.role}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** SAHNE 3 — GÜNEŞ TUTULMASI NASIL OLUŞUR? */
export function GeScene03GunesTutulmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = easeInOutCubic(cueProgress(props, 'arasına Ay girdiğinde', 0.08, 0.42, 2.2));
  const rayT = easeOutCubic(cueProgress(props, 'engeller', 0.40, 0.72, 2.0));
  const limitedReached = hasReachedCue(props, 'sınırlı bölgelerden', 0.72);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.warnBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Güneş Tutulması: Güneş – Ay – Dünya
        </text>
      </svg>
    );
  }

  const sunX = 185;
  const sunY = 205;
  const earthX = 940;
  const earthY = 205;
  const moonX = lerp(495, 560, moveT);
  const moonY = lerp(85, 205, moveT);
  const moonR = 24;

  // Rays from Sun toward Earth, blocked by Moon once aligned
  const aligned = moveT > 0.75;
  const shadowEndX = earthX - 54;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.warnBorder} />
      <EclipseHeader
        title="Güneş Tutulması Nasıl Oluşur?"
        subtitle="GÜNEŞ – AY – DÜNYA"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.warnText}
      />

      <SpaceViewport x={80} y={106} width={1120} height={410} clipId="ge-s3-space">
        {/* Moon orbit arc */}
        <ellipse cx={earthX} cy={earthY} rx={380} ry={165} fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.5" />

        {/* Sunlight rays */}
        {[-64, -36, 0, 36, 64].map((dy, idx) => {
          const hitsMoon = aligned && Math.abs(dy) <= 36;
          const targetX = hitsMoon ? moonX - moonR : lerp(sunX + 95, earthX - 58, rayT);
          return (
            <line
              key={idx}
              x1={sunX + 88}
              y1={sunY + dy}
              x2={targetX}
              y2={sunY + dy * (hitsMoon ? 0.65 : 1)}
              stroke="#FACC15"
              strokeWidth="2.5"
              opacity={0.75}
            />
          );
        })}

        {/* Shadow cone behind Moon */}
        {aligned && (
          <g opacity={easeOutCubic(clamp01((moveT - 0.75) / 0.25))}>
            {/* Penumbra */}
            <polygon
              points={`${moonX},${moonY - moonR} ${shadowEndX},${earthY - 42} ${shadowEndX},${earthY + 42} ${moonX},${moonY + moonR}`}
              fill="#020617"
              opacity="0.32"
            />
            {/* Umbra */}
            <polygon
              points={`${moonX},${moonY - moonR} ${shadowEndX},${earthY - 12} ${shadowEndX},${earthY + 12} ${moonX},${moonY + moonR}`}
              fill="#020617"
              opacity="0.72"
            />
          </g>
        )}

        <SunSphere cx={sunX} cy={sunY} r={88} uid="ge-s3-sun" />
        <EarthSphere cx={earthX} cy={earthY} r={58} uid="ge-s3-earth" nightSide="right" />
        <MoonSphere cx={moonX} cy={moonY} r={moonR} uid="ge-s3-moon" litSide="left" />

        {/* Small dark umbra spot on Earth */}
        {aligned && (
          <ellipse cx={earthX - 55} cy={earthY} rx="6" ry="13" fill="#020617" stroke="#FACC15" strokeWidth="1.5" />
        )}

        <text x={sunX} y={345} textAnchor="middle" fill="#FEF08A" fontSize="20" fontWeight="800">Güneş</text>
        <text x={moonX} y={moonY + 48} textAnchor="middle" fill="#E2E8F0" fontSize="19" fontWeight="800">Ay</text>
        <text x={earthX} y={300} textAnchor="middle" fill="#93C5FD" fontSize="20" fontWeight="800">Dünya</text>
      </SpaceViewport>

      <ModelNotePill x={944} y={120} />

      <g transform="translate(80, 538)">
        <rect width="540" height="106" rx="20" fill={ECLIPSE_COLORS.warnBg} stroke={ECLIPSE_COLORS.warnBorder} strokeWidth="2.5" />
        <text x="270" y="45" textAnchor="middle" fill={ECLIPSE_COLORS.warnText} fontSize="23" fontWeight="900">
          GÜNEŞ – AY – DÜNYA
        </text>
        <text x="270" y="80" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="18" fontWeight="700">
          Ay, Dünya’ya Güneş’ten daha yakındır.
        </text>
      </g>

      <g transform="translate(660, 538)">
        <rect width="540" height="106" rx="20" fill={ECLIPSE_COLORS.infoBg} stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="2.5" />
        <text x="270" y="45" textAnchor="middle" fill={ECLIPSE_COLORS.infoText} fontSize="22" fontWeight="900">
          Ay’ın gölgesi Dünya’ya düşer
        </text>
        <text x="270" y="80" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="18" fontWeight="700">
          {limitedReached ? 'Yalnızca sınırlı bölgelerden izlenir.' : 'Gölge Dünya’nın tamamını kaplamaz.'}
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 4 — GÖLGENİN İÇİNDE VE DIŞINDA */
export function GeScene04GolgeAlani(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'sınırlı bir alana', fallbackProgress: 0.35 },
    { phrase: 'Gölgenin dışında', fallbackProgress: 0.68 },
  ]);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.infoBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Dar Gözlem Alanı
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.infoBorder} />
      <EclipseHeader
        title="Gölgenin İçinde ve Dışında"
        subtitle="Dar gözlem alanı"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.infoText}
      />

      <SpaceViewport x={80} y={106} width={680} height={510} clipId="ge-s4-space">
        {/* Shadow cone coming from left */}
        <polygon points="0,210 410,248 410,274 0,312" fill="#020617" opacity="0.58" />
        <EarthSphere cx={510} cy={260} r={145} uid="ge-s4-earth" nightSide="right" />

        {/* Narrow eclipse zone */}
        <ellipse cx={372} cy={261} rx="11" ry="20" fill="#020617" stroke="#FACC15" strokeWidth="2.5" />

        {/* Observer A (Inside shadow) */}
        <g transform="translate(366, 261)">
          <circle r="10" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="-10" y1="0" x2="-125" y2="-45" stroke="#FCA5A5" strokeWidth="2" />
          <rect x="-285" y="-76" width="168" height="44" rx="12" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2" />
          <text x="-201" y="-48" textAnchor="middle" fill="#B91C1C" fontSize="16" fontWeight="800">
            Gölge İçi (A)
          </text>
        </g>

        {/* Observer B (Outside shadow) */}
        <g transform="translate(432, 148)">
          <circle r="10" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="-8" y1="-6" x2="-110" y2="-52" stroke="#6EE7B7" strokeWidth="2" />
          <rect x="-280" y="-82" width="175" height="44" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
          <text x="-192" y="-54" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800">
            Gölge Dışı (B)
          </text>
        </g>
      </SpaceViewport>

      {/* Two observer view cards */}
      <g transform="translate(790, 106)">
        <rect width="410" height="240" rx="22" fill={ECLIPSE_COLORS.dangerBg} stroke={ECLIPSE_COLORS.dangerBorder} strokeWidth="2.5" />
        <text x="205" y="42" textAnchor="middle" fill={ECLIPSE_COLORS.dangerText} fontSize="22" fontWeight="900">
          Gölge Alanındaki Gözlemci (A)
        </text>
        <circle cx="205" cy="126" r="46" fill="#0F172A" />
        <circle cx="205" cy="126" r="49" fill="none" stroke="#FACC15" strokeWidth="5" opacity={stage >= 1 ? 0.9 : 0.4} />
        <text x="205" y="210" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="18" fontWeight="700">
          Güneş kapanır — tutulma görülür!
        </text>
      </g>

      <g transform="translate(790, 376)">
        <rect width="410" height="240" rx="22" fill={ECLIPSE_COLORS.successBg} stroke={ECLIPSE_COLORS.successBorder} strokeWidth="2.5" />
        <text x="205" y="42" textAnchor="middle" fill={ECLIPSE_COLORS.successText} fontSize="22" fontWeight="900">
          Gölge Dışındaki Gözlemci (B)
        </text>
        <circle cx="205" cy="126" r="44" fill="#FACC15" stroke="#EA580C" strokeWidth="4" />
        <text x="205" y="210" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="18" fontWeight="700">
          Güneş normal görünmeye devam eder.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 5 — YENİ AY VE GÜNEŞ TUTULMASI */
export function GeScene05YeniAy(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const newMoonReached = hasReachedCue(props, 'yeni ay evresinde', 0.25);
  const detailReached = hasReachedCue(props, 'önemli bir ayrıntı', 0.65);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Yeni Ay Evresi
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
      <EclipseHeader
        title="Yeni Ay ve Güneş Tutulması"
        subtitle="Hangi Ay evresinde gerçekleşir?"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.skyBlue}
      />

      <SpaceViewport x={80} y={108} width={710} height={420} clipId="ge-s5-space">
        {/* Sun rays from left */}
        {[-70, -25, 25, 70].map((dy, i) => (
          <line key={i} x1="65" y1={210 + dy} x2="290" y2={210 + dy} stroke="#FACC15" strokeWidth="2.5" opacity="0.6" />
        ))}
        <SunSphere cx={70} cy={210} r={72} uid="ge-s5-sun" />
        <MoonSphere cx={340} cy={210} r={42} uid="ge-s5-moon" litSide="left" />
        <EarthSphere cx={595} cy={210} r={62} uid="ge-s5-earth" nightSide="right" />

        {/* View arrow from Earth to Moon */}
        <line x1="525" y1="210" x2="395" y2="210" stroke="#93C5FD" strokeWidth="2.5" strokeDasharray="6 5" />
        <text x="340" y="286" textAnchor="middle" fill="#E2E8F0" fontSize="18" fontWeight="800">
          Dünya’ya bakan yüz karanlık
        </text>
      </SpaceViewport>

      {/* Earth view of New Moon */}
      <g transform="translate(820, 108)">
        <rect width="380" height="420" rx="24" fill={ECLIPSE_COLORS.panel} stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="2.5" />
        <text x="190" y="48" textAnchor="middle" fill={ECLIPSE_COLORS.infoText} fontSize="22" fontWeight="900">
          Dünya’dan Görünüm
        </text>
        <circle cx="190" cy="200" r="88" fill="#1E293B" stroke="#64748B" strokeWidth="4" />
        <circle cx="190" cy="200" r="92" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 6" />
        <rect x="95" y="324" width="190" height="50" rx="14" fill={ECLIPSE_COLORS.skyBlue} />
        <text x="190" y="357" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900">
          {newMoonReached ? 'Yeni Ay' : 'Ay Evresi'}
        </text>
      </g>

      <g transform="translate(80, 554)">
        <rect
          width="1120"
          height="84"
          rx="20"
          fill={detailReached ? ECLIPSE_COLORS.warnBg : ECLIPSE_COLORS.infoBg}
          stroke={detailReached ? ECLIPSE_COLORS.warnBorder : ECLIPSE_COLORS.skyBlue}
          strokeWidth="2.5"
        />
        <text
          x="560"
          y="50"
          textAnchor="middle"
          fill={detailReached ? ECLIPSE_COLORS.warnText : ECLIPSE_COLORS.infoText}
          fontSize="22"
          fontWeight="800"
        >
          {detailReached
            ? 'Önemli ayrıntı: Her yeni ayda Güneş tutulması yaşanmaz!'
            : 'Güneş tutulması, Ay’ın yeni ay evresinde gerçekleşir.'}
        </text>
      </g>
    </svg>
  );
}
