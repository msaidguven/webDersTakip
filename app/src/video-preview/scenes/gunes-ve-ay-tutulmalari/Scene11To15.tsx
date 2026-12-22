'use client';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { TURKEY_MAP_PATHS } from '../mondros-ateskes-antlasmasi-ve-isgaller/turkeyPaths';
import {
  ECLIPSE_COLORS,
  EarthSphere,
  EclipseHeader,
  EclipseSlideBg,
  MoonSphere,
  SpaceViewport,
  SunSphere,
} from './shared';

/** SAHNE 11 — NEREDEN VE NE KADAR SÜREYLE İZLENİR? */
export function GeScene11GozlemAlaniSure(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pathT = easeInOutCubic(cueProgress(props, 'dar bir bölgede', 0.08, 0.45, 2.2));
  const wideReached = hasReachedCue(props, 'daha geniş bir alandan', 0.45);
  const barT = easeOutCubic(cueProgress(props, 'daha uzun sürer', 0.68, 0.95, 1.8));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.successBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Gözlem Alanı ve Süre Farkı
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.successBorder} />
      <EclipseHeader
        title="Nereden ve Ne Kadar Süreyle İzlenir?"
        subtitle="Güneş: Dar alan · Ay: Geniş alan"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.successText}
      />

      {/* Left: Solar Eclipse narrow track */}
      <g transform="translate(80, 108)">
        <SpaceViewport x={0} y={0} width={540} height={340} clipId="ge-s11-solar">
          <EarthSphere cx={270} cy={175} r={112} uid="ge-s11-e1" nightSide="none" />
          {/* Narrow moving shadow track */}
          <path
            d="M 185 155 Q 270 168 355 182"
            fill="none"
            stroke="#FACC15"
            strokeWidth="4"
            strokeDasharray="6 6"
            opacity="0.7"
          />
          <circle
            cx={lerp(185, 355, pathT)}
            cy={lerp(155, 182, pathT)}
            r="14"
            fill="#020617"
            stroke="#FACC15"
            strokeWidth="2.5"
          />
          <text x="270" y="42" textAnchor="middle" fill="#FDE68A" fontSize="20" fontWeight="900">
            Güneş Tutulması: Dar Gözlem Şeridi
          </text>
        </SpaceViewport>
      </g>

      {/* Right: Lunar Eclipse wide night hemisphere */}
      <g transform="translate(660, 108)">
        <SpaceViewport x={0} y={0} width={540} height={340} clipId="ge-s11-lunar">
          <EarthSphere cx={270} cy={175} r={112} uid="ge-s11-e2" nightSide="right" />
          {/* Highlighted wide night side */}
          <path
            d="M 270 63 A 112 112 0 0 1 270 287 Z"
            fill="#38BDF8"
            opacity={wideReached ? 0.34 : 0.16}
            stroke="#38BDF8"
            strokeWidth="3"
          />
          <text x="270" y="42" textAnchor="middle" fill="#93C5FD" fontSize="20" fontWeight="900">
            Ay Tutulması: Tüm Gece Yarımküresi
          </text>
        </SpaceViewport>
      </g>

      {/* Relative duration comparison bar (bounded inside card with zero overflow) */}
      <g transform="translate(80, 474)">
        <rect width="1120" height="174" rx="22" fill={ECLIPSE_COLORS.panel} stroke={ECLIPSE_COLORS.border} strokeWidth="2.5" />
        <text x="40" y="40" fill={ECLIPSE_COLORS.text} fontSize="21" fontWeight="900">
          Gözlem Süresi Karşılaştırması (Temsili)
        </text>

        {/* Solar bar */}
        <text x="40" y="88" fill={ECLIPSE_COLORS.warnText} fontSize="18" fontWeight="800">
          Güneş Tutulması
        </text>
        <rect x="240" y="68" width="660" height="28" rx="14" fill="#E2E8F0" />
        <rect x="240" y="68" width={lerp(40, 145, barT)} height="28" rx="14" fill={ECLIPSE_COLORS.warnBorder} />
        <text x="920" y="88" fill={ECLIPSE_COLORS.muted} fontSize="16" fontWeight="700">
          Tam evre: Birkaç dakika
        </text>

        {/* Lunar bar */}
        <text x="40" y="138" fill={ECLIPSE_COLORS.infoText} fontSize="18" fontWeight="800">
          Ay Tutulması
        </text>
        <rect x="240" y="118" width="660" height="28" rx="14" fill="#E2E8F0" />
        <rect x="240" y="118" width={lerp(60, 560, barT)} height="28" rx="14" fill={ECLIPSE_COLORS.skyBlue} />
        <text x="920" y="138" fill={ECLIPSE_COLORS.infoText} fontSize="16" fontWeight="800">
          Daha uzun sürer
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 12 — TÜRKİYE'DEN GÖZLEMLENEN TUTULMALAR */
export function GeScene12TurkiyeTutulmalari(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const track1999T = easeInOutCubic(cueProgress(props, '11 Ağustos 1999', 0.20, 0.56, 2.2));
  const track2006T = easeInOutCubic(cueProgress(props, '29 Mart 2006', 0.45, 0.88, 2.6));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Türkiye’de Gözlemlenen Tutulmalar
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.skyBlue} />
      <EclipseHeader
        title="Türkiye’den Gözlemlenen Tutulmalar"
        subtitle="11 Ağustos 1999 · 29 Mart 2006"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.infoText}
      />

      {/* Turkey map card */}
      <g transform="translate(80, 108)">
        <rect width="1120" height="415" rx="24" fill={ECLIPSE_COLORS.panel} stroke={ECLIPSE_COLORS.border} strokeWidth="2.5" />
        <g transform="translate(115, 22) scale(0.88)">
          {TURKEY_MAP_PATHS.map((d, idx) => (
            <path
              key={idx}
              d={d}
              fill="#DBEAFE"
              stroke="#64748B"
              strokeWidth="1.2"
            />
          ))}

          {/* 11 Ağustos 1999 track (Kastamonu -> Elazığ -> Diyarbakır -> Hakkari direction) */}
          <path
            d="M 415 95 Q 585 165 765 255"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="8"
            strokeLinecap="round"
            opacity={0.3 + 0.6 * track1999T}
            strokeDasharray="10 8"
          />
          <circle
            cx={lerp(415, 765, track1999T)}
            cy={lerp(95, 255, track1999T)}
            r="10"
            fill="#7C3AED"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />

          {/* 29 Mart 2006 track (Antalya -> Konya -> Tokat -> Ordu/Giresun) */}
          <path
            d="M 285 335 Q 430 220 585 110"
            fill="none"
            stroke="#D97706"
            strokeWidth="9"
            strokeLinecap="round"
            opacity={0.35 + 0.65 * track2006T}
          />
          <circle
            cx={lerp(285, 585, track2006T)}
            cy={lerp(335, 110, track2006T)}
            r="12"
            fill="#D97706"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
        </g>
      </g>

      {/* Two verified date cards */}
      <g transform="translate(80, 545)">
        <rect width="540" height="96" rx="20" fill={ECLIPSE_COLORS.purpleBg} stroke={ECLIPSE_COLORS.purpleBorder} strokeWidth="2.5" />
        <text x="270" y="42" textAnchor="middle" fill={ECLIPSE_COLORS.purpleText} fontSize="22" fontWeight="900">
          11 Ağustos 1999
        </text>
        <text x="270" y="74" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="17" fontWeight="700">
          Türkiye’den gözlemlenen tam Güneş tutulması
        </text>
      </g>

      <g transform="translate(660, 545)">
        <rect width="540" height="96" rx="20" fill={ECLIPSE_COLORS.warnBg} stroke={ECLIPSE_COLORS.warnBorder} strokeWidth="2.5" />
        <text x="270" y="42" textAnchor="middle" fill={ECLIPSE_COLORS.warnText} fontSize="22" fontWeight="900">
          29 Mart 2006
        </text>
        <text x="270" y="74" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="17" fontWeight="700">
          Güneybatıdan kuzeydoğuya izlenen tam tutulma hattı
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 13 — GEÇMİŞTEN GÜNÜMÜZE ASTRONOMİ */
export function GeScene13FerganiVeBettani(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Ferganî', fallbackProgress: 0.22 },
    { phrase: 'Bettânî', fallbackProgress: 0.56 },
  ]);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.purpleBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Ferganî ve Bettânî
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.purpleBorder} />
      <EclipseHeader
        title="Geçmişten Günümüze Astronomi"
        subtitle="Bilim tarihine yön veren gök bilimciler"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.purpleText}
      />

      {/* Ferganî */}
      <g transform="translate(80, 118)">
        <rect width="540" height="510" rx="24" fill={ECLIPSE_COLORS.infoBg} stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="3" />
        <rect x="130" y="28" width="280" height="44" rx="14" fill={ECLIPSE_COLORS.skyBlue} />
        <text x="270" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">
          FERGANÎ
        </text>

        {/* Astrolabe & eclipse timing geometric diagram */}
        <g transform="translate(270, 225)">
          <circle r="102" fill="#FFFFFF" stroke={ECLIPSE_COLORS.skyBlue} strokeWidth="3" />
          <circle r="76" fill="none" stroke="#93C5FD" strokeWidth="2" strokeDasharray="6 5" />
          <line x1="-90" y1="0" x2="90" y2="0" stroke="#64748B" strokeWidth="2" />
          <line x1="0" y1="-90" x2="0" y2="90" stroke="#64748B" strokeWidth="2" />
          <circle cx="-46" cy="-26" r="14" fill="#F59E0B" />
          <circle cx="48" cy="24" r="10" fill="#2563EB" />
          {stage >= 1 && (
            <path d="M -46 -26 L 48 24" stroke="#0369A1" strokeWidth="2.5" strokeDasharray="5 4" />
          )}
        </g>

        <text x="270" y="378" textAnchor="middle" fill={ECLIPSE_COLORS.infoText} fontSize="23" fontWeight="900">
          Tutulma Zamanları
        </text>
        <foreignObject x="42" y="396" width="456" height="84">
          <div
            style={{
              color: '#0F172A',
              fontSize: '18px',
              fontWeight: 700,
              textAlign: 'center',
              lineHeight: '1.4',
              fontFamily: 'system-ui, -apple-system, sans-serif',
            }}
          >
            Güneş ve Ay tutulmalarının zamanlarını belirlemeye yönelik yöntemler geliştirdi.
          </div>
        </foreignObject>
      </g>

      {/* Bettânî */}
      <g transform="translate(660, 118)">
        <rect width="540" height="510" rx="24" fill={ECLIPSE_COLORS.purpleBg} stroke={ECLIPSE_COLORS.purpleBorder} strokeWidth="3" />
        <rect x="130" y="28" width="280" height="44" rx="14" fill={ECLIPSE_COLORS.purpleBorder} />
        <text x="270" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">
          BETTÂNÎ
        </text>

        {/* Lunar orbit & annular eclipse calculation diagram */}
        <g transform="translate(270, 225)">
          <ellipse rx="112" ry="68" fill="#FFFFFF" stroke={ECLIPSE_COLORS.purpleBorder} strokeWidth="3" />
          <circle cx="0" cy="0" r="36" fill="#F59E0B" />
          <circle cx="0" cy="0" r="24" fill={stage >= 2 ? '#1E293B' : '#F59E0B'} />
          <circle cx="88" cy="-42" r="10" fill="#7C3AED" />
        </g>

        <text x="270" y="378" textAnchor="middle" fill={ECLIPSE_COLORS.purpleText} fontSize="23" fontWeight="900">
          Astronomik Hesaplamalar
        </text>
        <foreignObject x="42" y="396" width="456" height="84">
          <div
            style={{
              color: '#0F172A',
              fontSize: '18px',
              fontWeight: 700,
              textAlign: 'center',
              lineHeight: '1.4',
              fontFamily: 'system-ui, -apple-system, sans-serif',
            }}
          >
            Ay’ın yörünge hesaplamalarını geliştirdi ve halkalı Güneş tutulmasını hesapladı.
          </div>
        </foreignObject>
      </g>
    </svg>
  );
}

