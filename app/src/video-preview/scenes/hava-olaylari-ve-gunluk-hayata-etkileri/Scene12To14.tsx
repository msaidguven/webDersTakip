'use client';

import React from 'react';
import { cueStage, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { WEATHER_COLORS, WEATHER_FONT, WeatherBackground, WeatherSceneHeader } from './shared';

/** Sahne 12: Kısa Konu Özeti — Her adımda tek kart (3 adım) */
export function WeatherScene12Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'sıcaklığı termometre', fallbackProgress: 0.34 },
    { phrase: 'son olarak', fallbackProgress: 0.68 },
  ]);

  const cards = [
    {
      label: '1 / 3 · Bilim ve Katman',
      accent: WEATHER_COLORS.blue,
      soft: WEATHER_COLORS.blueSoft,
      items: [
        'Hava Olayları: kısa süreli atmosfer koşulları',
        'Meteoroloji (anlık) · Klimatoloji (uzun süreli)',
        'Troposfer: tüm hava olaylarının katmanı',
      ],
    },
    {
      label: '2 / 3 · Ölçüm Araçları',
      accent: WEATHER_COLORS.teal,
      soft: WEATHER_COLORS.tealSoft,
      items: [
        'Sıcaklık → Termometre · Basınç → Barometre',
        'Rüzgâr hızı → Anemometre · Nem → Higrometre',
        'Rüzgâr yüksek basınçtan alçak basınca eser',
      ],
    },
    {
      label: '3 / 3 · Risk ve Tahmin',
      accent: WEATHER_COLORS.amber,
      soft: WEATHER_COLORS.amberSoft,
      items: [
        'Aşırı hava olayları yaşamı ve tarımı zorlaştırır',
        'Resmî tahminleri ve uyarıları MGM sunar',
        'Halk meteorolojisi geleneksel gözleme dayanır',
      ],
    },
  ];

  const active = cards[Math.min(stage, cards.length - 1)];

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Kısa konu özeti"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={active.accent} idSuffix="s12" />
      <WeatherSceneHeader
        title="Kısa Konu Özeti"
        subtitle="3 adımda temel kavramlar"
        accent={WEATHER_COLORS.tealDark}
        thumbnail={thumbnail}
      />

      <g transform="translate(150, 178)">
        <rect
          width="980"
          height="390"
          rx="28"
          fill={active.soft}
          stroke={active.accent}
          strokeWidth="3.5"
        />
        <rect x="44" y="38" width="320" height="44" rx="14" fill={active.accent} />
        <text x="204" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
          {active.label}
        </text>

        {active.items.map((item, idx) => (
          <g key={item} transform={`translate(48, ${132 + idx * 78})`}>
            <circle cx="14" cy="-8" r="8" fill={active.accent} />
            <text x="38" y="0" fill={WEATHER_COLORS.ink} fontSize="27" fontWeight="800">
              {item}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Sahne 13: Düşün ve Yorumla — %100 kesin tahmin sorusu */
export function WeatherScene13Reflection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showFarm = hasReachedCue(props, 'çiftçiler', 0.56);
  const showTransport = hasReachedCue(props, 'uçuş ve deniz', 0.72);
  const showDisaster = hasReachedCue(props, 'sel ve fırtına', 0.85);

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Düşün ve yorumla: Yüzde yüz kesin hava tahmini"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.indigo} idSuffix="s13" />
      <WeatherSceneHeader
        title="Düşün ve Yorumla"
        subtitle="Tahminler %100 kesin olsaydı ne değişirdi?"
        accent={WEATHER_COLORS.indigoDark}
        thumbnail={thumbnail}
      />

      {/* Merkez soru kartı */}
      <g transform="translate(150, 152)">
        <rect width="980" height="148" rx="24" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.indigo} strokeWidth="3.5" />
        <rect x="34" y="38" width="128" height="72" rx="18" fill={WEATHER_COLORS.indigo} />
        <text x="98" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="32" fontWeight="900">
          %100
        </text>
        <text x="194" y="66" fill={WEATHER_COLORS.ink} fontSize="26" fontWeight="800">
          Hava tahminleri tamamen kesin olsaydı
        </text>
        <text x="194" y="104" fill={WEATHER_COLORS.body} fontSize="24" fontWeight="700">
          günlük hayatımız ve ekonomimiz nasıl değişirdi?
        </text>
      </g>

      {/* Düşünme sonrası açılan 3 etki kartı */}
      <g transform="translate(96, 356)">
        {showFarm && (
          <g transform="translate(0, 0)">
            <rect width="336" height="206" rx="22" fill={WEATHER_COLORS.tealSoft} stroke={WEATHER_COLORS.teal} strokeWidth="3" />
            <text x="168" y="68" textAnchor="middle" fill={WEATHER_COLORS.tealDark} fontSize="26" fontWeight="900">
              Tarım
            </text>
            <text x="168" y="116" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="19" fontWeight="700">
              Don ve kuraklıkta tam
            </text>
            <text x="168" y="146" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="19" fontWeight="700">
              zamanında ürün koruma
            </text>
          </g>
        )}

        {showTransport && (
          <g transform="translate(376, 0)">
            <rect width="336" height="206" rx="22" fill={WEATHER_COLORS.blueSoft} stroke={WEATHER_COLORS.blue} strokeWidth="3" />
            <text x="168" y="68" textAnchor="middle" fill={WEATHER_COLORS.blueDark} fontSize="26" fontWeight="900">
              Ulaşım
            </text>
            <text x="168" y="116" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="19" fontWeight="700">
              Uçuş ve deniz seferleri
            </text>
            <text x="168" y="146" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="19" fontWeight="700">
              daha güvenli planlanır
            </text>
          </g>
        )}

        {showDisaster && (
          <g transform="translate(752, 0)">
            <rect width="336" height="206" rx="22" fill={WEATHER_COLORS.amberSoft} stroke={WEATHER_COLORS.amber} strokeWidth="3" />
            <text x="168" y="68" textAnchor="middle" fill={WEATHER_COLORS.amberDark} fontSize="26" fontWeight="900">
              Afet Yönetimi
            </text>
            <text x="168" y="116" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="19" fontWeight="700">
              Sel ve fırtına öncesi
            </text>
            <text x="168" y="146" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="19" fontWeight="700">
              etkili erken önlem
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

/** Sahne 14: 3 Hızlı Kontrol Sorusu — Her seferinde tek soru + düşünme sonrası onay */
export function WeatherScene14Quiz(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'ikinci soru', fallbackProgress: 0.36 },
    { phrase: 'üçüncü soru', fallbackProgress: 0.7 },
  ]);

  const ans1 = hasReachedCue(props, 'doğru uzun süreli', 0.33);
  const ans2 = hasReachedCue(props, 'yüksek basınçtan', 0.58);
  const ans3 = hasReachedCue(props, 'tarımsal kuraklık', 0.93);

  const questions = [
    {
      label: 'Soru 1 / 3',
      text: 'Tarım ve kent planlamalarında hangisi temel alınır?',
      left: 'Anlık hava durumu',
      right: 'Uzun süreli iklim verileri',
      correct: 'right' as const,
      revealed: ans1,
    },
    {
      label: 'Soru 2 / 3',
      text: 'Rüzgâr hangi basınç alanından hangi alana doğru eser?',
      left: 'Yüksek → Alçak basınç',
      right: 'Alçak → Yüksek basınç',
      correct: 'left' as const,
      revealed: ans2,
    },
    {
      label: 'Soru 3 / 3',
      text: 'Topraktaki nemin bitkiye yetmemesi hangi kuraklıktır?',
      left: 'Tarımsal kuraklık',
      right: 'Hidrolojik kuraklık',
      correct: 'left' as const,
      revealed: ans3,
    },
  ];

  const q = questions[Math.min(stage, questions.length - 1)];

  return (
    <svg
      viewBox="0 0 1280 720"
      className="h-full w-full select-none"
      aria-label="Kontrol soruları"
      fontFamily={WEATHER_FONT}
    >
      <WeatherBackground accent={WEATHER_COLORS.teal} idSuffix="s14" />
      <WeatherSceneHeader
        title="3 Hızlı Kontrol Sorusu"
        subtitle="Öğrendiklerini sına"
        accent={WEATHER_COLORS.tealDark}
        thumbnail={thumbnail}
      />

      <g transform="translate(120, 174)">
        <rect width="1040" height="392" rx="28" fill={WEATHER_COLORS.card} stroke={WEATHER_COLORS.cardBorder} strokeWidth="3" />
        <rect x="44" y="38" width="150" height="38" rx="14" fill={WEATHER_COLORS.ink} />
        <text x="119" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
          {q.label}
        </text>

        <text x="520" y="148" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="30" fontWeight="800">
          {q.text}
        </text>

        {/* Seçenek A */}
        <g transform="translate(58, 212)">
          <rect
            width="436"
            height="112"
            rx="20"
            fill={q.revealed && q.correct === 'left' ? WEATHER_COLORS.tealSoft : WEATHER_COLORS.blueSoft}
            stroke={q.revealed && q.correct === 'left' ? WEATHER_COLORS.teal : WEATHER_COLORS.blue}
            strokeWidth={q.revealed && q.correct === 'left' ? 4.5 : 2.5}
          />
          <text x="218" y="64" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="24" fontWeight="800">
            {q.revealed && q.correct === 'left' ? `✓ ${q.left}` : q.left}
          </text>
        </g>

        {/* Seçenek B */}
        <g transform="translate(546, 212)">
          <rect
            width="436"
            height="112"
            rx="20"
            fill={q.revealed && q.correct === 'right' ? WEATHER_COLORS.tealSoft : WEATHER_COLORS.blueSoft}
            stroke={q.revealed && q.correct === 'right' ? WEATHER_COLORS.teal : WEATHER_COLORS.blue}
            strokeWidth={q.revealed && q.correct === 'right' ? 4.5 : 2.5}
          />
          <text x="218" y="64" textAnchor="middle" fill={WEATHER_COLORS.ink} fontSize="24" fontWeight="800">
            {q.revealed && q.correct === 'right' ? `✓ ${q.right}` : q.right}
          </text>
        </g>
      </g>
    </svg>
  );
}
