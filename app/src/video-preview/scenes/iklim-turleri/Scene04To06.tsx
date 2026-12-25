'use client';

import React from 'react';
import { cueProgress, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AlertStrip,
  FONT_FAMILY,
  PALETTE,
  SceneBackdrop,
  SceneHeader,
  TurkeyMapSvg,
} from './shared';

export function Scene04TurkiyeKonumFaktorler(props: PreviewSceneProps) {
  const showSection = hasReachedCue(props, 'Yükselti farkları', 0.34);
  const showAlert = hasReachedCue(props, 'Dikkat et', 0.72);
  const waveT = easeOutCubic(cueProgress(props, 'nemli hava', 0.45, 0.72, 1.4));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full block">
      <SceneBackdrop id="s04" accent={PALETTE.amber} secondary={PALETTE.blue} />
      <SceneHeader title="Türkiye Neden Tek İklimli Değil?" accent={PALETTE.amberDark} />

      {!showSection ? (
        <g>
          {/* Mediterranean climate belt band */}
          <rect x="74" y="182" width="1132" height="330" rx="22" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="2.5" strokeDasharray="10 6" />
          <text x="640" y="222" textAnchor="middle" fill={PALETTE.amberDark} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
            Mutlak Konum: Akdeniz İklim Kuşağı
          </text>
          <TurkeyMapSvg id="s04-tr" x={300} y={220} width={680} />
        </g>
      ) : (
        <g>
          {/* Landform cross-section */}
          <rect x="74" y="148" width="1132" height="360" rx="24" fill={PALETTE.card} stroke={PALETTE.border} strokeWidth="2.5" />

          {/* Sea */}
          <rect x="74" y="388" width="240" height="120" fill="#bae6fd" />
          <text x="194" y="454" textAnchor="middle" fill={PALETTE.blueDark} fontSize="24" fontWeight="800" fontFamily={FONT_FAMILY}>
            Deniz
          </text>

          {/* Coastal mountain + interior plateau */}
          <path
            d="M 314,508 L 314,388 L 470,210 L 620,336 L 1206,336 L 1206,508 Z"
            fill="#e2e8f0"
            stroke="#475569"
            strokeWidth="3"
          />
          <text x="470" y="392" textAnchor="middle" fill={PALETTE.ink} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
            Kıyı Dağı
          </text>
          <text x="910" y="436" textAnchor="middle" fill={PALETTE.amberText} fontSize="24" fontWeight="800" fontFamily={FONT_FAMILY}>
            Yüksek İç Kesim (Karasal)
          </text>

          {/* Humid air arrow stopped by mountain */}
          <g transform={`translate(${(waveT * 60).toFixed(1)}, 0)`}>
            <line x1="120" y1="306" x2="340" y2="306" stroke={PALETTE.blue} strokeWidth="6" strokeLinecap="round" />
            <polygon points="354,306 330,292 330,320" fill={PALETTE.blue} />
            <text x="230" y="286" textAnchor="middle" fill={PALETTE.blueDark} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
              Nemli Hava
            </text>
          </g>

          {/* Factor chips */}
          <g transform="translate(114, 174)">
            <rect x="0" y="0" width="220" height="44" rx="12" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="2" />
            <text x="110" y="28" textAnchor="middle" fill={PALETTE.emeraldDark} fontSize="17" fontWeight="800" fontFamily={FONT_FAMILY}>
              Yükselti Farkları
            </text>
          </g>
          <g transform="translate(520, 174)">
            <rect x="0" y="0" width="260" height="44" rx="12" fill={PALETTE.blueSoft} stroke={PALETTE.blue} strokeWidth="2" />
            <text x="130" y="28" textAnchor="middle" fill={PALETTE.blueDark} fontSize="17" fontWeight="800" fontFamily={FONT_FAMILY}>
              Denizellik • Karasallık
            </text>
          </g>
          <g transform="translate(868, 174)">
            <rect x="0" y="0" width="260" height="44" rx="12" fill={PALETTE.violetSoft} stroke={PALETTE.violet} strokeWidth="2" />
            <text x="130" y="28" textAnchor="middle" fill={PALETTE.violetDark} fontSize="17" fontWeight="800" fontFamily={FONT_FAMILY}>
              Dağların Uzanışı
            </text>
          </g>
        </g>
      )}

      {showAlert && (
        <AlertStrip
          x={110}
          y={548}
          width={1060}
          text="Akdeniz kuşağında olsak da iç kesimlerde karasal iklim hakimdir."
        />
      )}
    </svg>
  );
}

