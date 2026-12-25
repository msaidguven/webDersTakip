'use client';

import React from 'react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { r2 as round2, WEATHER_COLORS, WEATHER_FONT, WeatherBackground, WeatherSceneHeader } from './shared';

/** Sahne 5: Hava sıcaklığı, doğru ölçüm ve açılış olayının çözümü */
export function WeatherScene05Temperature(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showRight = hasReachedCue(props, 'ahşap bir kutu', 0.56);
  const showHeight = hasReachedCue(props, 'bir buçuk ila iki metre', 0.45);
  const vibe = round2(Math.sin(props.sceneTime * 5) * 4);

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Hava sıcaklığı ve doğru ölçüm koşulları"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.amber} idSuffix="s5" />
      <WeatherSceneHeader
        title="Hava Sıcaklığı ve Doğru Ölçüm"
        subtitle="Ortalama kinetik enerjinin ölçüsü (°C)"
        accent={WEATHER_COLORS.amberDark}
        thumbnail={thumbnail}
      />

      {/* Sol: Hatalı ölçüm */}
      <g transform="translate(88, 152)">
        <rect width="510" height="390" rx="24" fill={WEATHER_COLORS.redSoft} stroke={WEATHER_COLORS.red} strokeWidth="3" />
        <rect x="24" y="22" width="236" height="38" rx="12" fill={WEATHER_COLORS.red} />
        <text x="142" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">
          ✕ Doğrudan Güneş Altında
        </text>

        <circle cx="110" cy="138" r="36" fill="#F59E0B" />
        <line x1="150" y1="150" x2="236" y2="196" stroke="#D97706" strokeWidth="5" strokeDasharray="10 8" />

        {/* Hatalı termometre */}
        <g transform="translate(230, 128)">
          <rect width="68" height="168" rx="14" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
          <rect x="26" y="24" width="16" height="106" rx="8" fill="#E2E8F0" />
          <rect x="29" y="34" width="10" height="96" rx="5" fill={WEATHER_COLORS.red} />
          <circle cx="34" cy="138" r="15" fill={WEATHER_COLORS.red} />
        </g>

        <text x="255" y="348" textAnchor="middle" fill={WEATHER_COLORS.redDark} fontSize="20" fontWeight="800">
          Güneş camı ısıtır → 24 °C (yanıltıcı)
        </text>
      </g>

      {/* Sağ: Doğru ölçüm (ahşap siperlik kutusu) */}
      <g transform="translate(682, 152)">
        <rect
          width="510"
          height="390"
          rx="24"
          fill={WEATHER_COLORS.tealSoft}
          stroke={showRight ? WEATHER_COLORS.teal : WEATHER_COLORS.cardBorder}
          strokeWidth="3"
        />
        <rect x="24" y="22" width="236" height="38" rx="12" fill={WEATHER_COLORS.teal} />
        <text x="142" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">
          ✓ Gölgeli Ahşap Siperlik
        </text>

        {/* Panjurlu kutu */}
        <g transform="translate(178, 108)">
          <polygon points="-24,18 92,-16 208,18" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
          <rect x="0" y="18" width="184" height="126" rx="8" fill="#FFFFFF" stroke="#475569" strokeWidth="3" />
          {[38, 60, 82, 104, 126].map((y) => (
            <line key={y} x1="16" y1={y} x2="168" y2={y} stroke="#94A3B8" strokeWidth="3" />
          ))}
          {/* Standart ayak */}
          <line x1="92" y1="144" x2="92" y2="206" stroke="#64748B" strokeWidth="10" strokeLinecap="round" />
          <line x1="48" y1="206" x2="136" y2="206" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* 1,5 - 2 m ölçü çizgisi */}
        {showHeight && (
          <g transform="translate(122, 224)">
            <line x1="0" y1="-22" x2="0" y2="88" stroke={WEATHER_COLORS.tealDark} strokeWidth="3" strokeDasharray="6 5" />
            <text x="-14" y="40" textAnchor="end" fill={WEATHER_COLORS.tealDark} fontSize="18" fontWeight="900">
              1,5–2 m
            </text>
          </g>
        )}

        {/* Küçük kinetik enerji göstergesi */}
        <g transform="translate(426, 130)">
          <circle r="30" fill={WEATHER_COLORS.blueSoft} stroke={WEATHER_COLORS.blue} strokeWidth="2" />
          <circle cx={-8 + vibe} cy={-6} r="5" fill={WEATHER_COLORS.blueDark} />
          <circle cx={8 - vibe} cy={6} r="5" fill={WEATHER_COLORS.blueDark} />
          <circle cx={0} cy={-10 + vibe * 0.6} r="4" fill={WEATHER_COLORS.indigo} />
        </g>

        <text x="255" y="348" textAnchor="middle" fill={WEATHER_COLORS.tealDark} fontSize="20" fontWeight="800">
          Hava girişine açık, gölgede ölçüm
        </text>
      </g>
    </svg>
  );
}

