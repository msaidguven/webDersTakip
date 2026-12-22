'use client';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ECLIPSE_COLORS,
  EarthSphere,
  EclipseHeader,
  EclipseSlideBg,
  MoonSphere,
  SpaceViewport,
  SunSphere,
} from './shared';

/** SAHNE 16 — HATALI MODELİ DÜZELT */
export function GeScene16HataliModel(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fixReached = hasReachedCue(props, 'Güneş tutulması için', 0.52);
  const fixT = easeInOutCubic(cueProgress(props, 'Ay tutulmasında ise', 0.62, 0.94, 2.0));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.dangerBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Hatalı Modeli Düzelt
        </text>
      </svg>
    );
  }

  // Starts with Moon in middle while labeled "Ay Tutulması Modeli" (WRONG!), then swaps Earth & Moon into correct Ay Tutulması
  const moonX = lerp(560, 880, fixT);
  const earthX = lerp(880, 560, fixT);
  const isFixed = fixT > 0.85;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={isFixed ? ECLIPSE_COLORS.successBorder : ECLIPSE_COLORS.dangerBorder} />
      <EclipseHeader
        title="Hatalı Modeli Düzelt"
        subtitle={isFixed ? 'Düzeltildi: Ay tutulmasında Dünya ortada olur!' : 'Hata nerede? Bu model hangi tutulmayı gösteriyor?'}
        thumbnail={thumbnail}
        accent={isFixed ? ECLIPSE_COLORS.successText : ECLIPSE_COLORS.dangerText}
      />

      <SpaceViewport x={80} y={108} width={1120} height={385} clipId="ge-s16-space">
        {isFixed && (
          <polygon points="560,154 960,182 960,238 560,266" fill="#020617" opacity="0.72" />
        )}

        <SunSphere cx={200} cy={210} r={82} uid="ge-s16-sun" />
        <EarthSphere cx={earthX} cy={210} r={52} uid="ge-s16-earth" nightSide="right" />
        <MoonSphere
          cx={moonX}
          cy={210}
          r={24}
          uid="ge-s16-moon"
          litSide={isFixed ? 'full' : 'left'}
          eclipseDarkness={isFixed ? 0.72 : 0}
        />

        <text x="200" y="334" textAnchor="middle" fill="#FEF08A" fontSize="20" fontWeight="800">Güneş</text>
        <text x={earthX} y="298" textAnchor="middle" fill="#93C5FD" fontSize="20" fontWeight="800">Dünya</text>
        <text x={moonX} y="268" textAnchor="middle" fill="#E2E8F0" fontSize="20" fontWeight="800">Ay</text>

        <rect
          x="355"
          y="24"
          width="410"
          height="46"
          rx="14"
          fill={isFixed ? ECLIPSE_COLORS.successBg : ECLIPSE_COLORS.dangerBg}
          stroke={isFixed ? ECLIPSE_COLORS.successBorder : ECLIPSE_COLORS.dangerBorder}
          strokeWidth="2.5"
        />
        <text
          x="560"
          y="54"
          textAnchor="middle"
          fill={isFixed ? ECLIPSE_COLORS.successText : ECLIPSE_COLORS.dangerText}
          fontSize="19"
          fontWeight="900"
        >
          {isFixed ? '✓ Doğru Ay Tutulması Modeli' : 'Etiket: Ay Tutulması Modeli (?)'}
        </text>
      </SpaceViewport>

      <g transform="translate(80, 520)">
        <rect
          width="1120"
          height="112"
          rx="20"
          fill={isFixed ? ECLIPSE_COLORS.successBg : fixReached ? ECLIPSE_COLORS.warnBg : ECLIPSE_COLORS.dangerBg}
          stroke={isFixed ? ECLIPSE_COLORS.successBorder : fixReached ? ECLIPSE_COLORS.warnBorder : ECLIPSE_COLORS.dangerBorder}
          strokeWidth="2.5"
        />
        <text
          x="560"
          y="46"
          textAnchor="middle"
          fill={isFixed ? ECLIPSE_COLORS.successText : fixReached ? ECLIPSE_COLORS.warnText : ECLIPSE_COLORS.dangerText}
          fontSize="23"
          fontWeight="900"
        >
          {isFixed
            ? 'Ay tutulmasında Dünya ortada olmalıdır (Güneş – Dünya – Ay).'
            : fixReached
              ? 'Ay ortadaysa bu dizilim Güneş tutulmasını gösterir!'
              : 'Hata nerede? Biraz düşün...'}
        </text>
        <text x="560" y="82" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="18" fontWeight="700">
          Bilimsel modeller gözlem ve kanıtlarla kontrol edilip güncellenir.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 17A — HIZLI BİLGİ KONTROLÜ · SORU 1 */
