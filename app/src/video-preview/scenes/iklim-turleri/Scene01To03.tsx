'use client';

import React from 'react';
import { cueProgress, cueStage, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AlertStrip, FONT_FAMILY, PALETTE, SceneBackdrop, SceneHeader } from './shared';

export function Scene01GizemliVadi(props: PreviewSceneProps) {
  const windOffset = ((props.sceneTime * 48) % 140).toFixed(1);
  const valleyFocus = easeOutCubic(cueProgress(props, 'küçük vadiye', 0.2, 0.45, 1.1));
  const showQuestion = hasReachedCue(props, 'sebebi ne olabilir', 0.48);
  const showTitle = hasReachedCue(props, 'İklim Türleri', 0.72);
  const zoom = (1 + valleyFocus * 0.08 - (showTitle ? 0.04 : 0)).toFixed(3);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full block">
      <SceneBackdrop id="s01" accent={PALETTE.blue} secondary={PALETTE.emerald} />

      {/* Top badge only — no greeting, no list in first 10s */}
      <g transform="translate(64, 34)">
        <rect x="0" y="0" width="184" height="32" rx="16" fill={PALETTE.navy} />
        <text
          x="92"
          y="21"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="14"
          fontWeight="700"
          fontFamily={FONT_FAMILY}
        >
          9. Sınıf • Coğrafya
        </text>
      </g>

      {/* Main landscape camera group */}
      <g transform={`translate(640, 390) scale(${zoom}) translate(-640, -390)`}>
        {/* Sky frame card */}
        <rect
          x="74"
          y="108"
          width="1132"
          height="460"
          rx="26"
          fill="#e0ecf8"
          stroke={PALETTE.border}
          strokeWidth="2.5"
        />

        {/* Cold outer ridges */}
        <path
          d="M 74,568 L 74,310 L 210,196 L 360,256 L 470,344 L 540,446 L 740,446 L 810,336 L 940,214 L 1090,262 L 1206,330 L 1206,568 Z"
          fill="#cbd5e1"
          stroke="#64748b"
          strokeWidth="2.5"
        />
        {/* Ridge snow/cold caps */}
        <path
          d="M 210,196 L 266,246 L 222,256 L 194,238 L 160,248 Z"
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="1.5"
        />
        <path
          d="M 940,214 L 998,266 L 952,276 L 916,258 L 882,268 Z"
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth="1.5"
        />

        {/* Sheltered green valley floor */}
        <path
          d="M 455,442 C 510,502 585,530 640,530 C 695,530 770,502 825,442 L 880,568 L 400,568 Z"
          fill="#bbf7d0"
          stroke={PALETTE.emeraldDark}
          strokeWidth="2.5"
        />
        <path
          d="M 520,492 C 565,522 615,528 640,528 C 665,528 715,522 760,492 L 792,568 L 488,568 Z"
          fill="#86efac"
        />

        {/* Simple trees in sheltered valley */}
        {[535, 585, 640, 695, 745].map((tx, i) => (
          <g key={`tree-${i}`} transform={`translate(${tx}, ${i % 2 === 0 ? 484 : 496})`}>
            <rect x="-4" y="8" width="8" height="22" rx="2" fill="#78350f" />
            <circle cx="0" cy="0" r="18" fill={PALETTE.emeraldDark} />
            <circle cx="-6" cy="-5" r="7" fill="#10b981" />
          </g>
        ))}

        {/* Moving wind streams above ridges */}
        <g transform={`translate(${windOffset}, 0)`} stroke={PALETTE.blueDark} strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.8">
          <path d="M 110,165 C 240,145 360,165 490,152" />
          <path d="M 420,192 C 560,174 710,186 860,172" />
          <path d="M 760,162 C 880,148 980,164 1090,152" />
        </g>

        {/* Cold & mild labels */}
        <g transform="translate(150, 290)">
          <rect x="0" y="0" width="166" height="58" rx="14" fill={PALETTE.blueSoft} stroke={PALETTE.blue} strokeWidth="2.5" />
          <text x="83" y="25" textAnchor="middle" fill={PALETTE.blueDark} fontSize="15" fontWeight="800" fontFamily={FONT_FAMILY}>
            Yüksek Sırtlar
          </text>
          <text x="83" y="46" textAnchor="middle" fill={PALETTE.ink} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
            Soğuk • Rüzgârlı
          </text>
        </g>

        <g transform="translate(556, 364)">
          <rect x="0" y="0" width="168" height="58" rx="14" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="2.5" />
          <text x="84" y="25" textAnchor="middle" fill={PALETTE.emeraldDark} fontSize="15" fontWeight="800" fontFamily={FONT_FAMILY}>
            Korunaklı Vadi
          </text>
          <text x="84" y="46" textAnchor="middle" fill={PALETTE.emeraldText} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
            Ilık • Yeşil
          </text>
        </g>
      </g>

      {/* Prediction question */}
      {showQuestion && !showTitle && (
        <g transform="translate(240, 588)">
          <rect x="0" y="0" width="800" height="72" rx="18" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="3" />
          <text x="400" y="44" textAnchor="middle" fill={PALETTE.amberText} fontSize="26" fontWeight="800" fontFamily={FONT_FAMILY}>
            Çevresi soğukken bu vadi neden yeşil?
          </text>
        </g>
      )}

      {/* Topic title reveal after hook */}
      {showTitle && (
        <g transform="translate(290, 588)">
          <rect x="0" y="0" width="700" height="76" rx="20" fill={PALETTE.navy} stroke={PALETTE.blue} strokeWidth="3" />
          <text x="350" y="49" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="800" fontFamily={FONT_FAMILY}>
            İklim Türleri
          </text>
        </g>
      )}
    </svg>
  );
}