/** Sahne 6: Hava basıncı (1013 mb) ve Rüzgâr (YB -> AB + Anemometre) */
export function WeatherScene06PressureWind(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showWind = hasReachedCue(props, 'yüksek basınç alanından', 0.52);
  const dialProgress = easeOutCubic(cueProgress(props, 'bin on üç milibar', 0.16, 0.42, 1.3));
  const needleAngle = lerp(-115, 0, dialProgress);
  const spinDeg = round2((props.sceneTime * 150) % 360);

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Hava basıncı ve rüzgâr oluşumu"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.indigo} idSuffix="s6" />
      <WeatherSceneHeader
        title="Hava Basıncı ve Rüzgâr"
        subtitle={showWind ? 'Yüksek basınçtan alçak basınca yatay hava hareketi' : 'Barometre ile milibar (mb) ölçümü'}
        accent={WEATHER_COLORS.indigoDark}
        thumbnail={thumbnail}
      />

      {!showWind ? (
        /* Adım 1: Barometre kadranı ve standart değerler */
        <g transform="translate(640, 360)">
          <circle r="172" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.indigo} strokeWidth="6" />
          <circle r="150" fill={WEATHER_COLORS.indigoSoft} stroke="#93C5FD" strokeWidth="2" />
          <text y="-78" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="18" fontWeight="800">
            BAROMETRE (mb)
          </text>
          <g transform={`rotate(${round2(needleAngle)})`}>
            <line x1="0" y1="16" x2="0" y2="-112" stroke={WEATHER_COLORS.red} strokeWidth="6" strokeLinecap="round" />
          </g>
          <circle r="12" fill={WEATHER_COLORS.ink} />
          <rect x="-92" y="42" width="184" height="52" rx="14" fill={WEATHER_COLORS.ink} />
          <text y="76" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900">
            1013 mb
          </text>

          <g transform="translate(0, 224)">
            <rect x="-320" y="-28" width="640" height="56" rx="16" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.indigo} strokeWidth="2.5" />
            <text y="8" textAnchor="middle" fill={WEATHER_COLORS.indigoDark} fontSize="20" fontWeight="800">
              Standart: 45° enlem · Deniz seviyesi · 15 °C
            </text>
          </g>
        </g>
      ) : (
        /* Adım 2: YB -> AB akış okları + Anemometre */
        <g transform="translate(88, 176)">
          {/* Yüksek Basınç */}
          <rect x="0" y="34" width="286" height="270" rx="24" fill={WEATHER_COLORS.blueSoft} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
          <text x="143" y="128" textAnchor="middle" fill={WEATHER_COLORS.blueDark} fontSize="54" fontWeight="900">
            YB
          </text>
          <text x="143" y="176" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="24" fontWeight="800">
            Yüksek Basınç
          </text>
          <text x="143" y="216" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="600">
            Rüzgâr buradan çıkar
          </text>

          {/* Alçak Basınç */}
          <rect x="818" y="34" width="286" height="270" rx="24" fill={WEATHER_COLORS.amberSoft} stroke={WEATHER_COLORS.amber} strokeWidth="3" />
          <text x="961" y="128" textAnchor="middle" fill={WEATHER_COLORS.amberDark} fontSize="54" fontWeight="900">
            AB
          </text>
          <text x="961" y="176" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="24" fontWeight="800">
            Alçak Basınç
          </text>
          <text x="961" y="216" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="18" fontWeight="600">
            Rüzgâr buraya akar
          </text>

          {/* Akış okları */}
          <g stroke={WEATHER_COLORS.indigo} strokeWidth="7" strokeLinecap="round" fill="none">
            <line x1="316" y1="120" x2="788" y2="120" strokeDasharray="24 14" strokeDashoffset={round2(-(props.sceneTime * 90) % 38)} />
            <polyline points="764,100 792,120 764,140" />
            <line x1="316" y1="220" x2="788" y2="220" strokeDasharray="24 14" strokeDashoffset={round2(-(props.sceneTime * 90) % 38)} />
            <polyline points="764,200 792,220 764,240" />
          </g>

          {/* Dönen Anemometre */}
          <g transform="translate(552, 170)">
            <rect x="-8" y="0" width="16" height="190" rx="6" fill="#475569" />
            <g transform={`rotate(${spinDeg})`}>
              <line x1="-54" y1="0" x2="54" y2="0" stroke={WEATHER_COLORS.ink} strokeWidth="5" />
              <line x1="0" y1="-54" x2="0" y2="54" stroke={WEATHER_COLORS.ink} strokeWidth="5" />
              <circle cx="-54" cy="0" r="14" fill={WEATHER_COLORS.teal} />
              <circle cx="54" cy="0" r="14" fill={WEATHER_COLORS.teal} />
              <circle cx="0" cy="-54" r="14" fill={WEATHER_COLORS.blue} />
              <circle cx="0" cy="54" r="14" fill={WEATHER_COLORS.blue} />
            </g>
            <rect x="-132" y="198" width="264" height="44" rx="14" fill={WEATHER_COLORS.ink} />
            <text y="226" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
              Rüzgâr hızı: Anemometre
            </text>
          </g>
        </g>
      )}
    </svg>
  );
}

