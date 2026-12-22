'use client';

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
  ECLIPSE_COLORS,
  EarthSphere,
  EclipseHeader,
  EclipseSlideBg,
  MoonSphere,
  SpaceViewport,
  SunSphere,
} from './shared';

/** SAHNE 6 — HER YENİ AYDA NEDEN TUTULMA OLMAZ? */
export function GeScene06YorungeEgikligi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'yaklaşık beş derece eğiktir', fallbackProgress: 0.35 },
    { phrase: 'gerekli hizalanma', fallbackProgress: 0.72 },
  ]);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.purpleBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Yörünge Eğikliği (~5°)
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.purpleBorder} />
      <EclipseHeader
        title="Her Yeni Ayda Neden Tutulma Olmaz?"
        subtitle="Yörünge eğikliği: Yaklaşık 5°"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.purpleText}
      />

      {/* Top panel: Tilted New Moon (No Eclipse) */}
      <g transform="translate(80, 108)">
        <SpaceViewport x={0} y={0} width={540} height={415} clipId="ge-s6-left">
          {/* Ecliptic plane */}
          <line x1="40" y1="225" x2="500" y2="225" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.7" />
          {/* Tilted Moon orbit plane (~5° exaggerated visually for clarity) */}
          <line x1="170" y1="115" x2="515" y2="295" stroke="#C084FC" strokeWidth="2.5" />

          {/* Angle arc */}
          <path d="M 305 225 A 85 85 0 0 1 312 192" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          <text x="276" y="205" fill="#FDE047" fontSize="16" fontWeight="800">~5°</text>

          <SunSphere cx={75} cy={225} r={52} uid="ge-s6-l-sun" />
          <EarthSphere cx={435} cy={225} r={38} uid="ge-s6-l-earth" nightSide="right" />
          <MoonSphere cx={280} cy={172} r={16} uid="ge-s6-l-moon" litSide="left" />

          {/* Shadow misses Earth above */}
          <polygon points="280,156 445,120 445,148 280,188" fill="#020617" opacity="0.52" />
          <text x="270" y="54" textAnchor="middle" fill="#FCA5A5" fontSize="19" fontWeight="800">
            Hizalanma Yok → Gölge Dünya’yı Iskalar
          </text>
          <text x="270" y="380" textAnchor="middle" fill="#CBD5E1" fontSize="15" fontWeight="600">
            (Eğik açı öğretim amacıyla belirgin gösterilmiştir)
          </text>
        </SpaceViewport>
      </g>

      {/* Right panel: Aligned New Moon (Eclipse Happens) */}
      <g transform="translate(660, 108)">
        <SpaceViewport x={0} y={0} width={540} height={415} clipId="ge-s6-right">
          <line x1="40" y1="225" x2="500" y2="225" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.7" />
          <line x1="170" y1="150" x2="490" y2="310" stroke="#C084FC" strokeWidth="2.5" />

          <SunSphere cx={75} cy={225} r={52} uid="ge-s6-r-sun" />
          <EarthSphere cx={435} cy={225} r={38} uid="ge-s6-r-earth" nightSide="right" />
          <MoonSphere cx={280} cy={225} r={16} uid="ge-s6-r-moon" litSide="left" />

          {/* Shadow hits Earth */}
          <polygon points="280,209 398,217 398,233 280,241" fill="#020617" opacity="0.75" />
          <text x="270" y="54" textAnchor="middle" fill="#86EFAC" fontSize="19" fontWeight="800">
            Tam Hizalanma → Güneş Tutulması Olur
          </text>
          <text x="270" y="380" textAnchor="middle" fill="#CBD5E1" fontSize="15" fontWeight="600">
            Yalnızca iki düzlemin kesişim hizasında
          </text>
        </SpaceViewport>
      </g>

      <g transform="translate(80, 548)">
        <rect width="1120" height="88" rx="20" fill={ECLIPSE_COLORS.purpleBg} stroke={ECLIPSE_COLORS.purpleBorder} strokeWidth="2.5" />
        <text x="560" y="52" textAnchor="middle" fill={ECLIPSE_COLORS.purpleText} fontSize="22" fontWeight="900">
          {stage >= 1
            ? 'Ay’ın yörünge düzlemi ~5° eğik olduğu için her yeni ayda tutulma olmaz.'
            : 'Dünya ve Ay’ın yörünge düzlemleri aynı hizada değildir.'}
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 7 — GÜNEŞ TUTULMASINI GÜVENLİ İZLEMEK */
export function GeScene07GuvenliGozlem(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'ciddi zarar', fallbackProgress: 0.28 },
    { phrase: 'Normal güneş gözlükleri', fallbackProgress: 0.54 },
    { phrase: 'özel olarak üretilmiş', fallbackProgress: 0.76 },
  ]);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.dangerBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Güvenli Gözlem Koşulları
        </text>
      </svg>
    );
  }

  const cards = [
    {
      title: 'Çıplak Gözle Bakma',
      badge: '✕ TEHLİKELİ',
      desc: 'Gözlere kalıcı ve ciddi zarar verebilir.',
      bg: ECLIPSE_COLORS.dangerBg,
      border: ECLIPSE_COLORS.dangerBorder,
      head: ECLIPSE_COLORS.dangerText,
      x: 80,
      icon: 'naked',
      active: stage >= 0,
    },
    {
      title: 'Normal Güneş Gözlüğü',
      badge: '✕ GÜVENLİ DEĞİL',
      desc: 'Güneş ışınlarına karşı yeterli koruma sağlamaz.',
      bg: ECLIPSE_COLORS.warnBg,
      border: ECLIPSE_COLORS.warnBorder,
      head: ECLIPSE_COLORS.warnText,
      x: 465,
      icon: 'normal',
      active: stage >= 1,
    },
    {
      title: 'Özel Tutulma Gözlüğü',
      badge: '✓ GÜVENLİ',
      desc: 'Uygun standartlı filtreli araç kullanılmalıdır.',
      bg: ECLIPSE_COLORS.successBg,
      border: ECLIPSE_COLORS.successBorder,
      head: ECLIPSE_COLORS.successText,
      x: 850,
      icon: 'eclipse',
      active: stage >= 2,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.dangerBorder} />
      <EclipseHeader
        title="Güneş Tutulmasını Güvenli İzlemek"
        subtitle="Güneş'e doğrudan bakma! Özel filtre kullan."
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.dangerText}
      />

      <g transform="translate(0, 120)">
        {cards.map((c) => (
          <g key={c.title} transform={`translate(${c.x}, 0)`}>
            <rect width="350" height="410" rx="24" fill={c.bg} stroke={c.border} strokeWidth="3" />
            <rect x="65" y="28" width="220" height="40" rx="14" fill={c.border} />
            <text x="175" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">
              {c.badge}
            </text>

            {/* Vector illustration */}
            {c.icon === 'naked' && (
              <g transform="translate(175, 185)">
                <circle r="54" fill="#FFFFFF" stroke={c.border} strokeWidth="3" />
                <ellipse cx="0" cy="0" rx="34" ry="20" fill="#E2E8F0" stroke="#0F172A" strokeWidth="3" />
                <circle cx="0" cy="0" r="10" fill="#0F172A" />
                <line x1="-38" y1="38" x2="38" y2="-38" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
              </g>
            )}
            {c.icon === 'normal' && (
              <g transform="translate(175, 185)">
                <rect x="-76" y="-22" width="64" height="42" rx="10" fill="#475569" stroke="#0F172A" strokeWidth="3" />
                <rect x="12" y="-22" width="64" height="42" rx="10" fill="#475569" stroke="#0F172A" strokeWidth="3" />
                <line x1="-12" y1="-8" x2="12" y2="-8" stroke="#0F172A" strokeWidth="4" />
                <line x1="-58" y1="34" x2="58" y2="-34" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
              </g>
            )}
            {c.icon === 'eclipse' && (
              <g transform="translate(175, 185)">
                <rect x="-92" y="-28" width="184" height="54" rx="10" fill="#0F172A" stroke="#10B981" strokeWidth="3" />
                <rect x="-76" y="-16" width="60" height="30" rx="5" fill="#F59E0B" />
                <rect x="16" y="-16" width="60" height="30" rx="5" fill="#F59E0B" />
                <text x="0" y="54" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800">
                  Sertifikalı Güneş Filtresi
                </text>
              </g>
            )}

            <text x="175" y="295" textAnchor="middle" fill={c.head} fontSize="23" fontWeight="900">
              {c.title}
            </text>
            <foreignObject x="28" y="314" width="294" height="76">
              <div
                style={{
                  color: '#0F172A',
                  fontSize: '18px',
                  fontWeight: 700,
                  textAlign: 'center',
                  lineHeight: '1.35',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                {c.desc}
              </div>
            </foreignObject>
          </g>
        ))}
      </g>

      <g transform="translate(80, 560)">
        <rect width="1120" height="76" rx="18" fill={ECLIPSE_COLORS.panel} stroke={ECLIPSE_COLORS.border} strokeWidth="2.5" />
        <text x="560" y="46" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="21" fontWeight="800">
          Güneş’e çıplak gözle veya normal güneş gözlüğüyle asla bakma; yalnızca özel tutulma gözlüğü kullan!
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 8 — AY TUTULMASI NASIL OLUŞUR? */
export function GeScene08AyTutulmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const coneT = easeOutCubic(cueProgress(props, 'arasına Dünya girdiğinde', 0.08, 0.38, 2.0));
  const moonEnterT = easeInOutCubic(cueProgress(props, 'gölge konisine girer', 0.38, 0.72, 2.4));
  const fullUmbraT = easeInOutCubic(cueProgress(props, 'Tam Ay tutulmasında', 0.70, 0.96, 1.8));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.sunOuter} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Ay Tutulması: Güneş – Dünya – Ay
        </text>
      </svg>
    );
  }

  const sunX = 180;
  const sunY = 205;
  const earthX = 560;
  const earthY = 205;
  const earthR = 56;
  const moonX = lerp(900, 915, moonEnterT);
  const moonY = lerp(110, 205, moonEnterT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.sunOuter} />
      <EclipseHeader
        title="Ay Tutulması Nasıl Oluşur?"
        subtitle="GÜNEŞ – DÜNYA – AY"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.warnText}
      />

      <SpaceViewport x={80} y={106} width={1120} height={410} clipId="ge-s8-space">
        {/* Sun rays */}
        {[-54, -26, 0, 26, 54].map((dy, idx) => (
          <line key={idx} x1={sunX + 86} y1={sunY + dy} x2={earthX - earthR} y2={sunY + dy} stroke="#FACC15" strokeWidth="2.5" opacity="0.65" />
        ))}

        {/* Earth's shadow cone (umbra + penumbra) */}
        <g opacity={coneT}>
          <polygon
            points={`${earthX},${earthY - earthR} ${1050},${earthY - 88} ${1050},${earthY + 88} ${earthX},${earthY + earthR}`}
            fill="#020617"
            opacity="0.34"
          />
          <polygon
            points={`${earthX},${earthY - earthR} ${1035},${earthY - 30} ${1035},${earthY + 30} ${earthX},${earthY + earthR}`}
            fill="#020617"
            opacity="0.78"
          />
        </g>

        <SunSphere cx={sunX} cy={sunY} r={84} uid="ge-s8-sun" />
        <EarthSphere cx={earthX} cy={earthY} r={earthR} uid="ge-s8-earth" nightSide="right" />
        <MoonSphere
          cx={moonX}
          cy={moonY}
          r={24}
          uid="ge-s8-moon"
          litSide="full"
          eclipseDarkness={Math.max(moonEnterT * 0.65, fullUmbraT)}
        />

        <text x={sunX} y={336} textAnchor="middle" fill="#FEF08A" fontSize="20" fontWeight="800">Güneş</text>
        <text x={earthX} y={300} textAnchor="middle" fill="#93C5FD" fontSize="20" fontWeight="800">Dünya</text>
        <text x={moonX} y={moonY + 48} textAnchor="middle" fill="#E2E8F0" fontSize="19" fontWeight="800">Ay</text>
      </SpaceViewport>

      <g transform="translate(80, 538)">
        <rect width="540" height="106" rx="20" fill={ECLIPSE_COLORS.warnBg} stroke={ECLIPSE_COLORS.warnBorder} strokeWidth="2.5" />
        <text x="270" y="45" textAnchor="middle" fill={ECLIPSE_COLORS.warnText} fontSize="23" fontWeight="900">
          GÜNEŞ – DÜNYA – AY
        </text>
        <text x="270" y="80" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="18" fontWeight="700">
          Dünya, Güneş ile Ay’ın arasındadır.
        </text>
      </g>

      <g transform="translate(660, 538)">
        <rect width="540" height="106" rx="20" fill={ECLIPSE_COLORS.infoBg} stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="2.5" />
        <text x="270" y="45" textAnchor="middle" fill={ECLIPSE_COLORS.infoText} fontSize="22" fontWeight="900">
          Dünya’nın gölgesi Ay’a düşer
        </text>
        <text x="270" y="80" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="18" fontWeight="700">
          Tam Ay tutulmasında Ay tamamen tam gölgede kalır.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 9 — DOLUNAY VE AY TUTULMASI */
