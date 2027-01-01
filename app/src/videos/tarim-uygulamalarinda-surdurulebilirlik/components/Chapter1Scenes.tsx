'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { TURKEY_10M_PROVINCES } from '@/app/studio/data/geo/turkeyGeoDataset';
import { PALETTE } from '../data';
import { clamp01, easeInOutCubic, easeOutCubic, lerp, segProgress } from '../sceneUtils';

const TR_LON_MIN = 25.55;
const TR_LON_MAX = 44.95;
const TR_LAT_MIN = 35.75;
const TR_LAT_MAX = 42.25;
const TR_MAP_X = 32;
const TR_MAP_Y = 54;
const TR_MAP_W = 548;
const TR_MAP_H = 266;

function projectTurkeyRing(ring: [number, number][]): string {
  if (ring.length === 0) return '';
  let d = '';
  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    const x = TR_MAP_X + ((lon - TR_LON_MIN) / (TR_LON_MAX - TR_LON_MIN)) * TR_MAP_W;
    const y = TR_MAP_Y + ((TR_LAT_MAX - lat) / (TR_LAT_MAX - TR_LAT_MIN)) * TR_MAP_H;
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

const TURKEY_PROVINCE_PATHS = TURKEY_10M_PROVINCES.map((prov) => ({
  name: prov.name,
  region: prov.region,
  isSemiArid:
    prov.region === 'İç Anadolu' ||
    prov.region === 'Güneydoğu Anadolu' ||
    prov.region.toLocaleLowerCase('tr-TR').includes('iç anadolu') ||
    prov.region.toLocaleLowerCase('tr-TR').includes('güneydoğu'),
  d: prov.rings.map(projectTurkeyRing).join(' '),
}));

interface SceneProps {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}

type SubSceneProps = Omit<SceneProps, 'cue'>;

export function Chapter1Scenes({ cue, progress, frame }: SceneProps) {
  switch (cue) {
    case 'ch1-bm':
      return <BmSustainabilityScene progress={progress} frame={frame} />;
    case 'ch1-world':
      return <GlobalPressureScene progress={progress} frame={frame} />;
    case 'ch1-turkey':
      return <TurkeyLandClimateScene progress={progress} frame={frame} />;
    default:
      return <BmSustainabilityScene progress={progress} frame={frame} />;
  }
}

function SceneHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <g transform="translate(64, 42)">
      <rect width={Math.max(150, eyebrow.length * 10 + 30)} height="30" rx="15" fill={PALETTE.green} />
      <text
        x={Math.max(150, eyebrow.length * 10 + 30) / 2}
        y="20"
        textAnchor="middle"
        fill={PALETTE.inkLight}
        fontSize="13"
        fontWeight="900"
        letterSpacing="1.2"
      >
        {eyebrow}
      </text>
      <text x="0" y="66" fill={PALETTE.ink} fontSize="34" fontWeight="900">
        {title}
      </text>
    </g>
  );
}

/**
 * ch1-bm: BM Ortak Geleceğimiz raporu — 3 ölçütlü denge & gıda hakkı
 */