/** Sahne 7: Nem, Plüviyometre ve Rüzgâr Gözlem Etkinliği */
export function WeatherScene07HumidityRain(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showObservation = hasReachedCue(props, 'çevreyi gözlemle', 0.45);
  const rainFill = easeOutCubic(cueProgress(props, 'plüviyometreyle', 0.2, 0.42, 1.3));
  const showWind1 = hasReachedCue(props, 'saçlar dağılıyorsa', 0.56);
  const showWind2 = hasReachedCue(props, 'toz ve kâğıt', 0.72);
  const showWind3 = hasReachedCue(props, 'şemsiye tutmak', 0.86);

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Nem, yağış ölçümü ve rüzgâr gözlemi"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.teal} idSuffix="s7" />
      <WeatherSceneHeader
        title="Nem, Yağış ve Rüzgâr Gözlemi"
        subtitle={showObservation ? 'Çevresel ipuçlarıyla yaklaşık rüzgâr hızı' : 'Higrometre ve Plüviyometre'}
        accent={WEATHER_COLORS.tealDark}
        thumbnail={thumbnail}
      />

      {!showObservation ? (
        <g transform="translate(110, 166)">
          {/* Higrometre */}
          <g transform="translate(0, 0)">
            <rect width="480" height="360" rx="24" fill={WEATHER_COLORS.blueSoft} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
            <text x="240" y="64" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="26" fontWeight="900">
              HİGROMETRE
            </text>
            <circle cx="240" cy="182" r="76" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.blue} strokeWidth="5" />
            <text x="240" y="196" textAnchor="middle" fill={WEATHER_COLORS.blueDark} fontSize="34" fontWeight="900">
              %64
            </text>
            <text x="240" y="302" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="19" fontWeight="700">
              Nem → Hissedilen sıcaklığı etkiler
            </text>
          </g>

          {/* Plüviyometre */}
          <g transform="translate(580, 0)">
            <rect width="480" height="360" rx="24" fill={WEATHER_COLORS.tealSoft} stroke={WEATHER_COLORS.teal} strokeWidth="3" />
            <text x="240" y="64" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="26" fontWeight="900">
              PLÜVİYOMETRE
            </text>
            <rect x="176" y="102" width="128" height="156" rx="14" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.teal} strokeWidth="4" />
            <rect
              x="182"
              y={254 - 110 * Math.max(0.2, rainFill)}
              width="116"
              height={110 * Math.max(0.2, rainFill)}
              rx="10"
              fill={WEATHER_COLORS.blue}
              opacity="0.72"
            />
            {[136, 168, 200, 232].map((y) => (
              <line key={y} x1="184" y1={y} x2="210" y2={y} stroke={WEATHER_COLORS.ink} strokeWidth="2.5" />
            ))}
            <text x="240" y="302" textAnchor="middle" fill={WEATHER_COLORS.body} fontSize="19" fontWeight="700">
              Yağış miktarı → milimetre (mm)
            </text>
          </g>
        </g>
      ) : (
        /* Adım 2: 3 rüzgâr gözlem eşiği (yaklaşık gözlem olduğu açıkça belirtilir) */
        <g transform="translate(76, 176)">
          <g transform="translate(0, 0)">
            <rect width="352" height="320" rx="24" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
            <text x="176" y="64" textAnchor="middle" fill={WEATHER_COLORS.blueDark} fontSize="28" fontWeight="900">
              ~4 m/sn
            </text>
            <circle cx="176" cy="144" r="32" fill={WEATHER_COLORS.ink} />
            <path d="M196,120 Q230,114 252,130" stroke={WEATHER_COLORS.blue} strokeWidth="5" fill="none" strokeLinecap="round" />
            <text x="176" y="238" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="22" fontWeight="800">
              {showWind1 ? 'Saçlar dağılır' : 'Gözlem 1'}
            </text>
            <text x="176" y="274" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="16" fontWeight="600">
              Hafif esinti
            </text>
          </g>

          <g transform="translate(388, 0)">
            <rect width="352" height="320" rx="24" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.amber} strokeWidth="3" />
            <text x="176" y="64" textAnchor="middle" fill={WEATHER_COLORS.amberDark} fontSize="28" fontWeight="900">
              6–8 m/sn
            </text>
            <rect x="126" y="128" width="38" height="28" rx="4" fill={WEATHER_COLORS.amberSoft} stroke={WEATHER_COLORS.amber} strokeWidth="3" transform="rotate(-14 145 142)" />
            <rect x="184" y="114" width="34" height="24" rx="4" fill={WEATHER_COLORS.amberSoft} stroke={WEATHER_COLORS.amber} strokeWidth="3" transform="rotate(18 201 126)" />
            <text x="176" y="238" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="22" fontWeight="800">
              {showWind2 ? 'Toz ve kâğıt uçar' : 'Gözlem 2'}
            </text>
            <text x="176" y="274" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="16" fontWeight="600">
              Orta şiddet
            </text>
          </g>

          <g transform="translate(776, 0)">
            <rect width="352" height="320" rx="24" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.red} strokeWidth="3" />
            <text x="176" y="64" textAnchor="middle" fill={WEATHER_COLORS.redDark} fontSize="28" fontWeight="900">
              11–14 m/sn
            </text>
            <path d="M120,148 Q176,88 232,148 Z" fill={WEATHER_COLORS.red} opacity="0.88" transform="rotate(-18 176 140)" />
            <line x1="176" y1="142" x2="176" y2="196" stroke={WEATHER_COLORS.ink} strokeWidth="5" strokeLinecap="round" />
            <text x="176" y="238" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="22" fontWeight="800">
              {showWind3 ? 'Şemsiye zorlaşır' : 'Gözlem 3'}
            </text>
            <text x="176" y="274" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="16" fontWeight="600">
              Kuvvetli rüzgâr
            </text>
          </g>

          <text x="564" y="366" textAnchor="middle" fill={WEATHER_COLORS.muted} fontSize="16" fontWeight="700">
            Yaklaşık günlük gözlem göstergeleridir; kesin ölçüm anemometreyle yapılır.
          </text>
        </g>
      )}
    </svg>
  );
}
