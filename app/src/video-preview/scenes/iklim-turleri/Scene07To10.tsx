'use client';

import React from 'react';
import { cueProgress, cueStage, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AlertStrip,
  ClimateChartSvg,
  FONT_FAMILY,
  PALETTE,
  SceneBackdrop,
  SceneHeader,
} from './shared';

export function Scene07GrafikInsasi(props: PreviewSceneProps) {
  const barReveal = easeOutCubic(cueProgress(props, 'sütun grafiğiyle', 0.16, 0.42, 1.4));
  const lineReveal = easeOutCubic(cueProgress(props, 'çizgi grafiğiyle', 0.36, 0.62, 1.4));
  const showAxesAlert = hasReachedCue(props, 'Dikkat et', 0.56);
  const showQuestion = hasReachedCue(props, 'neden ikisini de', 0.72);
  const showAnswer = hasReachedCue(props, 'tek bakışta değerlendirilebilir', 0.96);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full block">
      <SceneBackdrop id="s07" accent={PALETTE.blue} secondary={PALETTE.redDark} />
      <SceneHeader title="İklim Grafiği Nasıl Kurulur?" accent={PALETTE.blueDark} />

      {/* Explicit Temsili Örnek Veri badge */}
      <g transform="translate(888, 52)">
        <rect x="0" y="0" width="222" height="36" rx="18" fill={PALETTE.violetSoft} stroke={PALETTE.violet} strokeWidth="2.5" />
        <text x="111" y="24" textAnchor="middle" fill={PALETTE.violetDark} fontSize="15" fontWeight="800" fontFamily={FONT_FAMILY}>
          Temsili Örnek Veri
        </text>
      </g>

      <ClimateChartSvg
        x={170}
        y={132}
        barReveal={barReveal}
        lineReveal={lineReveal}
        showAxesHighlight={showAxesAlert}
      />

      {showAxesAlert && !showQuestion && (
        <AlertStrip
          x={170}
          y={558}
          width={940}
          text="Sol ve sağ eksen ölçekleri farklıdır, okurken karıştırma!"
        />
      )}

      {showQuestion && (
        <g transform="translate(170, 550)">
          <rect x="0" y="0" width="940" height="114" rx="18" fill={PALETTE.card} stroke={PALETTE.amber} strokeWidth="2.8" />
          <text x="34" y="42" fill={PALETTE.ink} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
            Sıcaklık neden çizgi, yağış neden sütunla gösterilir?
          </text>
          {showAnswer && (
            <text x="34" y="84" fill={PALETTE.emeraldDark} fontSize="21" fontWeight="800" fontFamily={FONT_FAMILY}>
              ✓ İki farklı veri birbirine karışmadan tek bakışta okunur.
            </text>
          )}
        </g>
      )}
    </svg>
  );
}

export function Scene08GrafikOkuma(props: PreviewSceneProps) {
  const showPeakLow = hasReachedCue(props, 'yirmi dokuz derece', 0.14);
  const showApril = hasReachedCue(props, 'nisan sütunundan', 0.44);
  const showMay = hasReachedCue(props, 'mayıs sütununun', 0.68);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full block">
      <SceneBackdrop id="s08" accent={PALETTE.redDark} secondary={PALETTE.blue} />
      <SceneHeader title="Grafik Okuma Uygulaması" accent={PALETTE.redDark} />

      <g transform="translate(888, 52)">
        <rect x="0" y="0" width="222" height="36" rx="18" fill={PALETTE.violetSoft} stroke={PALETTE.violet} strokeWidth="2.5" />
        <text x="111" y="24" textAnchor="middle" fill={PALETTE.violetDark} fontSize="15" fontWeight="800" fontFamily={FONT_FAMILY}>
          Temsili Örnek Veri
        </text>
      </g>

      <ClimateChartSvg
        x={170}
        y={132}
        barReveal={1}
        lineReveal={1}
        showPeakLow={showPeakLow}
        showApril={showApril}
        showMay={showMay}
      />

      {/* Reading chips row (max 3 chips) */}
      <g transform="translate(170, 560)">
        <rect x="0" y="0" width="298" height="68" rx="16" fill={PALETTE.redSoft} stroke={PALETTE.red} strokeWidth="2.5" />
        <text x="149" y="28" textAnchor="middle" fill={PALETTE.redDark} fontSize="15" fontWeight="800" fontFamily={FONT_FAMILY}>
          Uç Sıcaklıklar
        </text>
        <text x="149" y="54" textAnchor="middle" fill={PALETTE.ink} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
          29 °C  •  12 °C
        </text>
      </g>

      <g transform="translate(491, 560)">
        <rect x="0" y="0" width="298" height="68" rx="16" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="2.5" />
        <text x="149" y="28" textAnchor="middle" fill={PALETTE.amberDark} fontSize="15" fontWeight="800" fontFamily={FONT_FAMILY}>
          Nisan Ort. Sıcaklık
        </text>
        <text x="149" y="54" textAnchor="middle" fill={PALETTE.ink} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
          17 °C (Sağ Eksen)
        </text>
      </g>

      <g transform="translate(812, 560)">
        <rect x="0" y="0" width="298" height="68" rx="16" fill={PALETTE.blueSoft} stroke={PALETTE.blue} strokeWidth="2.5" />
        <text x="149" y="28" textAnchor="middle" fill={PALETTE.blueDark} fontSize="15" fontWeight="800" fontFamily={FONT_FAMILY}>
          Mayıs Toplam Yağış
        </text>
        <text x="149" y="54" textAnchor="middle" fill={PALETTE.ink} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
          15 mm (Sol Eksen)
        </text>
      </g>
    </svg>
  );
}

