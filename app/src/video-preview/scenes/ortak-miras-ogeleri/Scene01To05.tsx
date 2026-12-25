'use client';

import React from 'react';
import { cueProgress, cueStage, easeInOutCubic, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  FONT_FAMILY,
  InfoPill,
  PALETTE,
  SceneBackdrop,
  SceneHeader,
  WorldMapBackdrop,
} from './shared';

/** SCENE 01 — Zamanın izleri: Zaman kapsülü açılışı */
export function Scene01ZamaninIzleri(props: PreviewSceneProps) {
  const { sceneTime, progress } = props;
  const { stage } = cueStage(props, [
    { phrase: 'büyükannenizin', fallbackProgress: 0.28 },
    { phrase: 'ortak bir değeri', fallbackProgress: 0.5 },
    { phrase: 'Ortak Miras Ögeleri', fallbackProgress: 0.76 },
  ]);
  const showQuestion = hasReachedCue(props, 'ortak bir değeri', 0.48);
  const mapOpen = easeOutCubic(cueProgress(props, 'Ortak Miras Ögeleri', 0.72, 0.92, 0.9));

  const floatA = Number((Math.sin(sceneTime * 1.6) * 5).toFixed(2));
  const floatB = Number((Math.sin(sceneTime * 1.4 + 1.4) * 5).toFixed(2));
  const camX = stage < 2 ? -18 + easeInOutCubic(Math.min(1, progress * 1.4)) * 18 : 0;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Zamanın İzleri">
      <SceneBackdrop id="s01" accent={PALETTE.navy} secondary={PALETTE.amber} />

      {/* Subtle museum gallery floor line */}
      <rect x="60" y="510" width="1160" height="4" rx="2" fill={PALETTE.borderSoft} />
      <g transform={`translate(${camX}, 0)`}>
        {/* Sikke pedestal */}
        <g transform={`translate(170, ${220 + floatA})`}>
          <rect x="0" y="190" width="230" height="90" rx="18" fill={PALETTE.card} stroke={PALETTE.amber} strokeWidth="2.5" />
          <text x="115" y="232" textAnchor="middle" fill={PALETTE.amberDark} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
            Tarihî Sikke
          </text>
          <text x="115" y="256" textAnchor="middle" fill={PALETTE.body} fontSize="14" fontWeight="600" fontFamily={FONT_FAMILY}>
            Yüzyıllık iz
          </text>
          <circle cx="115" cy="96" r="78" fill="#fef3c7" stroke={PALETTE.amber} strokeWidth="5" />
          <circle cx="115" cy="96" r="60" fill="none" stroke={PALETTE.amberDark} strokeWidth="2.5" strokeDasharray="8 6" />
          <polygon points="115,54 130,84 162,88 138,110 144,142 115,126 86,142 92,110 68,88 100,84" fill={PALETTE.amber} opacity="0.88" />
        </g>

        {/* Halı frame */}
        <g transform={`translate(525, ${198 + floatB})`}>
          <rect x="0" y="212" width="230" height="90" rx="18" fill={PALETTE.card} stroke={PALETTE.rose} strokeWidth="2.5" />
          <text x="115" y="254" textAnchor="middle" fill={PALETTE.roseDark} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
            Tarihî Halı
          </text>
          <text x="115" y="278" textAnchor="middle" fill={PALETTE.body} fontSize="14" fontWeight="600" fontFamily={FONT_FAMILY}>
            El emeği motif
          </text>
          <rect x="28" y="0" width="174" height="196" rx="12" fill="#ffe4e6" stroke={PALETTE.roseDark} strokeWidth="4" />
          <rect x="44" y="16" width="142" height="164" rx="6" fill="#be123c" />
          <rect x="62" y="34" width="106" height="128" rx="4" fill="#fff1f2" stroke={PALETTE.amber} strokeWidth="3" />
          <polygon points="115,50 150,98 115,146 80,98" fill={PALETTE.navy} />
          <polygon points="115,72 134,98 115,124 96,98" fill={PALETTE.amber} />
        </g>

        {/* Saray silhouette */}
        <g transform="translate(860, 210)">
          <rect x="0" y="200" width="260" height="90" rx="18" fill={PALETTE.card} stroke={PALETTE.navy} strokeWidth="2.5" />
          <text x="130" y="242" textAnchor="middle" fill={PALETTE.navy} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
            Büyük Bir Saray
          </text>
          <text x="130" y="266" textAnchor="middle" fill={PALETTE.body} fontSize="14" fontWeight="600" fontFamily={FONT_FAMILY}>
            Ortak mimari miras
          </text>
          <rect x="24" y="102" width="212" height="84" rx="6" fill="#e2e8f0" stroke={PALETTE.navy} strokeWidth="3" />
          <path d="M52,102 C52,48 118,48 118,102" fill={PALETTE.navy} />
          <path d="M142,102 C142,58 198,58 198,102" fill="#334155" />
          <rect x="114" y="128" width="32" height="58" rx="16" fill={PALETTE.navy} />
          <rect x="44" y="126" width="20" height="28" rx="10" fill="#94a3b8" />
          <rect x="196" y="126" width="20" height="28" rx="10" fill="#94a3b8" />
          <rect x="81" y="34" width="6" height="20" fill={PALETTE.amber} />
          <circle cx="84" cy="30" r="6" fill={PALETTE.amber} />
        </g>
      </g>

      {/* Center question pill */}
      {showQuestion && !mapOpen && (
        <g transform="translate(330, 62)">
          <rect width="620" height="90" rx="26" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="3.5" />
          <text x="310" y="56" textAnchor="middle" fill={PALETTE.amberText} fontSize="34" fontWeight="900" fontFamily={FONT_FAMILY}>
            Bunların ortak noktası ne?
          </text>
        </g>
      )}

      {/* Map reveal banner with topic title */}
      <g opacity={mapOpen} transform={`translate(0, ${(1 - mapOpen) * 28})`}>
        <rect x="210" y="48" width="860" height="122" rx="28" fill={PALETTE.navy} stroke={PALETTE.amber} strokeWidth="3.5" />
        <text x="640" y="96" textAnchor="middle" fill="#fde68a" fontSize="18" fontWeight="800" letterSpacing="2" fontFamily={FONT_FAMILY}>
          ZAMANIN İZİNDE KEŞİF HARİTASI
        </text>
        <text x="640" y="142" textAnchor="middle" fill="#ffffff" fontSize="42" fontWeight="900" fontFamily={FONT_FAMILY}>
          ORTAK MİRAS ÖGELERİ
        </text>
      </g>

      {/* Connecting discovery arc */}
      {showQuestion && (
        <path
          d="M285,205 Q640,120 990,205"
          fill="none"
          stroke={PALETTE.amber}
          strokeWidth="3"
          strokeDasharray="10 8"
          opacity="0.7"
        />
      )}
    </svg>
  );
}