function BmSustainabilityScene({ progress, frame }: SubSceneProps) {
  const isSecond = frame.sentence?.id === 'ch1-bm-2';
  const tilt = isSecond ? 0 : Math.sin(clamp01(progress) * Math.PI * 1.5) * 4 * (1 - progress * 0.8);
  const tRight = easeOutCubic(segProgress(progress, isSecond ? 0.0 : 0.45, isSecond ? 0.4 : 0.85));

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tu-ch1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor={PALETTE.bgBottom} />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-ch1-bg)" />

      <SceneHeader
        eyebrow="BÖLÜM 01 • KAVRAM"
        title="Sürdürülebilir Tarımın Üç Temel Ölçütü"
      />

      {/* Sol: 3 Kesişen Halka + Ortada Filiz (Ekonomik - Sosyal - Çevresel) */}
      <g transform="translate(380, 392)">
        {/* Dış koruyucu halka */}
        <circle r="218" fill="none" stroke={PALETTE.green} strokeOpacity="0.18" strokeWidth="2.5" strokeDasharray="8 8" />

        {/* Çevresel (Üst) */}
        <circle cx="0" cy="-76" r="108" fill={PALETTE.green} fillOpacity="0.22" stroke={PALETTE.green} strokeWidth="3.5" />
        {/* Ekonomik (Sol Alt) */}
        <circle cx="-78" cy="60" r="108" fill={PALETTE.amber} fillOpacity="0.22" stroke={PALETTE.amber} strokeWidth="3.5" />
        {/* Sosyal (Sağ Alt) */}
        <circle cx="78" cy="60" r="108" fill={PALETTE.blueWater} fillOpacity="0.22" stroke={PALETTE.blueWater} strokeWidth="3.5" />

        {/* Merkez kesişim rozeti */}
        <circle cx="0" cy="18" r="52" fill={PALETTE.surface} stroke={PALETTE.ink} strokeWidth="3" />
        <path d="M 0 38 V 8" stroke={PALETTE.green} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 0 22 C -24 20, -26 -2, -4 -4 C -2 8, 0 16, 0 22 Z" fill={PALETTE.greenLight} />
        <path d="M 0 16 C 24 14, 26 -8, 4 -10 C 2 2, 0 10, 0 16 Z" fill={PALETTE.green} />

        {/* Opak Etiketler (Halkaların içine çakışmadan oturur) */}
        <g transform="translate(0, -138)">
          <rect x="-78" y="-18" width="156" height="36" rx="18" fill={PALETTE.green} />
          <text y="6" textAnchor="middle" fill={PALETTE.inkLight} fontSize="16" fontWeight="900">
            ÇEVRESEL
          </text>
        </g>
        <text y="-102" textAnchor="middle" fill={PALETTE.ink} fontSize="14" fontWeight="700">
          Toprak, su ve doğa
        </text>

        <g transform="translate(-112, 108)">
          <rect x="-72" y="-18" width="144" height="36" rx="18" fill={PALETTE.amber} />
          <text y="6" textAnchor="middle" fill={PALETTE.inkLight} fontSize="16" fontWeight="900">
            EKONOMİK
          </text>
        </g>
        <text x="-112" y="144" textAnchor="middle" fill={PALETTE.ink} fontSize="14" fontWeight="700">
          Verimli &amp; kârlı üretim
        </text>

        <g transform="translate(112, 108)">
          <rect x="-66" y="-18" width="132" height="36" rx="18" fill={PALETTE.blueWater} />
          <text y="6" textAnchor="middle" fill={PALETTE.inkLight} fontSize="16" fontWeight="900">
            SOSYAL
          </text>
        </g>
        <text x="112" y="144" textAnchor="middle" fill={PALETTE.ink} fontSize="14" fontWeight="700">
          Adil gıda erişimi
        </text>
      </g>

      {/* Sağ Üst: Ortak Geleceğimiz Raporu Kitap/Denge İllüstrasyonu */}
      <g transform="translate(712, 162)">
        <rect width="504" height="205" rx="22" fill={PALETTE.surface} stroke={PALETTE.borderDark} strokeWidth="2.5" />
        {/* Denge terazisi ikonu (katmanlı vektör) */}
        <g transform="translate(76, 106)">
          <rect x="-36" y="48" width="72" height="12" rx="6" fill={PALETTE.ink} />
          <rect x="-5" y="-36" width="10" height="86" rx="4" fill={PALETTE.ink} />
          <g transform={`rotate(${tilt} 0 -30)`}>
            <line x1="-54" y1="-30" x2="54" y2="-30" stroke={PALETTE.amber} strokeWidth="6" strokeLinecap="round" />
            <circle cx="0" cy="-30" r="8" fill={PALETTE.ink} />
            {/* Sol kefe: Bugün */}
            <line x1="-46" y1="-30" x2="-46" y2="2" stroke={PALETTE.inkSoft} strokeWidth="2.5" />
            <path d="M -64 2 Q -46 20 -28 2 Z" fill={PALETTE.amber} />
            <text x="-46" y="-42" textAnchor="middle" fill={PALETTE.ink} fontSize="12" fontWeight="800">
              Bugün
            </text>
            {/* Sağ kefe: Gelecek */}
            <line x1="46" y1="-30" x2="46" y2="2" stroke={PALETTE.inkSoft} strokeWidth="2.5" />
            <path d="M 28 2 Q 46 20 64 2 Z" fill={PALETTE.green} />
            <text x="46" y="-42" textAnchor="middle" fill={PALETTE.ink} fontSize="12" fontWeight="800">
              Gelecek
            </text>
          </g>
        </g>

        <rect x="160" y="26" width="230" height="28" rx="14" fill={PALETTE.greenPale} />
        <text x="275" y="45" textAnchor="middle" fill={PALETTE.green} fontSize="13" fontWeight="900">
          BM ORTAK GELECEĞİMİZ RAPORU
        </text>
        <foreignObject x="160" y="66" width="320" height="120">
          <div style={{ color: PALETTE.ink, fontSize: '20px', fontWeight: 700, lineHeight: 1.38 }}>
            Gelecek nesillerin gereksinimlerini tehlikeye atmadan güncel ihtiyaçları karşılayabilme yeteneğidir.
          </div>
        </foreignObject>
      </g>

      {/* Sağ Alt: Gıda Hakkı (Buğday + Dünya İllüstrasyonu) */}
      <g transform={`translate(712, ${408 + (1 - tRight) * 14})`} opacity={isSecond ? 1 : 0.72 + 0.28 * tRight}>
        <rect
          width="504"
          height="196"
          rx="22"
          fill={isSecond ? '#E8F3EC' : PALETTE.surface}
          stroke={isSecond ? PALETTE.green : PALETTE.borderDark}
          strokeWidth={isSecond ? 4 : 2.5}
        />
        {/* Buğday başağı ve ekmek/tabak sembolü */}
        <g transform="translate(76, 98)">
          <circle r="54" fill={PALETTE.amberPale} stroke={PALETTE.amber} strokeWidth="3" />
          <path d="M 0 38 V -30" stroke={PALETTE.amber} strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="-14" cy="-16" rx="12" ry="7" transform="rotate(-35 -14 -16)" fill={PALETTE.amber} />
          <ellipse cx="14" cy="-16" rx="12" ry="7" transform="rotate(35 14 -16)" fill={PALETTE.amber} />
          <ellipse cx="-15" cy="2" rx="13" ry="7" transform="rotate(-35 -15 2)" fill={PALETTE.amberLight} />
          <ellipse cx="15" cy="2" rx="13" ry="7" transform="rotate(35 15 2)" fill={PALETTE.amberLight} />
          <ellipse cx="-14" cy="20" rx="12" ry="7" transform="rotate(-35 -14 20)" fill={PALETTE.amber} />
          <ellipse cx="14" cy="20" rx="12" ry="7" transform="rotate(35 14 20)" fill={PALETTE.amber} />
        </g>

        <rect x="160" y="28" width="290" height="28" rx="14" fill={PALETTE.amberPale} />
        <text x="305" y="47" textAnchor="middle" fill={PALETTE.amber} fontSize="13" fontWeight="900">
          İNSAN HAKLARI EVRENSEL BEYANNAMESİ
        </text>
        <foreignObject x="160" y="68" width="320" height="106">
          <div style={{ color: PALETTE.ink, fontSize: '21px', fontWeight: 800, lineHeight: 1.35 }}>
            Yeterli ve besleyici gıdaya erişim temel bir insan hakkıdır.
          </div>
        </foreignObject>
      </g>
    </svg>
  );
}

