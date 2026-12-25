'use client';

import React from 'react';
import { cueStage, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CircBackdrop,
  DS_COLORS,
  DS_FONT,
  SceneHeader,
  ThinkBadge,
  r2,
} from './shared';

/** Sahne 10: Plazma */
export function Scene10Plazma(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const st = cueStage(props, [
    { phrase: 'Yaklaşık yüzde doksanı', fallbackProgress: 0.303 },
    { phrase: 'Çözünmüş besinler', fallbackProgress: 0.582 },
  ]);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Plazma">
      <CircBackdrop id="s10" accent={DS_COLORS.accentDark} secondary={DS_COLORS.poor} />
      <SceneHeader title="Plazma: Kanın Sıvı Kısmı" subtitle="Yaklaşık %90 su • Çözünmüş besin, atık ve bir kısım CO₂" accent={DS_COLORS.accentDark} />

      {/* Vessel flow */}
      <g transform="translate(88, 224)" fontFamily={DS_FONT}>
        <rect width="700" height="296" rx="34" fill="#FEF3C7" stroke={DS_COLORS.accentDark} strokeWidth="4" />
        {/* Faded background cells */}
        {[120, 320, 520, 620].map((x, i) => (
          <ellipse key={i} cx={r2((x + sceneTime * 45) % 680)} cy={100 + (i % 2) * 96} rx="34" ry="20" fill={DS_COLORS.rich} fillOpacity="0.25" />
        ))}
        {/* Dissolved nutrient/waste particles */}
        {Array.from({ length: 14 }).map((_, i) => {
          const px = (i * 58 + sceneTime * 90) % 650 + 25;
          const py = 50 + (i % 5) * 48;
          return <circle key={i} cx={r2(px)} cy={py} r="7" fill={i % 3 === 0 ? DS_COLORS.success : i % 3 === 1 ? DS_COLORS.poor : DS_COLORS.accentDark} />;
        })}
        <text x="350" y="346" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="800">
          Çözünmüş besinler, atıklar ve bir kısım karbondioksit plazmada taşınır
        </text>
      </g>

      {/* 90% water drop */}
      <g transform="translate(996, 372)" fontFamily={DS_FONT}>
        <path d="M0,-148 C70,-42 126,18 126,88 C126,158 70,198 0,198 C-70,198 -126,158 -126,88 C-126,18 -70,-42 0,-148 Z" fill="#FFFFFF" stroke={DS_COLORS.poor} strokeWidth="4" />
        <clipPath id="ds-drop-clip">
          <path d="M0,-148 C70,-42 126,18 126,88 C126,158 70,198 0,198 C-70,198 -126,158 -126,88 C-126,18 -70,-42 0,-148 Z" />
        </clipPath>
        <rect x="-130" y={st.stage >= 1 ? -110 : 60} width="260" height="320" fill={DS_COLORS.poor} fillOpacity="0.82" clipPath="url(#ds-drop-clip)" />
        <text x="0" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="54" fontWeight="900">
          %90
        </text>
        <text x="0" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="700">
          su (yaklaşık)
        </text>
      </g>
    </svg>
  );
}