/** SCENE 02 — Geçmişten kalan değerler: Tarihî varlık */
export function Scene02GecmistenKalanDegerler(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const bridgeDraw = easeOutCubic(cueProgress(props, 'Zaman geçti', 0.28, 0.62, 1.1));
  const revealDef = hasReachedCue(props, 'tarihî varlık', 0.6);
  const pulseDot = (sceneTime * 0.45) % 1;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Geçmişten Kalan Değerler">
      <SceneBackdrop id="s02" accent={PALETTE.amberDark} secondary={PALETTE.navy} />
      <SceneHeader eyebrow="Tarihî Varlık Kavramı" title="Geçmişten Kalan Değerler" accent={PALETTE.amberDark} />

      {/* Left card: Ancient settlement */}
      <g transform="translate(80, 175)">
        <rect width="410" height="310" rx="26" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="2.5" />
        <InfoPill x={24} y={22} w={218} h={36} text="Geçmişte Yaşayan İnsanlar" fill={PALETTE.amberDark} fontSize={14} />
        {/* Stylized houses & figures */}
        <path d="M55,215 L145,215 L145,148 L100,115 L55,148 Z" fill="#fed7aa" stroke={PALETTE.terracotta} strokeWidth="2.5" />
        <path d="M165,215 L260,215 L260,132 L212,96 L165,132 Z" fill="#fde68a" stroke={PALETTE.amberDark} strokeWidth="2.5" />
        <path d="M275,215 L355,215 L355,156 L315,126 L275,156 Z" fill="#fed7aa" stroke={PALETTE.terracotta} strokeWidth="2.5" />
        <line x1="36" y1="215" x2="374" y2="215" stroke={PALETTE.stoneDark} strokeWidth="3" />
        {/* Tiny silhouettes */}
        {[92, 128, 224, 298].map((px) => (
          <g key={px} transform={`translate(${px}, 185)`}>
            <circle cx="0" cy="0" r="8" fill={PALETTE.navy} />
            <rect x="-5" y="9" width="10" height="20" rx="5" fill={PALETTE.navy} />
          </g>
        ))}
        <text x="205" y="268" textAnchor="middle" fill={PALETTE.amberText} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
          Evler, yollar, eşyalar, gelenekler
        </text>
      </g>

      {/* Center animated time arrow */}
      <g transform="translate(505, 315)">
        <line x1="0" y1="0" x2="270" y2="0" stroke={PALETTE.borderSoft} strokeWidth="8" strokeLinecap="round" />
        <line
          x1="0"
          y1="0"
          x2={252 * bridgeDraw}
          y2="0"
          stroke={PALETTE.navy}
          strokeWidth="8"
          strokeLinecap="round"
        />
        <polygon points="248,-14 274,0 248,14" fill={PALETTE.navy} opacity={bridgeDraw > 0.7 ? 1 : 0.35} />
        <circle cx={pulseDot * 244} cy="0" r="10" fill={PALETTE.amber} stroke="#ffffff" strokeWidth="3" />
        <text x="135" y="-26" textAnchor="middle" fill={PALETTE.navy} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
          ZAMAN
        </text>
        <text x="135" y="34" textAnchor="middle" fill={PALETTE.body} fontSize="15" fontWeight="700" fontFamily={FONT_FAMILY}>
          Yüzyıllar boyunca korunan izler
        </text>
      </g>

      {/* Right card: Modern remains */}
      <g transform="translate(790, 175)">
        <rect width="410" height="310" rx="26" fill={PALETTE.blueSoft} stroke={PALETTE.blue} strokeWidth="2.5" />
        <InfoPill x={24} y={22} w={176} h={36} text="Günümüz Kalıntıları" fill={PALETTE.blueDark} fontSize={14} />
        {/* Arch & museum glass dome */}
        <path d="M90,215 L90,136 C90,94 170,94 170,136 L170,215" fill="none" stroke={PALETTE.stoneDark} strokeWidth="14" />
        <rect x="200" y="138" width="44" height="77" rx="4" fill="#cbd5e1" stroke={PALETTE.stoneDark} strokeWidth="2.5" />
        <rect x="266" y="114" width="44" height="101" rx="4" fill="#cbd5e1" stroke={PALETTE.stoneDark} strokeWidth="2.5" />
        <line x1="36" y1="215" x2="374" y2="215" stroke={PALETTE.stoneDark} strokeWidth="3" />
        <text x="205" y="268" textAnchor="middle" fill={PALETTE.blueDark} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
          Ortak hafızayı taşıyan miras
        </text>
      </g>

      {/* Bottom definition strip */}
      <g transform="translate(80, 528)">
        <rect
          width="1120"
          height="112"
          rx="24"
          fill={revealDef ? PALETTE.card : '#eef2f6'}
          stroke={PALETTE.navy}
          strokeWidth="2.5"
        />
        <InfoPill x={28} y={36} w={180} h={40} text="TARİHÎ VARLIK" fill={PALETTE.navy} fontSize={15} />
        <text x="234" y="64" fill={PALETTE.ink} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
          Geçmişten günümüze ulaşan ve insanlığın ortak hafızasını taşıyan değerlerdir.
        </text>
      </g>
    </svg>
  );
}

