'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { PALETTE } from '../data';
import { easeOutCubic, segProgress } from '../sceneUtils';

interface SceneProps {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}

type SubSceneProps = Omit<SceneProps, 'cue'>;

export function Chapter4Scenes({ cue, progress, frame }: SceneProps) {
  switch (cue) {
    case 'ch4-colors':
      return <WaterFootprintColorsScene progress={progress} frame={frame} />;
    case 'ch4-turkey':
      return <TurkeyWaterStatsScene progress={progress} />;
    case 'ch4-hidden':
      return <HiddenWaterScene progress={progress} frame={frame} />;
    default:
      return <WaterFootprintColorsScene progress={progress} frame={frame} />;
  }
}

function SceneHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <g transform="translate(64, 42)">
      <rect width={Math.max(175, eyebrow.length * 10 + 30)} height="30" rx="15" fill={PALETTE.blueWater} />
      <text
        x={Math.max(175, eyebrow.length * 10 + 30) / 2}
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
 * ch4-colors: Mavi su (yüzey/yer altı), Yeşil su (topraktaki yağmur), Gri su (kirlenen suyun temizlenmesi)
 */
function WaterFootprintColorsScene({ frame }: SubSceneProps) {
  const isSecond = frame.sentence?.id === 'ch4-col-2';
  const dropY = (frame.sentenceTimeSec * 70) % 70;

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tu-ch4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor={PALETTE.bgBottom} />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-ch4-bg)" />

      <SceneHeader
        eyebrow="BÖLÜM 04 • SU AYAK İZİ"
        title="Mavi, Yeşil ve Gri Su Bileşenleri"
      />

      {/* 3 Katmanlı Doğal Su Kesiti */}
      <g transform="translate(64, 152)">
        {/* 1. MAVİ SU */}
        <g transform="translate(0, 0)">
          <rect width="368" height="496" rx="24" fill={PALETTE.surface} stroke={PALETTE.blueWater} strokeWidth={isSecond ? 4 : 3} />
          {/* Gökyüzü + Dağ + Nehir + Yer altı akiferi */}
          <rect x="20" y="20" width="328" height="232" rx="16" fill="#DCEEFA" />
          {/* Nehir */}
          <path d="M 20 142 Q 110 124 184 148 T 348 136 V 190 H 20 Z" fill={PALETTE.blueWater} />
          {/* Yer altı toprak ve akifer */}
          <rect x="20" y="182" width="328" height="70" fill={PALETTE.soil} />
          <path d="M 20 212 Q 140 202 240 218 T 348 208 V 252 H 20 Z" fill={PALETTE.blueWaterLight} />
          {/* Dalga vurgusu */}
          <line x1="60" y1="158" x2="132" y2="158" stroke="#DDF0FB" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="210" y1="164" x2="290" y2="164" stroke="#DDF0FB" strokeWidth="3.5" strokeLinecap="round" />

          <rect x="24" y="276" width="142" height="36" rx="18" fill={PALETTE.blueWater} />
          <text x="95" y="300" textAnchor="middle" fill={PALETTE.inkLight} fontSize="16" fontWeight="900">
            MAVİ SU
          </text>
          <text x="24" y="350" fill={PALETTE.ink} fontSize="22" fontWeight="900">
            Yüzey &amp; Yer Altı
          </text>
          <foreignObject x="24" y="366" width="320" height="104">
            <div style={{ color: PALETTE.inkSoft, fontSize: '18px', fontWeight: 700, lineHeight: 1.4 }}>
              Akarsu, göl ve yer altı tatlı su kaynaklarından çekilip tüketilen su miktarıdır.
            </div>
          </foreignObject>
        </g>

        {/* 2. YEŞİL SU */}
        <g transform="translate(392, 0)">
          <rect width="368" height="496" rx="24" fill={PALETTE.surface} stroke={PALETTE.greenWater} strokeWidth={isSecond ? 4 : 3} />
          <rect x="20" y="20" width="328" height="232" rx="16" fill="#DFECE3" />
          {/* Bulut */}
          <g fill="#B8C9C0">
            <circle cx="120" cy="64" r="24" />
            <circle cx="154" cy="56" r="30" />
            <circle cx="192" cy="64" r="24" />
            <rect x="116" y="64" width="76" height="24" rx="10" />
          </g>
          {/* Düşen yağmur damlaları */}
          {[126, 158, 190].map((dx, i) => (
            <path
              key={dx}
              d={`M ${dx} ${96 + ((dropY + i * 24) % 72)} l -4 11 h 8 z`}
              fill={PALETTE.greenWater}
            />
          ))}
          {/* Toprak + bitki */}
          <rect x="20" y="182" width="328" height="70" fill={PALETTE.soil} />
          <rect x="20" y="176" width="328" height="16" fill={PALETTE.greenWater} />
          {/* Köklerde biriken yağmur */}
          <path d="M 184 176 V 132" stroke={PALETTE.green} strokeWidth="5" strokeLinecap="round" />
          <path d="M 184 152 C 148 148, 146 120, 178 118" fill={PALETTE.greenLight} />
          <path d="M 184 146 C 220 142, 222 114, 190 112" fill={PALETTE.green} />
          <ellipse cx="184" cy="216" rx="76" ry="18" fill={PALETTE.greenWater} fillOpacity="0.45" />

          <rect x="24" y="276" width="142" height="36" rx="18" fill={PALETTE.greenWater} />
          <text x="95" y="300" textAnchor="middle" fill={PALETTE.inkLight} fontSize="16" fontWeight="900">
            YEŞİL SU
          </text>
          <text x="24" y="350" fill={PALETTE.ink} fontSize="22" fontWeight="900">
            Yağmur Suyu
          </text>
          <foreignObject x="24" y="366" width="320" height="104">
            <div style={{ color: PALETTE.inkSoft, fontSize: '18px', fontWeight: 700, lineHeight: 1.4 }}>
              Toprakta biriken ve bitkiler tarafından doğrudan kullanılan yağmur suyudur.
            </div>
          </foreignObject>
        </g>

        {/* 3. GRİ SU */}
        <g transform="translate(784, 0)">
          <rect width="368" height="496" rx="24" fill={PALETTE.surface} stroke={PALETTE.greyWater} strokeWidth={isSecond ? 4 : 3} />
          <rect x="20" y="20" width="328" height="232" rx="16" fill="#E1E8EB" />
          {/* Kirlilik -> Arıtma / Seyreltme */}
          <rect x="52" y="96" width="96" height="114" rx="12" fill="#9AAAB0" stroke={PALETTE.ink} strokeWidth="2.5" />
          <rect x="220" y="96" width="96" height="114" rx="12" fill={PALETTE.blueWaterLight} stroke={PALETTE.ink} strokeWidth="2.5" />
          <path d="M 148 152 H 212" stroke={PALETTE.greyWater} strokeWidth="8" strokeLinecap="round" />
          <polygon points="204,138 224,152 204,166" fill={PALETTE.greyWater} />
          <text x="100" y="158" textAnchor="middle" fill={PALETTE.ink} fontSize="13" fontWeight="900">
            Kirli Su
          </text>
          <text x="268" y="158" textAnchor="middle" fill={PALETTE.ink} fontSize="13" fontWeight="900">
            Temizlenen
          </text>

          <rect x="24" y="276" width="126" height="36" rx="18" fill={PALETTE.greyWater} />
          <text x="87" y="300" textAnchor="middle" fill={PALETTE.inkLight} fontSize="16" fontWeight="900">
            GRİ SU
          </text>
          <text x="24" y="350" fill={PALETTE.ink} fontSize="22" fontWeight="900">
            Temizleme Suyu
          </text>
          <foreignObject x="24" y="366" width="320" height="104">
            <div style={{ color: PALETTE.inkSoft, fontSize: '18px', fontWeight: 700, lineHeight: 1.4 }}>
              Üretim sırasında kirlenen suyun temizlenmesi için gereken su miktarıdır.
            </div>
          </foreignObject>
        </g>
      </g>
    </svg>
  );
}