/** Sahne 11: Alyuvar */
export function Scene11Alyuvar(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const carriesGas = hasReachedCue(props, 'Oksijenin ve karbondioksitin', 0.557);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Alyuvar">
      <CircBackdrop id="s11" accent={DS_COLORS.rich} />
      <SceneHeader title="Alyuvar: Taşıyıcı" subtitle="En kalabalık, çekirdeksiz, iki yüzü çukur kan hücresi" />

      {/* Background smaller RBCs */}
      {[[160, 260], [280, 500], [1080, 250], [1020, 520]].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx}, ${cy})`} opacity="0.45">
          <ellipse rx="56" ry="36" fill={DS_COLORS.rich} />
          <ellipse rx="24" ry="14" fill="#991B1B" fillOpacity="0.35" />
        </g>
      ))}

      {/* Hero RBC */}
      <g transform={`translate(490, ${r2(376 + Number(Math.sin(sceneTime * 2.2).toFixed(2)) * 8)})`} fontFamily={DS_FONT}>
        <ellipse cx="10" cy="24" rx="185" ry="118" fill="#0F172A" fillOpacity="0.14" />
        <ellipse rx="185" ry="118" fill={DS_COLORS.rich} stroke="#7F1D1D" strokeWidth="5" />
        <ellipse rx="84" ry="48" fill="#991B1B" fillOpacity="0.45" />
        <ellipse rx="60" ry="30" fill="#7F1D1D" fillOpacity="0.3" />
        {/* Attached gas dots */}
        {carriesGas ? (
          <g>
            <circle cx="-110" cy="-24" r="22" fill={DS_COLORS.poor} stroke="#FFFFFF" strokeWidth="3" />
            <text x="-110" y="-17" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">CO₂</text>
            <circle cx="112" cy="-24" r="22" fill={DS_COLORS.success} stroke="#FFFFFF" strokeWidth="3" />
            <text x="112" y="-17" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">O₂</text>
          </g>
        ) : null}
      </g>

      {/* Info cards */}
      <g transform="translate(768, 224)" fontFamily={DS_FONT}>
        <rect width="450" height="136" rx="22" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="3" />
        <text x="225" y="54" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="25" fontWeight="800">
          Kana kırmızı rengini verir
        </text>
        <text x="225" y="96" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="700">
          Sayıca en fazla olan hücredir
        </text>

        <g transform="translate(0, 168)">
          <rect width="450" height="148" rx="22" fill={DS_COLORS.card} stroke={DS_COLORS.borderSoft} strokeWidth="2.5" />
          <text x="225" y="52" textAnchor="middle" fill={DS_COLORS.ink} fontSize="23" fontWeight="800">
            O₂ ve CO₂ taşınması
          </text>
          <text x="225" y="92" textAnchor="middle" fill={DS_COLORS.body} fontSize="17" fontWeight="600">
            CO₂’nin bir kısmı da plazmada taşınır.
          </text>
          <text x="225" y="122" textAnchor="middle" fill={DS_COLORS.muted} fontSize="16" fontWeight="600">
            (Çekirdeksiz, iki yüzü çukur disk)
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Sahne 12: Akyuvar */
export function Scene12Akyuvar(props: PreviewSceneProps) {
  const st = cueStage(props, [
    { phrase: 'Belirgin çekirdeği', fallbackProgress: 0.093 },
    { phrase: 'Özellikle enfeksiyon', fallbackProgress: 0.605 },
  ]);

  const wbcX = lerp(340, 560, st.stage >= 1 ? 0.8 : 0);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Akyuvar">
      <CircBackdrop id="s12" accent={DS_COLORS.violet} secondary={DS_COLORS.poor} />
      <SceneHeader title="Akyuvar: Savunmacı" subtitle="Çekirdekli yapı • Özellikle enfeksiyonlarda artar" accent={DS_COLORS.violet} />

      {/* Main arena */}
      <g fontFamily={DS_FONT}>
        <rect x="88" y="186" width="1104" height="390" rx="28" fill={DS_COLORS.card} fillOpacity="0.96" stroke={DS_COLORS.borderSoft} strokeWidth="2.5" />

        {/* Hero WBC */}
        <g transform={`translate(${r2(wbcX)}, 382)`}>
          <circle r="98" fill={DS_COLORS.violetSoft} stroke={DS_COLORS.violet} strokeWidth="5" />
          <path d="M-24,-22 C-52,-12 -46,32 -12,38 C12,42 36,24 38,-6 C40,-34 -2,-36 -24,-22 Z" fill={DS_COLORS.violet} />
          <text y="6" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
            Çekirdek
          </text>
          <text y="132" textAnchor="middle" fill={DS_COLORS.violetDark} fontSize="22" fontWeight="800">
            Akyuvar
          </text>
        </g>

        {/* Microbe symbols */}
        <g transform="translate(650, 382)" opacity={st.stage >= 1 ? 0.35 : 1}>
          <circle r="28" fill="#10B981" stroke="#047857" strokeWidth="3" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line
              key={a}
              x1={r2(Number(Math.cos((a * Math.PI) / 180).toFixed(2)) * 28)}
              y1={r2(Number(Math.sin((a * Math.PI) / 180).toFixed(2)) * 28)}
              x2={r2(Number(Math.cos((a * Math.PI) / 180).toFixed(2)) * 40)}
              y2={r2(Number(Math.sin((a * Math.PI) / 180).toFixed(2)) * 40)}
              stroke="#047857"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
          <text y="66" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="800">
            Mikrop
          </text>
        </g>

        {/* Extra WBCs multiplying during infection */}
        {st.stage >= 2 ? (
          <g>
            {[[880, 300], [990, 420], [1080, 300]].map(([cx, cy], i) => (
              <g key={i} transform={`translate(${cx}, ${cy})`}>
                <circle r="48" fill={DS_COLORS.violetSoft} stroke={DS_COLORS.violet} strokeWidth="3.5" />
                <circle r="18" fill={DS_COLORS.violet} />
              </g>
            ))}
            <text x="985" y="518" textAnchor="middle" fill={DS_COLORS.violetDark} fontSize="20" fontWeight="800">
              Özellikle enfeksiyonlarda sayısı artar
            </text>
          </g>
        ) : (
          <g transform="translate(830, 300)">
            <rect width="310" height="160" rx="22" fill={DS_COLORS.violetSoft} stroke={DS_COLORS.violet} strokeWidth="2.5" />
            <text x="155" y="64" textAnchor="middle" fill={DS_COLORS.violetDark} fontSize="23" fontWeight="800">
              Görev: Savunma
            </text>
            <text x="155" y="106" textAnchor="middle" fill={DS_COLORS.ink} fontSize="18" fontWeight="600">
              Mikropları sarar ve etkisizleştirir
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

/** Sahne 13: Kan pulcukları ve görev paylaşımı */
export function Scene13KanPulcuklari(props: PreviewSceneProps) {
  const showPlatelet = hasReachedCue(props, 'Hücre parçaları', 0.548);
  const showWbc = hasReachedCue(props, 'Akyuvarlar ise', 0.862);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kan pulcukları ve görev paylaşımı">
      <CircBackdrop id="s13" accent={DS_COLORS.accentDark} secondary={DS_COLORS.violet} />
      <SceneHeader title="Kan Pulcukları ve Görev Paylaşımı" subtitle="Kanamayı kim durdurur, mikrobu kim durdurur?" accent={DS_COLORS.accentDark} />

      {/* Vessel cross-section */}
      <g transform="translate(88, 198)" fontFamily={DS_FONT}>
        <rect width="1104" height="250" rx="28" fill="#FEE2E2" stroke={DS_COLORS.rich} strokeWidth="4" />
        {/* Top wall with small gap */}
        <rect x="0" y="0" width="490" height="26" fill={DS_COLORS.richDark} />
        <rect x="614" y="0" width="490" height="26" fill={DS_COLORS.richDark} />

        {/* Platelet plug */}
        {showPlatelet ? (
          <g>
            {[510, 536, 560, 584, 524, 550, 574].map((px, i) => (
              <circle key={i} cx={px} cy={18 + (i % 2) * 16} r="13" fill={DS_COLORS.accent} stroke={DS_COLORS.accentDark} strokeWidth="2.5" />
            ))}
            <text x="552" y="88" textAnchor="middle" fill={DS_COLORS.accentDark} fontSize="20" fontWeight="800">
              Pıhtı tıkacı
            </text>
          </g>
        ) : (
          <text x="552" y="64" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="20" fontWeight="800">
            Küçük zedelenme
          </text>
        )}

        {/* WBC moving toward microbes */}
        {showWbc ? (
          <g transform="translate(860, 128)">
            <circle r="44" fill={DS_COLORS.violetSoft} stroke={DS_COLORS.violet} strokeWidth="4" />
            <circle r="16" fill={DS_COLORS.violet} />
            <text x="0" y="74" textAnchor="middle" fill={DS_COLORS.violetDark} fontSize="18" fontWeight="800">
              Akyuvar → savunma
            </text>
          </g>
        ) : null}
      </g>

      {/* Bottom 2 comparison cards */}
      <g transform="translate(88, 480)" fontFamily={DS_FONT}>
        <rect width="530" height="114" rx="22" fill={DS_COLORS.accentSoft} stroke={DS_COLORS.accentDark} strokeWidth="3" />
        <text x="265" y="46" textAnchor="middle" fill={DS_COLORS.accentDark} fontSize="24" fontWeight="800">
          Kan Pulcuğu
        </text>
        <text x="265" y="84" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="700">
          {showPlatelet ? 'Pıhtı oluşturur, kanamayı durdurur' : '?'}
        </text>

        <g transform="translate(574, 0)">
          <rect width="530" height="114" rx="22" fill={DS_COLORS.violetSoft} stroke={DS_COLORS.violet} strokeWidth="3" />
          <text x="265" y="46" textAnchor="middle" fill={DS_COLORS.violetDark} fontSize="24" fontWeight="800">
            Akyuvar
          </text>
          <text x="265" y="84" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="700">
            {showWbc ? 'Mikroplarla savaşır (savunma)' : '?'}
          </text>
        </g>
      </g>

      {!showPlatelet ? <ThinkBadge x={640} y={626} /> : null}
    </svg>
  );
}