/** SCENE 03 — Üç farklı tarihî varlık */
export function Scene03UcFarkliTarihiVarlik(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'İkincisi tarihî eser', fallbackProgress: 0.36 },
    { phrase: 'Üçüncüsü ise tarihî nesne', fallbackProgress: 0.68 },
  ]);

  const cards = [
    {
      title: 'Tarihî Mekân',
      desc: 'İnsanların yaşadığı alanlar',
      examples: ['Tarihî Yarımada', 'Çatalhöyük', 'Çanakkale Şehitliği'],
      color: PALETTE.emeraldDark,
      soft: PALETTE.emeraldSoft,
      border: PALETTE.emerald,
      art: (
        <g transform="translate(170, 128)">
          <path d="M-125,46 L-70,-12 L-10,20 L55,-20 L125,46 Z" fill="#a7f3d0" stroke={PALETTE.emeraldDark} strokeWidth="2.5" />
          <rect x="-82" y="16" width="38" height="30" fill="#fde68a" stroke={PALETTE.amberDark} strokeWidth="2" />
          <rect x="-32" y="4" width="44" height="42" fill="#fed7aa" stroke={PALETTE.terracotta} strokeWidth="2" />
          <rect x="26" y="18" width="42" height="28" fill="#fde68a" stroke={PALETTE.amberDark} strokeWidth="2" />
        </g>
      ),
    },
    {
      title: 'Tarihî Eser',
      desc: 'İnşa edilen yapılar',
      examples: ['Topkapı Sarayı', 'Süleymaniye Camii', 'İshak Paşa • Sümela • Efes'],
      color: PALETTE.navy,
      soft: PALETTE.blueSoft,
      border: PALETTE.blue,
      art: (
        <g transform="translate(170, 128)">
          <rect x="-92" y="-12" width="184" height="58" rx="4" fill="#dbeafe" stroke={PALETTE.navy} strokeWidth="2.5" />
          <path d="M-44,-12 C-44,-54 44,-54 44,-12" fill={PALETTE.navy} />
          <rect x="-14" y="8" width="28" height="38" rx="14" fill={PALETTE.navy} />
          <rect x="-72" y="8" width="20" height="22" rx="10" fill={PALETTE.blue} />
          <rect x="52" y="8" width="20" height="22" rx="10" fill={PALETTE.blue} />
        </g>
      ),
    },
    {
      title: 'Tarihî Nesne',
      desc: 'Taşınabilen eşyalar',
      examples: ['Kaşıkçı Elması', 'Pazırık Halısı', 'Selçuklu paraları ve takılar'],
      color: PALETTE.amberDark,
      soft: PALETTE.amberSoft,
      border: PALETTE.amber,
      art: (
        <g transform="translate(170, 128)">
          <rect x="-78" y="-44" width="156" height="90" rx="14" fill="#ffffff" fillOpacity="0.85" stroke={PALETTE.amber} strokeWidth="2.5" />
          <circle cx="0" cy="0" r="32" fill="#fde68a" stroke={PALETTE.amberDark} strokeWidth="3.5" />
          <polygon points="0,-18 12,0 0,18 -12,0" fill={PALETTE.amberDark} />
        </g>
      ),
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Üç Farklı Tarihî Varlık">
      <SceneBackdrop id="s03" accent={PALETTE.navy} secondary={PALETTE.emerald} />
      <SceneHeader eyebrow="Sınıflandırma" title="Üç Farklı Tarihî Varlık" accent={PALETTE.navy} />

      {cards.map((card, i) => {
        const isCurrent = stage === i;
        return (
          <g key={card.title} transform={`translate(${80 + i * 380}, 168)`} opacity={1}>
            <rect
              width="340"
              height="422"
              rx="26"
              fill={card.soft}
              stroke={card.border}
              strokeWidth={isCurrent ? 3 : 2.5}
            />
            <InfoPill x={24} y={24} w={196} h={38} text={card.title} fill={card.color} fontSize={16} />
            {card.art}
            <text x="170" y="218" textAnchor="middle" fill={card.color} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
              {card.desc}
            </text>
            <line x1="28" y1="238" x2="312" y2="238" stroke={PALETTE.borderSoft} strokeWidth="2" />
            {card.examples.map((ex, idx) => (
              <g key={ex} transform={`translate(28, ${264 + idx * 46})`}>
                <rect width="284" height="36" rx="10" fill={PALETTE.card} stroke={PALETTE.borderSoft} strokeWidth="1.5" />
                <text x="16" y="24" fill={PALETTE.ink} fontSize="15" fontWeight="700" fontFamily={FONT_FAMILY}>
                  • {ex}
                </text>
              </g>
            ))}
          </g>
        );
      })}

      <g transform="translate(80, 616)">
        <rect width="1120" height="58" rx="18" fill={PALETTE.card} stroke={PALETTE.border} strokeWidth="2" />
        <text x="560" y="36" textAnchor="middle" fill={PALETTE.ink} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
          Tarihî mekân tek bir bina değil, insanların geçmişte yaşadığı ve iz bıraktığı alanlardır.
        </text>
      </g>
    </svg>
  );
}