export function GeScene09Dolunay(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dimT = easeInOutCubic(cueProgress(props, 'gölgesine girdiğinde', 0.25, 0.65, 2.5));
  const tiltReached = easeOutCubic(cueProgress(props, 'her dolunayda', 0.65, 0.92, 1.5));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.infoBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Dolunay ve Ay Tutulması
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.infoBorder} />
      <EclipseHeader
        title="Dolunay ve Ay Tutulması"
        subtitle="Dolunay evresinde gerçekleşir"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.infoText}
      />

      <SpaceViewport x={80} y={108} width={1120} height={415} clipId="ge-s9-space">
        {/* Left: Bright Full Moon */}
        <g transform="translate(310, 200)">
          <MoonSphere cx={0} cy={0} r={86} uid="ge-s9-full" litSide="full" eclipseDarkness={0} />
          <text x="0" y="132" textAnchor="middle" fill="#F8FAFC" fontSize="22" fontWeight="800">
            Parlak Dolunay
          </text>
        </g>

        {/* Arrow */}
        <line x1="465" y1="200" x2="645" y2="200" stroke="#93C5FD" strokeWidth="4" strokeDasharray="8 6" />
        <polygon points="645,190 668,200 645,210" fill="#93C5FD" />

        {/* Right: Moon entering Earth's shadow */}
        <g transform="translate(810, 200)">
          <MoonSphere cx={0} cy={0} r={86} uid="ge-s9-dim" litSide="full" eclipseDarkness={dimT} />
          <text x="0" y="132" textAnchor="middle" fill="#FDE68A" fontSize="22" fontWeight="800">
            Dünya Gölgesinde Ay
          </text>
        </g>
      </SpaceViewport>

      <g transform="translate(80, 548)">
        <rect
          width="1120"
          height="88"
          rx="20"
          fill={tiltReached > 0.3 ? ECLIPSE_COLORS.purpleBg : ECLIPSE_COLORS.infoBg}
          stroke={tiltReached > 0.3 ? ECLIPSE_COLORS.purpleBorder : ECLIPSE_COLORS.skyBlue}
          strokeWidth="2.5"
        />
        <text
          x="560"
          y="52"
          textAnchor="middle"
          fill={tiltReached > 0.3 ? ECLIPSE_COLORS.purpleText : ECLIPSE_COLORS.infoText}
          fontSize="22"
          fontWeight="900"
        >
          {tiltReached > 0.3
            ? 'Ay’ın yörüngesi ~5° eğik olduğu için her dolunayda Ay tutulması gerçekleşmez.'
            : 'Ay tutulması dolunay evresinde gerçekleşir; Dünya Güneş ile Ay arasındadır.'}
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 10 — İKİ TUTULMA, İKİ FARKLI DİZİLİM */
export function GeScene10Karsilastirma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Ay ortadadır', fallbackProgress: 0.28 },
    { phrase: 'Dünya ortada bulunur', fallbackProgress: 0.56 },
    { phrase: 'Güneş tutulması gündüz', fallbackProgress: 0.78 },
  ]);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          İki Tutulma, İki Farklı Dizilim
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
      <EclipseHeader
        title="İki Tutulma, İki Farklı Dizilim"
        subtitle="Gök cisimlerinin sıralanışını karşılaştır"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.skyBlue}
      />

      {/* Left: Solar Eclipse */}
      <g transform="translate(70, 108)">
        <rect width="550" height="530" rx="24" fill={ECLIPSE_COLORS.warnBg} stroke={ECLIPSE_COLORS.warnBorder} strokeWidth="3" />
        <text x="275" y="48" textAnchor="middle" fill={ECLIPSE_COLORS.warnText} fontSize="26" fontWeight="900">
          Güneş Tutulması
        </text>

        <SpaceViewport x={25} y={72} width={500} height={240} clipId="ge-s10-solar">
          <polygon points="265,105 405,112 405,128 265,135" fill="#020617" opacity="0.72" />
          <SunSphere cx={90} cy={120} r={46} uid="ge-s10-s-sun" />
          <MoonSphere cx={265} cy={120} r={14} uid="ge-s10-s-moon" litSide="left" />
          <EarthSphere cx={425} cy={120} r={34} uid="ge-s10-s-earth" nightSide="right" />
          <text x="90" y="196" textAnchor="middle" fill="#FEF08A" fontSize="16" fontWeight="800">Güneş</text>
          <text x="265" y="162" textAnchor="middle" fill="#E2E8F0" fontSize="16" fontWeight="800">Ay</text>
          <text x="425" y="182" textAnchor="middle" fill="#93C5FD" fontSize="16" fontWeight="800">Dünya</text>
        </SpaceViewport>

        <g transform="translate(30, 336)">
          <rect width="490" height="54" rx="14" fill="#FFFFFF" stroke={ECLIPSE_COLORS.warnBorder} strokeWidth="2" />
          <text x="245" y="34" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="20" fontWeight="800">
            Sıralama: Güneş – Ay – Dünya (Ay ortada)
          </text>
        </g>
        <g transform="translate(30, 404)">
          <rect width="490" height="54" rx="14" fill="#FFFFFF" stroke={ECLIPSE_COLORS.warnBorder} strokeWidth="2" />
          <text x="245" y="34" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="20" fontWeight="800">
            {stage >= 3 ? 'Zaman: Gündüz · Evre: Yeni Ay' : 'Ay’ın gölgesi Dünya’ya düşer'}
          </text>
        </g>
      </g>

      {/* Right: Lunar Eclipse */}
      <g transform="translate(660, 108)">
        <rect width="550" height="530" rx="24" fill={ECLIPSE_COLORS.infoBg} stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="3" />
        <text x="275" y="48" textAnchor="middle" fill={ECLIPSE_COLORS.infoText} fontSize="26" fontWeight="900">
          Ay Tutulması
        </text>

        <SpaceViewport x={25} y={72} width={500} height={240} clipId="ge-s10-lunar">
          <polygon points="270,86 460,105 460,135 270,154" fill="#020617" opacity="0.72" />
          <SunSphere cx={90} cy={120} r={46} uid="ge-s10-l-sun" />
          <EarthSphere cx={270} cy={120} r={34} uid="ge-s10-l-earth" nightSide="right" />
          <MoonSphere cx={420} cy={120} r={14} uid="ge-s10-l-moon" litSide="full" eclipseDarkness={0.7} />
          <text x="90" y="196" textAnchor="middle" fill="#FEF08A" fontSize="16" fontWeight="800">Güneş</text>
          <text x="270" y="182" textAnchor="middle" fill="#93C5FD" fontSize="16" fontWeight="800">Dünya</text>
          <text x="420" y="162" textAnchor="middle" fill="#E2E8F0" fontSize="16" fontWeight="800">Ay</text>
        </SpaceViewport>

        <g transform="translate(30, 336)">
          <rect width="490" height="54" rx="14" fill="#FFFFFF" stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="2" />
          <text x="245" y="34" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="20" fontWeight="800">
            Sıralama: Güneş – Dünya – Ay (Dünya ortada)
          </text>
        </g>
        <g transform="translate(30, 404)">
          <rect width="490" height="54" rx="14" fill="#FFFFFF" stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="2" />
          <text x="245" y="34" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="20" fontWeight="800">
            {stage >= 3 ? 'Zaman: Gece · Evre: Dolunay' : 'Dünya’nın gölgesi Ay’a düşer'}
          </text>
        </g>
      </g>
    </svg>
  );
}