export function Scene09Ozet(props: PreviewSceneProps) {
  const show1 = hasReachedCue(props, 'İlk olarak', 0.12);
  const show2 = hasReachedCue(props, 'İkinci olarak', 0.42);
  const show3 = hasReachedCue(props, 'Son olarak', 0.72);

  const cards = [
    {
      title: 'Ölçek ve Kuşaklar',
      line1: 'Makroklima / Mikroklima',
      line2: 'Sıcak • Ilıman • Soğuk',
      fill: PALETTE.violetSoft,
      border: PALETTE.violet,
      head: PALETTE.violetDark,
      done: show1,
    },
    {
      title: "Türkiye'de İklim",
      line1: 'Akdeniz iklim kuşağı',
      line2: 'Akdeniz • Karadeniz • Karasal',
      fill: PALETTE.emeraldSoft,
      border: PALETTE.emerald,
      head: PALETTE.emeraldDark,
      done: show2,
    },
    {
      title: 'İklim Grafiği',
      line1: 'Çizgi (°C) • Sütun (mm)',
      line2: 'Ayrı eksen ölçekleri',
      fill: PALETTE.blueSoft,
      border: PALETTE.blue,
      head: PALETTE.blueDark,
      done: show3,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full block">
      <SceneBackdrop id="s09" accent={PALETTE.navy} secondary={PALETTE.emerald} />
      <SceneHeader title="Kısa Konu Özeti" accent={PALETTE.navy} />

      {cards.map((c, idx) => (
        <g key={c.title} transform={`translate(${74 + idx * 388}, 188)`}>
          <rect
            x="0"
            y="0"
            width="356"
            height="340"
            rx="24"
            fill={c.fill}
            stroke={c.border}
            strokeWidth="2.8"
          />
          <rect x="30" y="34" width="52" height="10" rx="5" fill={c.border} />
          <text x="30" y="96" fill={c.head} fontSize="28" fontWeight="800" fontFamily={FONT_FAMILY}>
            {c.title}
          </text>
          <text x="30" y="168" fill={PALETTE.ink} fontSize="22" fontWeight="700" fontFamily={FONT_FAMILY}>
            {c.line1}
          </text>
          <text x="30" y="212" fill={PALETTE.body} fontSize="20" fontWeight="600" fontFamily={FONT_FAMILY}>
            {c.line2}
          </text>
          {c.done && (
            <g transform="translate(30, 266)">
              <rect x="0" y="0" width="128" height="36" rx="10" fill={c.head} />
              <text x="64" y="24" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily={FONT_FAMILY}>
                ✓ Tamam
              </text>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

export function Scene10DegerlendirmeKapanis(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'İkinci soru', fallbackProgress: 0.34 },
    { phrase: 'şunu düşün ve yorumla', fallbackProgress: 0.66 },
  ]);
  const showAns1 = hasReachedCue(props, 'mikroklima diyoruz', 0.3);
  const showAns2 = hasReachedCue(props, 'sütun grafiğiyle', 0.57);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full block">
      <SceneBackdrop id="s10" accent={PALETTE.emeraldDark} secondary={PALETTE.blue} />
      <SceneHeader
        title={stage === 2 ? 'Düşün ve Yorumla' : 'Kendini Kontrol Et'}
        accent={PALETTE.emeraldDark}
      />

      {stage === 0 && (
        <g transform="translate(150, 200)">
          <rect x="0" y="0" width="980" height="310" rx="24" fill={PALETTE.card} stroke={PALETTE.violet} strokeWidth="3" />
          <text x="490" y="70" textAnchor="middle" fill={PALETTE.violetDark} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
            SORU 1
          </text>
          <text x="490" y="136" textAnchor="middle" fill={PALETTE.ink} fontSize="32" fontWeight="800" fontFamily={FONT_FAMILY}>
            Dar alandaki özel iklim farkına ne denir?
          </text>
          {showAns1 && (
            <g transform="translate(310, 194)">
              <rect x="0" y="0" width="360" height="68" rx="16" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="3" />
              <text x="180" y="43" textAnchor="middle" fill={PALETTE.emeraldDark} fontSize="28" fontWeight="800" fontFamily={FONT_FAMILY}>
                ✓ Mikroklima
              </text>
            </g>
          )}
        </g>
      )}

      {stage === 1 && (
        <g transform="translate(150, 200)">
          <rect x="0" y="0" width="980" height="310" rx="24" fill={PALETTE.card} stroke={PALETTE.blue} strokeWidth="3" />
          <text x="490" y="70" textAnchor="middle" fill={PALETTE.blueDark} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
            SORU 2
          </text>
          <text x="490" y="136" textAnchor="middle" fill={PALETTE.ink} fontSize="30" fontWeight="800" fontFamily={FONT_FAMILY}>
            Yağış, grafikte neyle ve hangi birimle gösterilir?
          </text>
          {showAns2 && (
            <g transform="translate(270, 194)">
              <rect x="0" y="0" width="440" height="68" rx="16" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="3" />
              <text x="220" y="43" textAnchor="middle" fill={PALETTE.emeraldDark} fontSize="26" fontWeight="800" fontFamily={FONT_FAMILY}>
                ✓ Sütun Grafiği • mm
              </text>
            </g>
          )}
        </g>
      )}

      {stage === 2 && (
        <g transform="translate(110, 168)">
          <rect x="0" y="0" width="1060" height="420" rx="24" fill={PALETTE.card} stroke={PALETTE.emerald} strokeWidth="3" />

          {/* Simple city silhouette & weather icons */}
          <g transform="translate(150, 74)">
            <rect x="0" y="100" width="92" height="120" rx="6" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
            <polygon points="-8,100 46,56 100,100" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="2.5" />
            <rect x="128" y="46" width="108" height="174" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
            <rect x="268" y="84" width="98" height="136" rx="6" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
            {/* Road */}
            <rect x="-40" y="220" width="840" height="28" rx="6" fill="#64748b" />
            <line x1="0" y1="234" x2="760" y2="234" stroke="#f8fafc" strokeWidth="3" strokeDasharray="24 18" />

            {/* Sun & Rain symbols */}
            <circle cx="590" cy="70" r="34" fill="#fcd34d" stroke={PALETTE.amberDark} strokeWidth="3" />
            <g transform="translate(690, 62)">
              <rect x="-38" y="-12" width="76" height="32" rx="16" fill="#bae6fd" stroke={PALETTE.blue} strokeWidth="2.5" />
              <line x1="-18" y1="28" x2="-24" y2="48" stroke={PALETTE.blueDark} strokeWidth="3" strokeLinecap="round" />
              <line x1="0" y1="28" x2="-6" y2="48" stroke={PALETTE.blueDark} strokeWidth="3" strokeLinecap="round" />
              <line x1="18" y1="28" x2="12" y2="48" stroke={PALETTE.blueDark} strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>

          <text x="530" y="366" textAnchor="middle" fill={PALETTE.ink} fontSize="24" fontWeight="800" fontFamily={FONT_FAMILY}>
            Bina ve yol malzemesi seçerken iklim grafikleri tasarımı nasıl etkiler?
          </text>
        </g>
      )}
    </svg>
  );
}