/** SCENE 04 — Eser mi, nesne mi? Taşınabilirlik */
export function Scene04EserMiNesneMi(props: PreviewSceneProps) {
  const moveCoin = easeInOutCubic(cueProgress(props, 'müzeye taşıyabiliriz', 0.62, 0.88, 1.3));
  const showAnswer = hasReachedCue(props, 'Elbette Topkapı Sarayı', 0.58);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Eser mi Nesne mi">
      <SceneBackdrop id="s04" accent={PALETTE.amberDark} secondary={PALETTE.navy} />
      <SceneHeader eyebrow="Dikkat • Taşınabilirlik" title="Eser mi, Nesne mi?" accent={PALETTE.amberDark} />

      {/* Left: Topkapı Sarayı — immovable */}
      <g transform="translate(80, 166)">
        <rect width="530" height="350" rx="28" fill={PALETTE.blueSoft} stroke={PALETTE.navy} strokeWidth="2.5" />
        <InfoPill x={24} y={22} w={196} h={38} text="TARİHÎ ESER" fill={PALETTE.navy} fontSize={15} />
        {/* Anchor base */}
        <rect x="65" y="238" width="400" height="16" rx="8" fill={PALETTE.stoneDark} />
        <rect x="115" y="138" width="300" height="100" rx="6" fill="#e2e8f0" stroke={PALETTE.navy} strokeWidth="3" />
        <path d="M168,138 C168,82 260,82 260,138" fill={PALETTE.navy} />
        <path d="M275,138 C275,92 355,92 355,138" fill="#334155" />
        <rect x="246" y="170" width="38" height="68" rx="19" fill={PALETTE.navy} />
        <text x="265" y="286" textAnchor="middle" fill={PALETTE.navy} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          Topkapı Sarayı
        </text>
        <text x="265" y="316" textAnchor="middle" fill={PALETTE.body} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
          Bulunduğu yerde sabit • Taşınamaz yapı
        </text>
      </g>

      {/* Right: Selçuklu parası — moves into museum vitrine */}
      <g transform="translate(670, 166)">
        <rect width="530" height="350" rx="28" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="2.5" />
        <InfoPill x={24} y={22} w={196} h={38} text="TARİHÎ NESNE" fill={PALETTE.amberDark} fontSize={15} />

        {/* Destination museum vitrine */}
        <g transform="translate(310, 92)">
          <rect width="166" height="160" rx="16" fill="#f8fafc" stroke={PALETTE.blue} strokeWidth="2.5" strokeDasharray="8 6" />
          <rect x="18" y="128" width="130" height="20" rx="6" fill="#cbd5e1" />
          <text x="83" y="182" textAnchor="middle" fill={PALETTE.blueDark} fontSize="14" fontWeight="800" fontFamily={FONT_FAMILY}>
            Müze Vitrini
          </text>
        </g>

        {/* Moving arrow track */}
        <line x1="158" y1="168" x2="328" y2="168" stroke={PALETTE.amber} strokeWidth="3" strokeDasharray="8 6" />

        {/* Animated Selçuklu coin */}
        <g transform={`translate(${124 + moveCoin * 270}, 162)`}>
          <circle r="44" fill="#fde68a" stroke={PALETTE.amberDark} strokeWidth="4" />
          <circle r="32" fill="none" stroke={PALETTE.amberDark} strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="0,-18 14,0 0,18 -14,0" fill={PALETTE.amberDark} />
        </g>

        <text x="265" y="286" textAnchor="middle" fill={PALETTE.amberText} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          Selçuklu Parası
        </text>
        <text x="265" y="316" textAnchor="middle" fill={PALETTE.amberText} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
          Müze vitrinine taşınabilen eşya
        </text>
      </g>

      {/* Question / Answer bottom strip */}
      <g transform="translate(80, 548)">
        <rect
          width="1120"
          height="112"
          rx="24"
          fill={showAnswer ? PALETTE.emeraldSoft : PALETTE.card}
          stroke={showAnswer ? PALETTE.emerald : PALETTE.amber}
          strokeWidth="3"
        />
        {!showAnswer ? (
          <>
            <InfoPill x={28} y={36} w={172} h={40} text="DÜŞÜNELİM" fill={PALETTE.amberDark} fontSize={15} />
            <text x="224" y="64" fill={PALETTE.ink} fontSize="23" fontWeight="800" fontFamily={FONT_FAMILY}>
              Bir sarayı başka bir müzeye taşıyabilir miyiz? Peki eski bir parayı?
            </text>
          </>
        ) : (
          <>
            <InfoPill x={28} y={36} w={172} h={40} text="CEVAP" fill={PALETTE.emeraldDark} fontSize={15} />
            <text x="224" y="64" fill={PALETTE.emeraldText} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
              Saray taşınamaz (tarihî eser); eski para ise koruma altında taşınabilir (tarihî nesne).
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

/** SCENE 05 — UNESCO ile tanışalım */
export function Scene05UnescoIleTanisalim(props: PreviewSceneProps) {
  const showTurkey = hasReachedCue(props, '16 Kasım 1945', 0.62);
  const pulse = Number((1 + Math.sin(props.sceneTime * 3) * 0.14).toFixed(2));

  const dots = [
    { cx: 315, cy: 400, label: 'Peru' },
    { cx: 590, cy: 266, label: 'Avrupa' },
    { cx: 655, cy: 292, label: 'Türkiye' },
    { cx: 1030, cy: 300, label: 'Japonya' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="UNESCO ile Tanışalım">
      <SceneBackdrop id="s05" accent={PALETTE.blue} secondary={PALETTE.navy} />
      <SceneHeader
        eyebrow="Uluslararası Koruma"
        title="UNESCO ile Tanışalım"
        accent={PALETTE.blueDark}
      />

      <WorldMapBackdrop x={80} y={144} w={1120} h={368} />

      {/* Connecting arcs */}
      <g fill="none" stroke={PALETTE.blue} strokeWidth="2" strokeDasharray="7 7" opacity="0.55">
        <path d="M655,292 Q485,210 315,400" />
        <path d="M655,292 Q845,200 1030,300" />
      </g>

      {/* World dots */}
      {dots.map((d) => {
        const isTr = d.label === 'Türkiye';
        return (
          <g key={d.label} transform={`translate(${d.cx}, ${d.cy})`}>
            <circle
              r={isTr ? 18 * pulse : 12}
              fill={isTr ? PALETTE.amber : PALETTE.blue}
              fillOpacity="0.22"
            />
            <circle r={isTr ? 9 : 7} fill={isTr ? PALETTE.amber : PALETTE.blueDark} stroke="#ffffff" strokeWidth="2.5" />
            <text
              y={isTr ? 28 : -16}
              textAnchor="middle"
              fill={PALETTE.ink}
              fontSize="14"
              fontWeight="800"
              fontFamily={FONT_FAMILY}
              paintOrder="stroke"
              stroke="#f0f9ff"
              strokeWidth="4"
            >
              {d.label}
            </text>
          </g>
        );
      })}

      {/* Unbranded international cultural center emblem card */}
      <g transform="translate(80, 534)">
        <rect width="540" height="128" rx="22" fill={PALETTE.card} stroke={PALETTE.blue} strokeWidth="2.5" />
        {/* Stylized temple/pillar icon */}
        <g transform="translate(30, 26)">
          <polygon points="34,0 68,20 0,20" fill={PALETTE.blueDark} />
          <rect x="8" y="24" width="10" height="36" rx="2" fill={PALETTE.blue} />
          <rect x="29" y="24" width="10" height="36" rx="2" fill={PALETTE.blue} />
          <rect x="50" y="24" width="10" height="36" rx="2" fill={PALETTE.blue} />
          <rect x="2" y="64" width="64" height="8" rx="2" fill={PALETTE.navy} />
        </g>
        <text x="122" y="50" fill={PALETTE.blueDark} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
          Eğitim, Bilim ve Kültür Kuruluşu
        </text>
        <text x="122" y="78" fill={PALETTE.body} fontSize="15" fontWeight="600" fontFamily={FONT_FAMILY}>
          Birleşmiş Milletler bünyesinde ülkeleri destekler.
        </text>
        <text x="122" y="102" fill={PALETTE.muted} fontSize="14" fontWeight="600" fontFamily={FONT_FAMILY}>
          Dünya Mirası & Somut Olmayan Miras listeleri ayrıdır.
        </text>
      </g>

      {/* Turkey founding member card */}
      <g transform="translate(650, 534)">
        <rect
          width="550"
          height="128"
          rx="22"
          fill={showTurkey ? PALETTE.amberSoft : PALETTE.card}
          stroke={PALETTE.amber}
          strokeWidth="2.5"
        />
        <InfoPill x={24} y={20} w={250} h={34} text="KURUCU ÜYE: 16 KASIM 1945" fill={PALETTE.amberDark} fontSize={13} />
        <text x="24" y="82" fill={PALETTE.ink} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
          Türkiye’de 22 Dünya Mirası Alanı
        </text>
        <text x="24" y="108" fill={PALETTE.amberText} fontSize="15" fontWeight="700" fontFamily={FONT_FAMILY}>
          36 Somut Olmayan Kültürel Miras Ögesi (Aralık 2026)
        </text>
      </g>
    </svg>
  );
}