/**
 * ch1-world: 2050 nüfus 9,7 milyar, +%50 üretim, 735 milyon açlık, %33 verimsizleşme
 */
function GlobalPressureScene({ progress, frame }: SubSceneProps) {
  const isSecond = frame.sentence?.id === 'ch1-world-2';
  const tPop = easeOutCubic(isSecond ? 1 : segProgress(progress, 0.05, 0.65));
  const tProd = easeOutCubic(isSecond ? 1 : segProgress(progress, 0.35, 0.9));
  const tHunger = easeOutCubic(isSecond ? segProgress(progress, 0.05, 0.55) : 0);
  const tSoil = easeOutCubic(isSecond ? segProgress(progress, 0.4, 0.9) : 0);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tu-ch1-world-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor={PALETTE.bgBottom} />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-ch1-world-bg)" />

      <SceneHeader
        eyebrow="BÖLÜM 01 • KÜRESEL TABLO"
        title="Artan Nüfus ve Gıda Güvencesi Baskısı"
      />

      {/* Sol Panel: 2050 Nüfus Eğrisi + %50 Üretim İhtiyacı */}
      <g transform="translate(64, 150)">
        <rect width="560" height="492" rx="24" fill={PALETTE.surface} stroke={PALETTE.borderDark} strokeWidth="2.5" />
        <text x="34" y="48" fill={PALETTE.ink} fontSize="24" fontWeight="900">
          2050 Nüfus &amp; Üretim İhtiyacı
        </text>

        {/* Grafik eksenleri */}
        <line x1="66" y1="305" x2="516" y2="305" stroke={PALETTE.ink} strokeWidth="3" strokeLinecap="round" />
        <line x1="66" y1="305" x2="66" y2="96" stroke={PALETTE.ink} strokeWidth="3" strokeLinecap="round" />
        <g stroke={PALETTE.border} strokeWidth="1.5" strokeDasharray="5 5">
          <line x1="66" y1="235" x2="516" y2="235" />
          <line x1="66" y1="165" x2="516" y2="165" />
        </g>

        {/* Yükselen Nüfus Alan Eğrisi */}
        <path
          d={`M 86 245 Q 200 220 310 178 T ${lerp(180, 480, tPop)} ${lerp(225, 118, tPop)} L ${lerp(180, 480, tPop)} 305 L 86 305 Z`}
          fill={PALETTE.blueWater}
          fillOpacity="0.2"
        />
        <path
          d={`M 86 245 Q 200 220 310 178 T ${lerp(180, 480, tPop)} ${lerp(225, 118, tPop)}`}
          fill="none"
          stroke={PALETTE.blueWater}
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Yıl etiketleri */}
        <text x="90" y="332" fill={PALETTE.inkSoft} fontSize="16" fontWeight="800">
          2000
        </text>
        <text x="456" y="332" fill={PALETTE.ink} fontSize="16" fontWeight="900">
          2050
        </text>

        {/* 9,7 Milyar Noktası ve Rozeti */}
        <g transform={`translate(${lerp(180, 480, tPop)}, ${lerp(225, 118, tPop)})`}>
          <circle r="11" fill={PALETTE.blueWater} stroke={PALETTE.surface} strokeWidth="3.5" />
        </g>
        <g transform="translate(262, 82)">
          <rect width="194" height="58" rx="14" fill={PALETTE.blueWater} />
          <text x="97" y="29" textAnchor="middle" fill={PALETTE.inkLight} fontSize="24" fontWeight="900">
            9,7 Milyar
          </text>
          <text x="97" y="48" textAnchor="middle" fill="#DDF0FB" fontSize="13" fontWeight="700">
            Beklenen Dünya Nüfusu
          </text>
        </g>

        {/* Alt çubuk: +%50 Üretim Artışı Gereksinimi */}
        <g transform="translate(34, 366)">
          <rect width="492" height="94" rx="16" fill={PALETTE.greenPale} stroke={PALETTE.green} strokeWidth="2.5" />
          <text x="24" y="34" fill={PALETTE.ink} fontSize="18" fontWeight="900">
            Gereken Küresel Tarımsal Üretim Artışı
          </text>
          <rect x="24" y="49" width="340" height="24" rx="12" fill="#B2D4BF" />
          <rect
            x="24"
            y="49"
            width={Math.max(40, 340 * tProd)}
            height="24"
            rx="12"
            fill={PALETTE.green}
          />
          <text x="466" y="69" textAnchor="end" fill={PALETTE.green} fontSize="34" fontWeight="900">
            +%50
          </text>
        </g>
      </g>

      {/* Sağ Üst: 735 Milyon İnsan Açlık Çekiyor */}
      <g transform="translate(656, 150)">
        <rect
          width="560"
          height="232"
          rx="24"
          fill={PALETTE.surface}
          stroke={isSecond ? PALETTE.terracotta : PALETTE.borderDark}
          strokeWidth={isSecond ? 4 : 2.5}
        />
        <text x="32" y="46" fill={PALETTE.ink} fontSize="22" fontWeight="900">
          Üretim Artsa da Süren Açlık
        </text>
        {/* İnsan siluetleri */}
        <g transform="translate(36, 74)">
          {Array.from({ length: 10 }).map((_, i) => {
            const x = i * 48;
            const active = i < 4;
            const fill = active ? PALETTE.terracotta : '#C8D6CE';
            return (
              <g key={i} transform={`translate(${x}, 0)`} opacity={active ? 0.65 + 0.35 * tHunger : 0.85}>
                <circle cx="14" cy="14" r="10" fill={fill} />
                <path d="M 0 58 C 0 34, 28 34, 28 58 Z" fill={fill} />
              </g>
            );
          })}
        </g>
        <g transform="translate(32, 148)">
          <rect width="206" height="58" rx="14" fill={PALETTE.terracotta} />
          <text x="103" y="39" textAnchor="middle" fill={PALETTE.inkLight} fontSize="30" fontWeight="900">
            735 Milyon
          </text>
          <foreignObject x="226" y="4" width="276" height="58">
            <div style={{ color: PALETTE.inkSoft, fontSize: '18px', fontWeight: 700, lineHeight: 1.3 }}>
              2000’den beri üretim artsa da hâlen açlık çeken insan sayısı.
            </div>
          </foreignObject>
        </g>
      </g>

      {/* Sağ Alt: %33 Tarım Arazisi Verimsizleşme Tehlikesi */}
      <g transform="translate(656, 410)">
        <rect
          width="560"
          height="232"
          rx="24"
          fill={PALETTE.surface}
          stroke={isSecond ? PALETTE.amber : PALETTE.borderDark}
          strokeWidth={isSecond ? 4 : 2.5}
        />
        <text x="32" y="46" fill={PALETTE.ink} fontSize="22" fontWeight="900">
          Toprak Verimsizleşme Riski
        </text>

        {/* Fiziksel Toprak Kesiti: Sol %67 verimli, sağ %33 çatlamış kuru toprak */}
        <g transform="translate(32, 68)">
          {/* Yeşil/Sağlıklı 2/3 bölüm */}
          <rect x="0" y="24" width="332" height="106" rx="12" fill={PALETTE.soil} />
          <rect x="0" y="18" width="332" height="22" rx="8" fill={PALETTE.green} />
          <g fill={PALETTE.greenLight}>
            <circle cx="48" cy="14" r="10" />
            <circle cx="112" cy="12" r="12" />
            <circle cx="182" cy="14" r="9" />
            <circle cx="256" cy="12" r="11" />
          </g>
          {/* Kurak / Çatlamış 1/3 bölüm */}
          <rect x="336" y="24" width="160" height="106" rx="12" fill="#A98262" />
          <rect x="336" y="18" width="160" height="20" rx="8" fill={PALETTE.terracotta} opacity={0.6 + 0.4 * tSoil} />
          {/* Çatlaklar */}
          <g fill="none" stroke="#5A3924" strokeWidth="3.2" strokeLinecap="round">
            <path d="M 372 38 L 362 66 L 380 94 L 368 122" />
            <path d="M 424 38 L 438 62 L 420 88 L 444 120" />
            <path d="M 468 38 L 456 70 L 472 104" />
            <path d="M 362 66 L 392 72" />
            <path d="M 438 62 L 460 56" />
          </g>

          {/* %33 Opak Etiket */}
          <rect x="362" y="54" width="108" height="46" rx="12" fill={PALETTE.terracotta} />
          <text x="416" y="86" textAnchor="middle" fill={PALETTE.inkLight} fontSize="28" fontWeight="900">
            %33
          </text>
          <text x="166" y="86" textAnchor="middle" fill={PALETTE.inkLight} fontSize="18" fontWeight="800">
            Sağlıklı Arazi (%67)
          </text>
        </g>

        <text x="32" y="214" fill={PALETTE.inkSoft} fontSize="16" fontWeight="700">
          Küresel ölçekte tarım arazilerinin üçte biri verimsizleşme tehdidi altında.
        </text>
      </g>
    </svg>
  );
}