export function GeScene17aSoru1(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const revealed = hasReachedCue(props, 'Doğru cevap', 0.58);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Soru 1: Güneş Tutulması
        </text>
      </svg>
    );
  }

  const options = [
    { label: 'Güneş', isCorrect: false, x: 90 },
    { label: 'Ay', isCorrect: true, x: 470 },
    { label: 'Dünya', isCorrect: false, x: 850 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
      <EclipseHeader title="Hızlı Bilgi Kontrolü · Soru 1" subtitle="Düşün ve doğru cevabı seç" thumbnail={thumbnail} accent={ECLIPSE_COLORS.skyBlue} />

      <g transform="translate(90, 120)">
        <rect width="1100" height="106" rx="22" fill={ECLIPSE_COLORS.panel} stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="2.5" />
        <text x="550" y="62" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="25" fontWeight="900">
          Güneş tutulmasında ortada hangi gök cismi bulunur?
        </text>
      </g>

      <g transform="translate(0, 266)">
        {options.map((opt) => (
          <g key={opt.label} transform={`translate(${opt.x}, 0)`}>
            <rect
              width="340"
              height="210"
              rx="22"
              fill={revealed && opt.isCorrect ? ECLIPSE_COLORS.successBg : ECLIPSE_COLORS.panel}
              stroke={revealed && opt.isCorrect ? ECLIPSE_COLORS.successBorder : ECLIPSE_COLORS.border}
              strokeWidth={revealed && opt.isCorrect ? 4 : 2.5}
            />
            <text
              x="170"
              y="115"
              textAnchor="middle"
              fill={revealed && opt.isCorrect ? ECLIPSE_COLORS.successText : ECLIPSE_COLORS.text}
              fontSize="32"
              fontWeight="900"
            >
              {opt.label}
            </text>
          </g>
        ))}
      </g>

      <g transform="translate(90, 520)">
        <rect
          width="1100"
          height="92"
          rx="20"
          fill={revealed ? ECLIPSE_COLORS.successBg : ECLIPSE_COLORS.warnBg}
          stroke={revealed ? ECLIPSE_COLORS.successBorder : ECLIPSE_COLORS.warnBorder}
          strokeWidth="2.5"
        />
        <text
          x="550"
          y="55"
          textAnchor="middle"
          fill={revealed ? ECLIPSE_COLORS.successText : ECLIPSE_COLORS.warnText}
          fontSize="23"
          fontWeight="900"
        >
          {revealed ? 'Doğru cevap: Ay! (Güneş – Ay – Dünya)' : 'Düşünme zamanı...'}
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 17B — HIZLI BİLGİ KONTROLÜ · SORU 2 */
export function GeScene17bSoru2(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const revealed = hasReachedCue(props, 'Doğru cevap', 0.58);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Soru 2: Ay Evresi
        </text>
      </svg>
    );
  }

  const options = [
    { label: 'Yeni Ay', isCorrect: false, x: 90 },
    { label: 'İlk Dördün', isCorrect: false, x: 470 },
    { label: 'Dolunay', isCorrect: true, x: 850 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
      <EclipseHeader title="Hızlı Bilgi Kontrolü · Soru 2" subtitle="Düşün ve doğru cevabı seç" thumbnail={thumbnail} accent={ECLIPSE_COLORS.skyBlue} />

      <g transform="translate(90, 120)">
        <rect width="1100" height="106" rx="22" fill={ECLIPSE_COLORS.panel} stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="2.5" />
        <text x="550" y="62" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="25" fontWeight="900">
          Ay tutulması hangi Ay evresinde gerçekleşir?
        </text>
      </g>

      <g transform="translate(0, 266)">
        {options.map((opt) => (
          <g key={opt.label} transform={`translate(${opt.x}, 0)`}>
            <rect
              width="340"
              height="210"
              rx="22"
              fill={revealed && opt.isCorrect ? ECLIPSE_COLORS.successBg : ECLIPSE_COLORS.panel}
              stroke={revealed && opt.isCorrect ? ECLIPSE_COLORS.successBorder : ECLIPSE_COLORS.border}
              strokeWidth={revealed && opt.isCorrect ? 4 : 2.5}
            />
            <text
              x="170"
              y="115"
              textAnchor="middle"
              fill={revealed && opt.isCorrect ? ECLIPSE_COLORS.successText : ECLIPSE_COLORS.text}
              fontSize="30"
              fontWeight="900"
            >
              {opt.label}
            </text>
          </g>
        ))}
      </g>

      <g transform="translate(90, 520)">
        <rect
          width="1100"
          height="92"
          rx="20"
          fill={revealed ? ECLIPSE_COLORS.successBg : ECLIPSE_COLORS.warnBg}
          stroke={revealed ? ECLIPSE_COLORS.successBorder : ECLIPSE_COLORS.warnBorder}
          strokeWidth="2.5"
        />
        <text
          x="550"
          y="55"
          textAnchor="middle"
          fill={revealed ? ECLIPSE_COLORS.successText : ECLIPSE_COLORS.warnText}
          fontSize="23"
          fontWeight="900"
        >
          {revealed ? 'Doğru cevap: Dolunay! (Dünya, Güneş ile Ay arasındadır)' : 'Düşünme zamanı...'}
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 17C — HIZLI BİLGİ KONTROLÜ · SORU 3 */
export function GeScene17cSoru3(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const revealed = hasReachedCue(props, 'Doğru cevap', 0.56);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.purpleBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Soru 3: Yörünge Eğikliği
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.purpleBorder} />
      <EclipseHeader title="Hızlı Bilgi Kontrolü · Soru 3" subtitle="Düşün ve cevabı belirle" thumbnail={thumbnail} accent={ECLIPSE_COLORS.purpleText} />

      <g transform="translate(90, 120)">
        <rect width="1100" height="106" rx="22" fill={ECLIPSE_COLORS.panel} stroke={ECLIPSE_COLORS.purpleBorder} strokeWidth="2.5" />
        <text x="550" y="62" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="25" fontWeight="900">
          Her dolunayda Ay tutulması olur mu?
        </text>
      </g>

      <g transform="translate(140, 266)">
        <rect width="460" height="200" rx="22" fill={ECLIPSE_COLORS.panel} stroke={ECLIPSE_COLORS.border} strokeWidth="2.5" />
        <text x="230" y="112" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="34" fontWeight="900">
          Evet
        </text>
      </g>

      <g transform="translate(680, 266)">
        <rect
          width="460"
          height="200"
          rx="22"
          fill={revealed ? ECLIPSE_COLORS.successBg : ECLIPSE_COLORS.panel}
          stroke={revealed ? ECLIPSE_COLORS.successBorder : ECLIPSE_COLORS.border}
          strokeWidth={revealed ? 4 : 2.5}
        />
        <text
          x="230"
          y="112"
          textAnchor="middle"
          fill={revealed ? ECLIPSE_COLORS.successText : ECLIPSE_COLORS.text}
          fontSize="34"
          fontWeight="900"
        >
          Hayır
        </text>
      </g>

      <g transform="translate(90, 514)">
        <rect
          width="1100"
          height="98"
          rx="20"
          fill={revealed ? ECLIPSE_COLORS.successBg : ECLIPSE_COLORS.warnBg}
          stroke={revealed ? ECLIPSE_COLORS.successBorder : ECLIPSE_COLORS.warnBorder}
          strokeWidth="2.5"
        />
        <text
          x="550"
          y="58"
          textAnchor="middle"
          fill={revealed ? ECLIPSE_COLORS.successText : ECLIPSE_COLORS.warnText}
          fontSize="22"
          fontWeight="900"
        >
          {revealed
            ? 'Doğru cevap: Hayır! Ay’ın yörüngesi ~5° eğik olduğu için her dolunayda tutulma olmaz.'
            : 'Düşünme zamanı...'}
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 18 — KONUNUN ÖZETİ */
export function GeScene18KonuOzeti(props: PreviewSceneProps) {
  const { thumbnail } = props;
  cueStage(props, [
    { phrase: 'Ay, Güneş ile Dünya', fallbackProgress: 0.20 },
    { phrase: 'Dünya, Güneş ile Ay', fallbackProgress: 0.42 },
    { phrase: 'yörünge eğikliği', fallbackProgress: 0.68 },
  ]);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.successBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Konunun Özeti
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.successBorder} />
      <EclipseHeader title="Konunun Özeti" subtitle="Üç temel fikir" thumbnail={thumbnail} accent={ECLIPSE_COLORS.successText} />

      {/* 3 Visual Focus Cards — always opacity 1 */}
      <g transform="translate(80, 118)">
        {/* Card 1: Solar Eclipse */}
        <g transform="translate(0, 0)">
          <rect width="348" height="430" rx="24" fill={ECLIPSE_COLORS.warnBg} stroke={ECLIPSE_COLORS.warnBorder} strokeWidth="3" />
          <SpaceViewport x={24} y={24} width={300} height={190} clipId="ge-s18-c1">
            <SunSphere cx={60} cy={95} r={32} uid="ge-s18-1s" />
            <MoonSphere cx={158} cy={95} r={12} uid="ge-s18-1m" litSide="left" />
            <EarthSphere cx={245} cy={95} r={24} uid="ge-s18-1e" nightSide="right" />
          </SpaceViewport>
          <text x="174" y="264" textAnchor="middle" fill={ECLIPSE_COLORS.warnText} fontSize="24" fontWeight="900">
            Güneş Tutulması
          </text>
          <text x="174" y="314" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="19" fontWeight="800">
            Güneş – Ay – Dünya
          </text>
          <text x="174" y="352" textAnchor="middle" fill={ECLIPSE_COLORS.muted} fontSize="18" fontWeight="700">
            Yeni Ay · Dar alan
          </text>
        </g>

        {/* Card 2: Lunar Eclipse */}
        <g transform="translate(386, 0)">
          <rect width="348" height="430" rx="24" fill={ECLIPSE_COLORS.infoBg} stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="3" />
          <SpaceViewport x={24} y={24} width={300} height={190} clipId="ge-s18-c2">
            <SunSphere cx={60} cy={95} r={32} uid="ge-s18-2s" />
            <EarthSphere cx={158} cy={95} r={24} uid="ge-s18-2e" nightSide="right" />
            <MoonSphere cx={245} cy={95} r={12} uid="ge-s18-2m" litSide="full" eclipseDarkness={0.7} />
          </SpaceViewport>
          <text x="174" y="264" textAnchor="middle" fill={ECLIPSE_COLORS.infoText} fontSize="24" fontWeight="900">
            Ay Tutulması
          </text>
          <text x="174" y="314" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="19" fontWeight="800">
            Güneş – Dünya – Ay
          </text>
          <text x="174" y="352" textAnchor="middle" fill={ECLIPSE_COLORS.muted} fontSize="18" fontWeight="700">
            Dolunay · Geniş alan
          </text>
        </g>

        {/* Card 3: Orbital Tilt */}
        <g transform="translate(772, 0)">
          <rect width="348" height="430" rx="24" fill={ECLIPSE_COLORS.purpleBg} stroke={ECLIPSE_COLORS.purpleBorder} strokeWidth="3" />
          <SpaceViewport x={24} y={24} width={300} height={190} clipId="ge-s18-c3">
            <line x1="28" y1="100" x2="272" y2="100" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1="56" y1="54" x2="250" y2="146" stroke="#C084FC" strokeWidth="2.5" />
            <text x="150" y="168" textAnchor="middle" fill="#FDE047" fontSize="20" fontWeight="900">~5° Eğim</text>
          </SpaceViewport>
          <text x="174" y="264" textAnchor="middle" fill={ECLIPSE_COLORS.purpleText} fontSize="24" fontWeight="900">
            Yörünge Eğikliği
          </text>
          <text x="174" y="314" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="19" fontWeight="800">
            Yaklaşık 5° eğik yörünge
          </text>
          <text x="174" y="352" textAnchor="middle" fill={ECLIPSE_COLORS.muted} fontSize="18" fontWeight="700">
            Her yeni ay / dolunayda olmaz
          </text>
        </g>
      </g>

      <g transform="translate(80, 574)">
        <rect width="1120" height="72" rx="18" fill={ECLIPSE_COLORS.successBg} stroke={ECLIPSE_COLORS.successBorder} strokeWidth="2.5" />
        <text x="560" y="44" textAnchor="middle" fill={ECLIPSE_COLORS.successText} fontSize="21" fontWeight="900">
          Doğru bilimsel modeller gözlem ve kanıtlarla geliştirilir.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 19 — DÜŞÜN VE YORUMLA */
export function GeScene19DusunVeYorumla(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dimT = easeInOutCubic(cueProgress(props, 'kararmaya başlasaydı', 0.12, 0.55, 2.5));
  const calmSpace = hasReachedCue(props, 'kendi yorumunu oluştur', 0.72);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.infoBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Düşün ve Yorumla
        </text>
      </svg>
    );
  }

  const skyR = Math.round(lerp(125, 22, dimT));
  const skyG = Math.round(lerp(211, 38, dimT));
  const skyB = Math.round(lerp(252, 72, dimT));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.infoBorder} />
      <EclipseHeader
        title="Düşün ve Yorumla"
        subtitle="Gündüz aniden kararsaydı ne olurdu?"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.infoText}
      />

      {!calmSpace ? (
        <g transform="translate(80, 108)">
          <rect
            width="1120"
            height="415"
            rx="26"
            fill={`rgb(${skyR}, ${skyG}, ${skyB})`}
            stroke={ECLIPSE_COLORS.border}
            strokeWidth="3"
          />
          <SunSphere cx={860} cy={110} r={46} uid="ge-s19-sun" glowScale={lerp(1.1, 0.6, dimT)} />
          <circle cx={lerp(950, 860, dimT)} cy={110} r={44} fill="#0F172A" />

          {/* Natural hills & tree */}
          <path d="M 0 335 Q 320 285 650 330 T 1120 315 L 1120 415 L 0 415 Z" fill="#15803D" opacity="0.85" />
          <rect x="200" y="240" width="22" height="90" rx="6" fill="#78350F" />
          <circle cx="211" cy="220" r="46" fill="#166534" />

          {/* Birds settling on tree */}
          {[0, 1, 2].map((b) => (
            <path
              key={b}
              d={`M ${lerp(420, 225, dimT) + b * 24 - 10} ${lerp(160, 195, dimT) + b * 12} Q ${lerp(420, 225, dimT) + b * 24} ${lerp(160, 195, dimT) + b * 12 - 7} ${lerp(420, 225, dimT) + b * 24 + 10} ${lerp(160, 195, dimT) + b * 12}`}
              fill="none"
              stroke="#F8FAFC"
              strokeWidth="2.5"
            />
          ))}

          {/* Observer with eclipse glasses */}
          <g transform="translate(560, 285)">
            <circle cx="0" cy="0" r="24" fill="#FDE68A" />
            <rect x="-18" y="-6" width="36" height="12" rx="4" fill="#0F172A" />
            <rect x="-24" y="26" width="48" height="72" rx="14" fill="#2563EB" />
          </g>
        </g>
      ) : (
        <SpaceViewport x={80} y={108} width={1120} height={415} clipId="ge-s19-space">
          <SunSphere cx={260} cy={208} r={74} uid="ge-s19-sp-sun" />
          <MoonSphere cx={560} cy={208} r={24} uid="ge-s19-sp-moon" litSide="left" />
          <EarthSphere cx={860} cy={208} r={52} uid="ge-s19-sp-earth" nightSide="right" />
          <text x="560" y="365" textAnchor="middle" fill="#E2E8F0" fontSize="24" fontWeight="800">
            Gökyüzünü gözlemlemeye devam et!
          </text>
        </SpaceViewport>
      )}

      <g transform="translate(80, 548)">
        <rect width="1120" height="88" rx="20" fill={ECLIPSE_COLORS.infoBg} stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="2.5" />
        <text x="560" y="52" textAnchor="middle" fill={ECLIPSE_COLORS.infoText} fontSize="22" fontWeight="900">
          Gündüz aniden kararsaydı insanlar ve canlılar nasıl tepki verirdi? Kendi yorumunu oluştur!
        </text>
      </g>
    </svg>
  );
}