/**
 * ch4-turkey: Türkiye su ayak izi %89 tarım -> %92 bitkisel -> %66 yeşil su
 */
function TurkeyWaterStatsScene({ progress }: { progress: number }) {
  const t = easeOutCubic(segProgress(progress, 0.05, 0.85));
  const r = 92;
  const circ = 2 * Math.PI * r;

  const rings = [
    {
      pct: 89,
      title: 'Toplamda Tarım Payı',
      detail: 'Türkiye’de toplam su ayak izinin %89’u tarımsal faaliyetlerden kaynaklanır.',
      color: PALETTE.blueWater,
      bg: PALETTE.blueWaterPale,
    },
    {
      pct: 92,
      title: 'Bitkisel Üretim Payı',
      detail: 'Tarımsal su ayak izinin %92’sini bitkisel üretim oluşturur.',
      color: PALETTE.green,
      bg: PALETTE.greenPale,
    },
    {
      pct: 66,
      title: 'Yeşil Su Payı',
      detail: 'Bu kullanımın %66’sı yeşil su (yağmur suyu) kategorisindedir.',
      color: PALETTE.greenWater,
      bg: PALETTE.greenWaterPale,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tu-ch4-tr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor={PALETTE.bgBottom} />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-ch4-tr-bg)" />

      <SceneHeader
        eyebrow="BÖLÜM 04 • TÜRKİYE VERİLERİ"
        title="Türkiye’de Tarımsal Su Ayak İzi Dağılımı"
      />

      {/* 3 Büyük Halka Grafik + Bağlantı Akışı */}
      <g transform="translate(64, 168)">
        {rings.map((ring, idx) => {
          const x = idx * 392;
          const dash = circ * (ring.pct / 100) * t;
          return (
            <g key={ring.title} transform={`translate(${x}, 0)`}>
              <rect width="368" height="466" rx="26" fill={PALETTE.surface} stroke={ring.color} strokeWidth="3.5" />
              <g transform="translate(184, 162)">
                <circle r={r} fill="none" stroke={ring.bg} strokeWidth="26" />
                <circle
                  r={r}
                  fill="none"
                  stroke={ring.color}
                  strokeWidth="26"
                  strokeLinecap="round"
                  strokeDasharray={`${dash} ${circ}`}
                  transform="rotate(-90)"
                />
                <text y="14" textAnchor="middle" fill={PALETTE.ink} fontSize="48" fontWeight="900">
                  %{ring.pct}
                </text>
              </g>
              <text x="184" y="318" textAnchor="middle" fill={PALETTE.ink} fontSize="24" fontWeight="900">
                {ring.title}
              </text>
              <foreignObject x="28" y="338" width="312" height="96">
                <div
                  style={{
                    color: PALETTE.inkSoft,
                    fontSize: '18px',
                    fontWeight: 700,
                    lineHeight: 1.38,
                    textAlign: 'center',
                  }}
                >
                  {ring.detail}
                </div>
              </foreignObject>
              {/* Ok (1->2->3) */}
              {idx < 2 && (
                <g transform="translate(366, 152)">
                  <polygon points="0,-14 26,0 0,14" fill={PALETTE.ink} />
                </g>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/**
 * ch4-hidden: Dolaylı (görünmeyen) su tüketimi — Orantılı su silindirleri
 * 1 kg et = 15.000 L, 1 pamuklu tişört = 2.500 L, 1 kg şeker = 1.500 L
 */
function HiddenWaterScene({ progress, frame }: SubSceneProps) {
  const isSecond = frame.sentence?.id === 'ch4-hid-2';
  const tBars = easeOutCubic(segProgress(progress, 0.05, 0.75));
  const maxBarH = 290;

  const items = [
    {
      label: '1 kg Şeker',
      liters: '1.500 L',
      h: maxBarH * (1500 / 15000) * (isSecond ? 1 : tBars),
      color: PALETTE.greenWater,
      icon: (
        <g transform="translate(0, 0)">
          <rect x="-18" y="-12" width="22" height="22" rx="4" fill="#F8FAFC" stroke={PALETTE.ink} strokeWidth="2.5" />
          <rect x="0" y="-2" width="22" height="22" rx="4" fill="#EAEFEF" stroke={PALETTE.ink} strokeWidth="2.5" />
        </g>
      ),
    },
    {
      label: '1 Pamuklu Tişört',
      liters: '2.500 L',
      h: maxBarH * (2500 / 15000) * (isSecond ? 1 : tBars),
      color: PALETTE.amber,
      icon: (
        <path
          d="M -18 -20 L -8 -24 H 8 L 18 -20 L 32 -6 L 22 6 L 14 -2 V 26 H -14 V -2 L -22 6 L -32 -6 Z"
          fill={PALETTE.amberLight}
          stroke={PALETTE.ink}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      ),
    },
    {
      label: '1 kg Et',
      liters: '15.000 L',
      h: maxBarH * (isSecond ? easeOutCubic(segProgress(progress, 0.05, 0.7)) : 0.65),
      color: PALETTE.terracotta,
      icon: (
        <g>
          <ellipse cx="0" cy="0" rx="28" ry="18" fill={PALETTE.terracotta} stroke={PALETTE.ink} strokeWidth="2.5" />
          <ellipse cx="-6" cy="-2" rx="10" ry="6" fill="#F6DDD8" />
          <circle cx="-6" cy="-2" r="3" fill={PALETTE.terracotta} />
        </g>
      ),
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tu-ch4-hid-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor={PALETTE.bgBottom} />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-ch4-hid-bg)" />

      <SceneHeader
        eyebrow="BÖLÜM 04 • DOLAYLI SU TÜKETİMİ"
        title="Ürünlerin Arkasındaki Görünmeyen Su"
      />

      <g transform="translate(86, 148)">
        <rect width="1108" height="516" rx="28" fill={PALETTE.surface} stroke={PALETTE.borderDark} strokeWidth="2.5" />
        {/* Referans çizgileri */}
        <line x1="80" y1="406" x2="1028" y2="406" stroke={PALETTE.ink} strokeWidth="3.5" strokeLinecap="round" />

        {items.map((item, idx) => {
          const cx = 240 + idx * 314;
          const barW = 148;
          const barH = Math.max(24, item.h);
          const barTop = 406 - barH;
          return (
            <g key={item.label} transform={`translate(${cx}, 0)`}>
              {/* Silindir gövde */}
              <rect
                x={-barW / 2}
                y={barTop}
                width={barW}
                height={barH}
                rx="14"
                fill={PALETTE.blueWater}
                stroke={PALETTE.ink}
                strokeWidth="3"
              />
              {/* Su yüzeyi elipsi */}
              <ellipse cx="0" cy={barTop + 4} rx={barW / 2 - 2} ry="10" fill={PALETTE.blueWaterLight} />
              {/* Miktar rozeti */}
              <g transform={`translate(0, ${Math.min(barTop - 32, 336)})`}>
                <rect x="-78" y="-22" width="156" height="40" rx="20" fill={item.color} />
                <text y="6" textAnchor="middle" fill={PALETTE.inkLight} fontSize="22" fontWeight="900">
                  {item.liters}
                </text>
              </g>

              {/* Alt nesne simgesi + etiket */}
              <g transform="translate(0, 446)">{item.icon}</g>
              <text x="0" y="492" textAnchor="middle" fill={PALETTE.ink} fontSize="20" fontWeight="900">
                {item.label}
              </text>
            </g>
          );
        })}

        {/* Sağ üst kıyas notu */}
        <g transform="translate(86, 36)">
          <rect width="380" height="58" rx="16" fill={PALETTE.terracottaPale} stroke={PALETTE.terracotta} strokeWidth="2.5" />
          <text x="190" y="36" textAnchor="middle" fill={PALETTE.terracotta} fontSize="19" fontWeight="900">
            1 kg et = 10 × (1 kg şeker) su tüketir
          </text>
        </g>
      </g>
    </svg>
  );
}