export function Scene05TurkiyeAnaIklimler(props: PreviewSceneProps) {
  const showAkdeniz = hasReachedCue(props, 'Akdeniz iklimi', 0.14);
  const showKaradeniz = hasReachedCue(props, 'Karadeniz iklimi', 0.24);
  const showKarasal = hasReachedCue(props, 'karasal iklim', 0.34);
  const showQuestion = hasReachedCue(props, 'hangi iklimin etkisindedir', 0.58);
  const showAnswer = hasReachedCue(props, 'Akdeniz ikliminin tipik', 0.93);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full block">
      <SceneBackdrop id="s05" accent={PALETTE.blue} secondary={PALETTE.amber} />
      <SceneHeader title="Türkiye’nin Ana İklim Türleri" accent={PALETTE.navy} />

      <g transform={showQuestion ? 'translate(0, -14) scale(0.9)' : 'translate(0, 0)'}>
        <TurkeyMapSvg
          id="s05-tr"
          x={showQuestion ? 290 : 250}
          y={144}
          width={showQuestion ? 740 : 780}
          showClimates
          showAkdeniz={showAkdeniz}
          showKaradeniz={showKaradeniz}
          showKarasal={showKarasal}
        />

        {/* Legend badges — max 3 main elements */}
        <g transform="translate(220, 560)">
          <rect x="0" y="0" width="250" height="52" rx="14" fill="#fff7ed" stroke={PALETTE.amber} strokeWidth="2.5" />
          <circle cx="28" cy="26" r="10" fill="#fed7aa" stroke={PALETTE.amber} strokeWidth="2" />
          <text x="138" y="33" textAnchor="middle" fill={PALETTE.amberText} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
            Akdeniz İklimi
          </text>
        </g>

        <g transform="translate(515, 560)">
          <rect x="0" y="0" width="260" height="52" rx="14" fill={PALETTE.blueSoft} stroke={PALETTE.blue} strokeWidth="2.5" />
          <circle cx="28" cy="26" r="10" fill="#bae6fd" stroke={PALETTE.blue} strokeWidth="2" />
          <text x="142" y="33" textAnchor="middle" fill={PALETTE.blueDark} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
            Karadeniz İklimi
          </text>
        </g>

        <g transform="translate(820, 560)">
          <rect x="0" y="0" width="240" height="52" rx="14" fill={PALETTE.amberSoft} stroke="#ca8a04" strokeWidth="2.5" />
          <circle cx="28" cy="26" r="10" fill="#fef3c7" stroke="#ca8a04" strokeWidth="2" />
          <text x="134" y="33" textAnchor="middle" fill={PALETTE.amberText} fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
            Karasal İklim
          </text>
        </g>
      </g>

      {showQuestion && (
        <g transform="translate(110, 520)">
          <rect x="0" y="0" width="1060" height="126" rx="20" fill={PALETTE.card} stroke={PALETTE.emerald} strokeWidth="3" />
          <text x="40" y="48" fill={PALETTE.ink} fontSize="24" fontWeight="800" fontFamily={FONT_FAMILY}>
            Sıcak-kurak yaz, ılık kış ve zeytin ağacı → Hangi iklim?
          </text>
          {showAnswer && (
            <g transform="translate(40, 68)">
              <rect x="0" y="0" width="320" height="42" rx="12" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="2.5" />
              <text x="160" y="28" textAnchor="middle" fill={PALETTE.emeraldDark} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
                ✓ Akdeniz İklimi
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

export function Scene06GrafikAmaciVeVeri(props: PreviewSceneProps) {
  const showData = hasReachedCue(props, 'uzun yıllar boyunca', 0.16);
  const showChar = hasReachedCue(props, 'genel iklim karakterini', 0.45);
  const showRegime = hasReachedCue(props, 'rejimini', 0.65);
  const showExtremes = hasReachedCue(props, 'uç değerlerini', 0.8);

  const goals = [
    { label: 'Genel Karakter', desc: 'Sıcaklık ve yağış eğilimi', shown: showChar, fill: PALETTE.blueSoft, border: PALETTE.blue, head: PALETTE.blueDark },
    { label: 'Mevsimlik Rejim', desc: 'Yıl içi dağılış düzeni', shown: showRegime, fill: PALETTE.emeraldSoft, border: PALETTE.emerald, head: PALETTE.emeraldDark },
    { label: 'Uç Değerler', desc: 'En yüksek ve en düşük değer', shown: showExtremes, fill: PALETTE.amberSoft, border: PALETTE.amber, head: PALETTE.amberDark },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full block">
      <SceneBackdrop id="s06" accent={PALETTE.navy} secondary={PALETTE.blue} />
      <SceneHeader title="İklim Verisinden İklim Grafiğine" accent={PALETTE.navy} />

      {/* Left: Raw data table source */}
      <g transform="translate(80, 178)">
        <rect x="0" y="0" width="440" height="390" rx="22" fill={PALETTE.card} stroke={PALETTE.border} strokeWidth="2.8" />
        <text x="220" y="54" textAnchor="middle" fill={PALETTE.navy} fontSize="24" fontWeight="800" fontFamily={FONT_FAMILY}>
          Uzun Yıllar Kaydı
        </text>
        <text x="220" y="84" textAnchor="middle" fill={PALETTE.muted} fontSize="17" fontWeight="600" fontFamily={FONT_FAMILY}>
          Aylık sıcaklık (°C) ve yağış (mm)
        </text>

        {showData && (
          <g transform="translate(36, 114)">
            {['Ocak', 'Nisan', 'Temmuz', 'Ekim'].map((m, idx) => (
              <g key={m} transform={`translate(0, ${idx * 62})`}>
                <rect x="0" y="0" width="368" height="46" rx="10" fill={idx % 2 === 0 ? '#f1f5f9' : '#e2e8f0'} stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="22" y="30" fill={PALETTE.ink} fontSize="19" fontWeight="700" fontFamily={FONT_FAMILY}>
                  {m}
                </text>
                <rect x="148" y="13" width="84" height="20" rx="6" fill="#fecaca" />
                <rect x="252" y="13" width="84" height="20" rx="6" fill="#bae6fd" />
              </g>
            ))}
          </g>
        )}
      </g>

      {/* Center arrow */}
      <g transform="translate(550, 354)">
        <line x1="0" y1="0" x2="72" y2="0" stroke={PALETTE.navy} strokeWidth="6" strokeLinecap="round" />
        <polygon points="88,0 64,-15 64,15" fill={PALETTE.navy} />
      </g>

      {/* Right: 3 purpose goals */}
      <g transform="translate(670, 178)">
        <text x="0" y="26" fill={PALETTE.navy} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
          Amaç: İklim Verisini Okumak
        </text>
        {goals.map((g, idx) => (
          <g key={g.label} transform={`translate(0, ${52 + idx * 114})`}>
            <rect
              x="0"
              y="0"
              width="520"
              height="92"
              rx="18"
              fill={g.shown ? g.fill : '#f8fafc'}
              stroke={g.shown ? g.border : '#cbd5e1'}
              strokeWidth="2.8"
            />
            <text x="28" y="42" fill={g.head} fontSize="24" fontWeight="800" fontFamily={FONT_FAMILY}>
              {g.label}
            </text>
            <text x="28" y="72" fill={PALETTE.body} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
              {g.desc}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