export function Scene02MakroMikro(props: PreviewSceneProps) {
  const showMacro = hasReachedCue(props, 'makroklima denir', 0.14);
  const showMicro = hasReachedCue(props, 'mikroklima diyoruz', 0.34);
  const showAlert = hasReachedCue(props, 'Dikkat et', 0.5);
  const showCompare = hasReachedCue(props, 'kendin karşılaştır', 0.64);
  const showAnswer = hasReachedCue(props, 'geniş bir bölgenin', 0.84);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full block">
      <SceneBackdrop id="s02" accent={PALETTE.violet} secondary={PALETTE.blue} />
      <SceneHeader title="Makroklima ve Mikroklima" accent={PALETTE.violetDark} />

      {/* Two scale cards — always opacity: 1 once shown, no halo/scale */}
      {!showCompare ? (
        <g>
          {/* Macro card */}
          <g transform="translate(64, 152)">
            <rect x="0" y="0" width="540" height="330" rx="22" fill={PALETTE.blueSoft} stroke={PALETTE.blue} strokeWidth="2.8" />
            <circle cx="270" cy="148" r="98" fill="#dbeafe" stroke={PALETTE.blue} strokeWidth="3" strokeDasharray="8 6" />
            <circle cx="270" cy="148" r="62" fill="#bfdbfe" stroke={PALETTE.blueDark} strokeWidth="2.5" />
            <text x="270" y="155" textAnchor="middle" fill={PALETTE.navy} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
              Geniş Bölge
            </text>
            <text x="270" y="278" textAnchor="middle" fill={PALETTE.blueDark} fontSize="26" fontWeight="800" fontFamily={FONT_FAMILY}>
              Makroklima
            </text>
            <text x="270" y="308" textAnchor="middle" fill={PALETTE.body} fontSize="19" fontWeight="600" fontFamily={FONT_FAMILY}>
              {showMacro ? 'Geniş bölgenin genel iklimi' : 'Bölgesel iklim ölçeği'}
            </text>
          </g>

          {/* Magnifier connector */}
          {showMicro && (
            <g stroke={PALETTE.violetDark} strokeWidth="3" strokeDasharray="6 4">
              <line x1="604" y1="300" x2="676" y2="300" />
            </g>
          )}

          {/* Micro card */}
          <g transform="translate(676, 152)">
            <rect x="0" y="0" width="540" height="330" rx="22" fill={PALETTE.violetSoft} stroke={PALETTE.violet} strokeWidth="2.8" />
            <circle cx="270" cy="148" r="88" fill="#ede9fe" stroke={PALETTE.violet} strokeWidth="3" />
            <path d="M 196,176 L 236,122 L 270,156 L 304,118 L 344,176 Z" fill="#86efac" stroke={PALETTE.emeraldDark} strokeWidth="2.5" />
            <text x="270" y="210" textAnchor="middle" fill={PALETTE.violetDark} fontSize="16" fontWeight="800" fontFamily={FONT_FAMILY}>
              Korunaklı Küçük Vadi
            </text>
            <text x="270" y="278" textAnchor="middle" fill={PALETTE.violetDark} fontSize="26" fontWeight="800" fontFamily={FONT_FAMILY}>
              Mikroklima
            </text>
            <text x="270" y="308" textAnchor="middle" fill={PALETTE.body} fontSize="19" fontWeight="600" fontFamily={FONT_FAMILY}>
              {showMicro ? 'Dar alanda özel iklim sapması' : 'Yerel özel iklim ölçeği'}
            </text>
          </g>

          {showAlert && (
            <AlertStrip
              x={150}
              y={530}
              width={980}
              text="Mikroklima alanları genel iklimden belirgin sapmalar gösterir."
            />
          )}
        </g>
      ) : (
        <g transform="translate(120, 178)">
          <rect x="0" y="0" width="1040" height="128" rx="22" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="3" />
          <text x="520" y="46" textAnchor="middle" fill={PALETTE.amberDark} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
            KARŞILAŞTIR
          </text>
          <text x="520" y="88" textAnchor="middle" fill={PALETTE.ink} fontSize="28" fontWeight="800" fontFamily={FONT_FAMILY}>
            Alan boyutu ve yerel şart farkı nedir?
          </text>

          {showAnswer && (
            <g transform="translate(0, 176)">
              <rect x="0" y="0" width="496" height="184" rx="20" fill={PALETTE.blueSoft} stroke={PALETTE.blue} strokeWidth="2.8" />
              <text x="248" y="54" textAnchor="middle" fill={PALETTE.blueDark} fontSize="26" fontWeight="800" fontFamily={FONT_FAMILY}>
                Makroklima
              </text>
              <text x="248" y="102" textAnchor="middle" fill={PALETTE.ink} fontSize="22" fontWeight="700" fontFamily={FONT_FAMILY}>
                Geniş coğrafi bölge
              </text>
              <text x="248" y="138" textAnchor="middle" fill={PALETTE.body} fontSize="20" fontWeight="600" fontFamily={FONT_FAMILY}>
                Genel iklim karakteri
              </text>

              <rect x="544" y="0" width="496" height="184" rx="20" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="2.8" />
              <text x="792" y="54" textAnchor="middle" fill={PALETTE.emeraldDark} fontSize="26" fontWeight="800" fontFamily={FONT_FAMILY}>
                Mikroklima
              </text>
              <text x="792" y="102" textAnchor="middle" fill={PALETTE.ink} fontSize="22" fontWeight="700" fontFamily={FONT_FAMILY}>
                Dar ve korunaklı alan
              </text>
              <text x="792" y="138" textAnchor="middle" fill={PALETTE.emeraldText} fontSize="20" fontWeight="600" fontFamily={FONT_FAMILY}>
                Çevreden farklı özel şartlar
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

export function Scene03DunyaIklimKusaklari(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'ılıman iklimler', fallbackProgress: 0.36 },
    { phrase: 'soğuk iklimler', fallbackProgress: 0.7 },
  ]);

  const groupMeta = [
    {
      title: 'Sıcak İklimler',
      sub: 'Güneş ışınları dik / dike yakın',
      items: ['Ekvatoral', 'Savan', 'Çöl', 'Muson'],
      note: 'Yıl boyunca yüksek sıcaklık kuşağı',
      fill: PALETTE.amberSoft,
      border: PALETTE.amber,
      head: PALETTE.amberDark,
    },
    {
      title: 'Ilıman İklimler',
      sub: 'Orta kuşakta dengeli sıcaklıklar',
      items: ['Akdeniz', 'Okyanusal', 'Ilıman Karasal', 'Sert Karasal'],
      note: 'Not: Sert karasalda kışlar uzun ve çok soğuktur.',
      fill: PALETTE.emeraldSoft,
      border: PALETTE.emerald,
      head: PALETTE.emeraldDark,
    },
    {
      title: 'Soğuk İklimler',
      sub: 'Kutuplara yakın ve yüksek alanlar',
      items: ['Tundra', 'Kutup', 'Yüksek Dağ'],
      note: 'Yıl boyunca düşük sıcaklık kuşağı',
      fill: PALETTE.blueSoft,
      border: PALETTE.blue,
      head: PALETTE.blueDark,
    },
  ][stage];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full block">
      <SceneBackdrop id="s03" accent={groupMeta.border} secondary={PALETTE.blue} />
      <SceneHeader title="Dünyadaki İklim Kuşakları" accent={PALETTE.navy} />

      {/* Left: Latitude globe schematic */}
      <g transform="translate(300, 396)">
        <defs>
          <clipPath id="globe-clip-s03">
            <circle cx="0" cy="0" r="196" />
          </clipPath>
        </defs>

        <g clipPath="url(#globe-clip-s03)">
          {/* Base bands */}
          <rect x="-200" y="-200" width="400" height="400" fill="#e2e8f0" />
          {/* Cold bands */}
          <rect x="-200" y="-200" width="400" height="72" fill={stage === 2 ? '#7dd3fc' : '#cbd5e1'} />
          <rect x="-200" y="128" width="400" height="72" fill={stage === 2 ? '#7dd3fc' : '#cbd5e1'} />
          {/* Temperate bands */}
          <rect x="-200" y="-128" width="400" height="70" fill={stage === 1 ? '#6ee7b7' : '#d1fae5'} />
          <rect x="-200" y="58" width="400" height="70" fill={stage === 1 ? '#6ee7b7' : '#d1fae5'} />
          {/* Hot band */}
          <rect x="-200" y="-58" width="400" height="116" fill={stage === 0 ? '#fcd34d' : '#fef3c7'} />

          {/* Latitude lines */}
          <line x1="-200" y1="0" x2="200" y2="0" stroke={PALETTE.navy} strokeWidth="2.5" strokeDasharray="8 5" />
          <line x1="-200" y1="-58" x2="200" y2="-58" stroke="#64748b" strokeWidth="1.5" />
          <line x1="-200" y1="58" x2="200" y2="58" stroke="#64748b" strokeWidth="1.5" />
          <line x1="-200" y1="-128" x2="200" y2="-128" stroke="#64748b" strokeWidth="1.5" />
          <line x1="-200" y1="128" x2="200" y2="128" stroke="#64748b" strokeWidth="1.5" />
        </g>

        <circle cx="0" cy="0" r="196" fill="none" stroke={PALETTE.navy} strokeWidth="3.5" />
        <text x="0" y="-8" textAnchor="middle" fill={PALETTE.ink} fontSize="14" fontWeight="800" fontFamily={FONT_FAMILY}>
          EKVATOR
        </text>
        <text x="0" y="-154" textAnchor="middle" fill={PALETTE.ink} fontSize="13" fontWeight="800" fontFamily={FONT_FAMILY}>
          Kutup Kuşağı
        </text>
        <text x="0" y="-88" textAnchor="middle" fill={PALETTE.ink} fontSize="13" fontWeight="800" fontFamily={FONT_FAMILY}>
          Orta Kuşak
        </text>

        {/* Sun rays indicator for hot climate */}
        {stage === 0 && (
          <g stroke={PALETTE.amberDark} strokeWidth="3.5" strokeLinecap="round">
            <line x1="-256" y1="0" x2="-206" y2="0" />
            <line x1="-250" y1="-32" x2="-206" y2="-22" />
            <line x1="-250" y1="32" x2="-206" y2="22" />
          </g>
        )}
      </g>

      {/* Right: Active climate group card */}
      <g transform="translate(566, 200)">
        <rect
          x="0"
          y="0"
          width="642"
          height="390"
          rx="24"
          fill={groupMeta.fill}
          stroke={groupMeta.border}
          strokeWidth="3"
        />
        <text x="38" y="64" fill={groupMeta.head} fontSize="34" fontWeight="800" fontFamily={FONT_FAMILY}>
          {groupMeta.title}
        </text>
        <text x="38" y="100" fill={PALETTE.body} fontSize="20" fontWeight="600" fontFamily={FONT_FAMILY}>
          {groupMeta.sub}
        </text>

        <g transform="translate(38, 134)">
          {groupMeta.items.map((item, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            return (
              <g key={item} transform={`translate(${col * 288}, ${row * 86})`}>
                <rect
                  x="0"
                  y="0"
                  width="270"
                  height="64"
                  rx="14"
                  fill="#ffffff"
                  stroke={groupMeta.border}
                  strokeWidth="2.5"
                />
                <text
                  x="135"
                  y="40"
                  textAnchor="middle"
                  fill={PALETTE.ink}
                  fontSize="22"
                  fontWeight="800"
                  fontFamily={FONT_FAMILY}
                >
                  {item}
                </text>
              </g>
            );
          })}
        </g>

        <text x="38" y="352" fill={groupMeta.head} fontSize="18" fontWeight="700" fontFamily={FONT_FAMILY}>
          {groupMeta.note}
        </text>
      </g>
    </svg>
  );
}