/**
 * ch1-turkey: Türkiye haritası silueti üzerinde 2000 (26,6M ha) -> 2024 (24M ha) ve %15-25 iklim düşüşü
 */
function TurkeyLandClimateScene({ progress, frame }: SubSceneProps) {
  const isSecond = frame.sentence?.id === 'ch1-turkey-2';
  const tShrink = easeInOutCubic(isSecond ? 1 : segProgress(progress, 0.15, 0.85));
  const bar2024W = lerp(398, 359, tShrink); // 24 / 26.6 ≈ 0.902
  const tHeat = easeOutCubic(isSecond ? segProgress(progress, 0.05, 0.65) : 0);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tu-ch1-tr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor={PALETTE.bgBottom} />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-ch1-tr-bg)" />

      <SceneHeader
        eyebrow="BÖLÜM 01 • TÜRKİYE"
        title="Tarım Arazilerindeki Daralma ve İklim Riski"
      />

      {/* Sol: Gerçek 81 İlli Türkiye Haritası (Natural Earth 10m — turkeyGeoDataset) */}
      <g transform="translate(56, 178)">
        <rect width="612" height="444" rx="26" fill={PALETTE.surface} stroke={PALETTE.borderDark} strokeWidth="2.5" />
        {/* Hafif deniz/meridyen arka planı */}
        <g stroke={PALETTE.blueWater} strokeOpacity="0.12" strokeWidth="1.4" fill="none">
          <line x1="20" y1="108" x2="592" y2="108" />
          <line x1="20" y1="196" x2="592" y2="196" />
          <line x1="20" y1="284" x2="592" y2="284" />
          <line x1="160" y1="28" x2="160" y2="360" />
          <line x1="306" y1="28" x2="306" y2="360" />
          <line x1="452" y1="28" x2="452" y2="360" />
        </g>

        {/* Deniz isimleri */}
        <text x="306" y="42" textAnchor="middle" fill={PALETTE.blueWater} fillOpacity="0.52" fontSize="11" fontWeight="800" letterSpacing="3">
          KARADENİZ
        </text>
        <text x="242" y="346" textAnchor="middle" fill={PALETTE.blueWater} fillOpacity="0.52" fontSize="11" fontWeight="800" letterSpacing="3">
          AKDENİZ
        </text>

        {/* 81 İl gerçek sınırları */}
        <g>
          {TURKEY_PROVINCE_PATHS.map((prov) => {
            const fill = prov.isSemiArid
              ? isSecond
                ? '#C85A32'
                : '#D99B4E'
              : isSecond
                ? '#749A7B'
                : PALETTE.green;
            return (
              <path
                key={prov.name}
                d={prov.d}
                fill={fill}
                fillOpacity={prov.isSemiArid ? (isSecond ? 0.92 : 0.86) : 0.88}
                stroke="#F5F8F6"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
            );
          })}
        </g>

        {/* Opak Yarı Kurak Kuşak rozeti */}
        <g transform="translate(248, 212)">
          <rect x="-78" y="-16" width="156" height="32" rx="16" fill="#F5F8F6" fillOpacity="0.94" stroke={PALETTE.terracotta} strokeWidth="2" />
          <text y="5" textAnchor="middle" fill={PALETTE.ink} fontSize="13.5" fontWeight="900">
            Yarı Kurak Kuşak
          </text>
        </g>

        {/* Sol alt harita notu */}
        <g transform="translate(28, 376)">
          <rect width="556" height="44" rx="12" fill={PALETTE.surfaceAlt} />
          <text x="278" y="28" textAnchor="middle" fill={PALETTE.inkSoft} fontSize="14.5" fontWeight="800">
            Türkiye (81 İl) • İç ve Güneydoğu Anadolu’da artan kuraklık riski
          </text>
        </g>
      </g>

      {/* Sağ Üst: 2000 → 2024 Tarım Arazisi Karşılaştırması */}
      <g transform="translate(700, 178)">
        <rect width="524" height="214" rx="24" fill={PALETTE.surface} stroke={PALETTE.borderDark} strokeWidth="2.5" />
        <text x="30" y="42" fill={PALETTE.ink} fontSize="22" fontWeight="900">
          Türkiye Tarım Arazileri
        </text>

        {/* 2000 çubuğu */}
        <text x="30" y="84" fill={PALETTE.inkSoft} fontSize="16" fontWeight="800">
          2000
        </text>
        <rect x="92" y="64" width="398" height="30" rx="10" fill={PALETTE.green} />
        <text x="480" y="85" textAnchor="end" fill={PALETTE.inkLight} fontSize="15" fontWeight="900">
          26,6 milyon ha
        </text>

        {/* 2024 çubuğu (canlı daralma) */}
        <text x="30" y="138" fill={PALETTE.ink} fontSize="16" fontWeight="900">
          2024
        </text>
        <rect x="92" y="118" width="398" height="30" rx="10" fill={PALETTE.terracottaPale} />
        <rect x="92" y="118" width={bar2024W} height="30" rx="10" fill={PALETTE.terracotta} />
        <text x="440" y="139" textAnchor="end" fill={PALETTE.inkLight} fontSize="15" fontWeight="900">
          24 milyon ha
        </text>

        {/* Fark rozeti */}
        <g transform="translate(92, 162)">
          <rect width="234" height="34" rx="17" fill={PALETTE.terracotta} />
          <text x="117" y="23" textAnchor="middle" fill={PALETTE.inkLight} fontSize="15" fontWeight="900">
            −2,6 milyon ha azalma
          </text>
        </g>
      </g>

      {/* Sağ Alt: İklim Değişikliği ve Üretim Düşüşü Tahmini (%15–%25) */}
      <g transform="translate(700, 416)">
        <rect
          width="524"
          height="206"
          rx="24"
          fill={isSecond ? '#F9ECE8' : PALETTE.surface}
          stroke={isSecond ? PALETTE.terracotta : PALETTE.borderDark}
          strokeWidth={isSecond ? 4 : 2.5}
        />
        {/* Termometre */}
        <g transform="translate(56, 36)">
          <rect x="10" y="0" width="22" height="104" rx="11" fill="#E3D2CD" stroke={PALETTE.ink} strokeWidth="2.5" />
          <rect
            x="15"
            y={lerp(56, 22, tHeat)}
            width="12"
            height={lerp(48, 82, tHeat)}
            rx="6"
            fill={PALETTE.terracotta}
          />
          <circle cx="21" cy="112" r="20" fill={PALETTE.terracotta} stroke={PALETTE.ink} strokeWidth="2.5" />
        </g>

        <text x="126" y="54" fill={PALETTE.ink} fontSize="22" fontWeight="900">
          İklim Değişikliği Etkisi
        </text>
        <text x="126" y="114" fill={PALETTE.terracotta} fontSize="48" fontWeight="900">
          %15 – %25
        </text>
        <foreignObject x="126" y="130" width="368" height="58">
          <div style={{ color: PALETTE.inkSoft, fontSize: '18px', fontWeight: 700, lineHeight: 1.3 }}>
            Türkiye’de tarımsal üretimde yaşanacağı tahmin edilen düşüş oranı.
          </div>
        </foreignObject>
      </g>
    </svg>
  );
}