/** SAHNE 14 — HALKA ŞEKLİNDE GÜNEŞ TUTULMASI */
export function GeScene14HalkaliTutulma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const ringT = easeInOutCubic(cueProgress(props, 'parlak bir halka', 0.15, 0.65, 2.4));
  const bettaniReached = hasReachedCue(props, 'Bettânî', 0.68);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.warnBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Halkalı Güneş Tutulması
        </text>
      </svg>
    );
  }

  const moonX = lerp(420, 560, ringT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.warnBorder} />
      <EclipseHeader
        title="Halka Şeklinde Güneş Tutulması"
        subtitle="Bettânî’nin hesapladığı gökyüzü olayı"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.warnText}
      />

      <SpaceViewport x={80} y={108} width={1120} height={415} clipId="ge-s14-space">
        {/* Sun */}
        <SunSphere cx={560} cy={208} r={116} uid="ge-s14-sun" glowScale={1.15} />
        {/* Moon smaller than Sun apparent size -> bright ring remains */}
        <circle cx={moonX} cy={208} r={86} fill="#0F172A" stroke="#334155" strokeWidth="2" />
        <text x="560" y="378" textAnchor="middle" fill="#FDE047" fontSize="22" fontWeight="800">
          Merkez kapanır, çevrede parlak halka kalır
        </text>
      </SpaceViewport>

      <g transform="translate(80, 548)">
        <rect width="1120" height="88" rx="20" fill={ECLIPSE_COLORS.warnBg} stroke={ECLIPSE_COLORS.warnBorder} strokeWidth="2.5" />
        <text x="560" y="52" textAnchor="middle" fill={ECLIPSE_COLORS.warnText} fontSize="22" fontWeight="900">
          {bettaniReached
            ? 'Bettânî’nin astronomi çalışmalarında halkalı Güneş tutulmasının hesaplanması önemli yer tutar.'
            : 'Ay, Güneş’i tamamen kapatamadığında çevrede parlak bir halka görünür.'}
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 15 — KENDİ TUTULMA MODELİNİ OLUŞTUR */
export function GeScene15ModelOlustur(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'En büyük nesne', fallbackProgress: 0.22 },
    { phrase: 'Güneş tutulmasında küçük', fallbackProgress: 0.54 },
    { phrase: 'Ay tutulmasında orta', fallbackProgress: 0.78 },
  ]);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <EclipseSlideBg accent={ECLIPSE_COLORS.successBorder} />
        <text x="640" y="340" textAnchor="middle" fill={ECLIPSE_COLORS.text} fontSize="40" fontWeight="900">
          Kendi Tutulma Modelini Oluştur
        </text>
      </svg>
    );
  }

  const isLunarMode = stage >= 3;
  const t = easeInOutCubic(stageProgress);

  // Tabletop positions: Sun always left (240), middle/right swap between Solar (Moon middle) & Lunar (Earth middle)
  const earthX = isLunarMode ? lerp(900, 580, t) : stage >= 2 ? lerp(580, 900, t) : 580;
  const moonX = isLunarMode ? lerp(580, 900, t) : stage >= 2 ? lerp(900, 580, t) : 900;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <EclipseSlideBg accent={ECLIPSE_COLORS.successBorder} />
      <EclipseHeader
        title="Kendi Tutulma Modelini Oluştur"
        subtitle="Model oluştur! · Büyük (Güneş) · Orta (Dünya) · Küçük (Ay)"
        thumbnail={thumbnail}
        accent={ECLIPSE_COLORS.successText}
      />

      {/* Tabletop model stage */}
      <g transform="translate(80, 112)">
        <rect width="1120" height="410" rx="24" fill={ECLIPSE_COLORS.panel} stroke={ECLIPSE_COLORS.border} strokeWidth="3" />
        {/* Table surface */}
        <rect x="40" y="310" width="1040" height="58" rx="14" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />

        {/* Light cone from Sun lamp */}
        <polygon points="315,155 1010,95 1010,305 315,245" fill="#FEF08A" opacity="0.35" />

        {/* Stands */}
        <rect x="234" y="275" width="12" height="40" fill="#475569" />
        <rect x={earthX - 5} y="250" width="10" height="65" fill="#475569" />
        <rect x={moonX - 4} y="225" width="8" height="90" fill="#475569" />

        {/* Spheres */}
        <SunSphere cx={240} cy={200} r={82} uid="ge-s15-sun" />
        <EarthSphere cx={earthX} cy={200} r={48} uid="ge-s15-earth" nightSide="right" />
        <MoonSphere cx={moonX} cy={200} r={22} uid="ge-s15-moon" litSide={isLunarMode ? 'full' : 'left'} eclipseDarkness={isLunarMode ? 0.65 : 0} />

        {/* Labels */}
        <text x="240" y="350" textAnchor="middle" fill={ECLIPSE_COLORS.warnText} fontSize="18" fontWeight="900">
          Güneş (Büyük)
        </text>
        <text x={earthX} y="350" textAnchor="middle" fill={ECLIPSE_COLORS.infoText} fontSize="18" fontWeight="900">
          Dünya (Orta)
        </text>
        <text x={moonX} y="350" textAnchor="middle" fill={ECLIPSE_COLORS.purpleText} fontSize="18" fontWeight="900">
          Ay (Küçük)
        </text>
      </g>

      <g transform="translate(80, 548)">
        <rect width="1120" height="88" rx="20" fill={ECLIPSE_COLORS.successBg} stroke={ECLIPSE_COLORS.successBorder} strokeWidth="2.5" />
        <text x="560" y="52" textAnchor="middle" fill={ECLIPSE_COLORS.successText} fontSize="22" fontWeight="900">
          {isLunarMode
            ? 'Ay Tutulması Modeli: Büyük (Güneş) – Orta (Dünya) – Küçük (Ay)'
            : stage >= 2
              ? 'Güneş Tutulması Modeli: Büyük (Güneş) – Küçük (Ay) – Orta (Dünya)'
              : 'Üç farklı büyüklükte nesne ile kendi tutulma modelini kur!'}
        </text>
      </g>
    </svg>
  );
}
