'use client';

import React from 'react';
import { cueStage, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  FONT_FAMILY,
  InfoPill,
  MapPin,
  PALETTE,
  SceneBackdrop,
  SceneHeader,
  TR_COORDS,
  TurkeyMapLayer,
  WorldMapBackdrop,
} from './shared';

/** SCENE 06 — Somut ve somut olmayan miras */
export function Scene06SomutVeSomutOlmayan(props: PreviewSceneProps) {
  const showAnswer = hasReachedCue(props, 'kuşaktan kuşağa aktarıldığı', 0.83);
  const steamRise = (props.sceneTime * 18) % 24;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Somut ve Somut Olmayan Miras">
      <SceneBackdrop id="s06" accent={PALETTE.violet} secondary={PALETTE.blue} />
      <SceneHeader eyebrow="Miras Türleri" title="Somut ve Somut Olmayan Miras" accent={PALETTE.violetDark} />

      {/* Left: Somut */}
      <g transform="translate(80, 158)">
        <rect width="540" height="362" rx="26" fill={PALETTE.blueSoft} stroke={PALETTE.blue} strokeWidth="2.5" />
        <InfoPill x={24} y={22} w={268} h={38} text="SOMUT KÜLTÜREL MİRAS" fill={PALETTE.blueDark} fontSize={14} />

        {/* Architectural landmark illustration */}
        <g transform="translate(150, 96)">
          <rect x="0" y="64" width="240" height="62" rx="6" fill="#dbeafe" stroke={PALETTE.navy} strokeWidth="2.5" />
          <path d="M56,64 C56,8 184,8 184,64" fill={PALETTE.navy} />
          <rect x="98" y="86" width="44" height="40" rx="22" fill={PALETTE.navy} />
        </g>

        <text x="270" y="258" textAnchor="middle" fill={PALETTE.blueDark} fontSize="19" fontWeight="900" fontFamily={FONT_FAMILY}>
          Fiziksel olarak görülebilir ve dokunulabilir
        </text>
        <text x="270" y="294" textAnchor="middle" fill={PALETTE.body} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
          • Tarihî yapılar  • Anıtlar  • Arkeolojik alanlar
        </text>
        <text x="270" y="324" textAnchor="middle" fill={PALETTE.muted} fontSize="14" fontWeight="600" fontFamily={FONT_FAMILY}>
          Örnek: Topkapı Sarayı, Efes Antik Kenti
        </text>
      </g>

      {/* Right: Somut Olmayan + Tea hospitality metaphor */}
      <g transform="translate(660, 158)">
        <rect width="540" height="362" rx="26" fill={PALETTE.violetSoft} stroke={PALETTE.violet} strokeWidth="2.5" />
        <InfoPill x={24} y={22} w={336} h={38} text="SOMUT OLMAYAN KÜLTÜREL MİRAS" fill={PALETTE.violetDark} fontSize={14} />

        {/* Tea glass & hospitality people */}
        <g transform="translate(115, 84)">
          {/* Saucer & tea glass */}
          <ellipse cx="155" cy="126" rx="44" ry="10" fill="#e9d5ff" stroke={PALETTE.violetDark} strokeWidth="2" />
          <path d="M132,122 C136,102 128,88 134,68 L176,68 C182,88 174,102 178,122 Z" fill="#dc2626" fillOpacity="0.82" stroke={PALETTE.violetDark} strokeWidth="2.5" />
          {/* Steam waves */}
          <path d={`M145,${60 - steamRise * 0.4} Q140,${46 - steamRise * 0.4} 148,${32 - steamRise * 0.4}`} fill="none" stroke={PALETTE.violet} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          <path d={`M165,${58 - steamRise * 0.5} Q172,${44 - steamRise * 0.5} 162,${30 - steamRise * 0.5}`} fill="none" stroke={PALETTE.violet} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          {/* Two stylized host/guest figures */}
          <circle cx="52" cy="64" r="18" fill={PALETTE.violetDark} />
          <path d="M22,126 C22,94 82,94 82,126 Z" fill={PALETTE.violet} />
          <circle cx="258" cy="64" r="18" fill={PALETTE.amberDark} />
          <path d="M228,126 C228,94 288,94 288,126 Z" fill={PALETTE.amber} />
        </g>

        <text x="270" y="258" textAnchor="middle" fill={PALETTE.violetDark} fontSize="19" fontWeight="900" fontFamily={FONT_FAMILY}>
          Bardak nesnedir; asıl miras misafirperverliktir
        </text>
        <text x="270" y="294" textAnchor="middle" fill={PALETTE.body} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
          • Gelenekler  • Halk oyunları  • Yemek kültürü
        </text>
        <text x="270" y="324" textAnchor="middle" fill={PALETTE.muted} fontSize="14" fontWeight="600" fontFamily={FONT_FAMILY}>
          • El sanatları  • Toplumsal uygulamalar
        </text>
      </g>

      {/* Bottom question / answer */}
      <g transform="translate(80, 548)">
        <rect
          width="1120"
          height="112"
          rx="24"
          fill={showAnswer ? PALETTE.emeraldSoft : PALETTE.card}
          stroke={showAnswer ? PALETTE.emerald : PALETTE.violet}
          strokeWidth="3"
        />
        {!showAnswer ? (
          <>
            <InfoPill x={28} y={36} w={172} h={40} text="DÜŞÜNELİM" fill={PALETTE.violetDark} fontSize={15} />
            <text x="224" y="64" fill={PALETTE.ink} fontSize="23" fontWeight="800" fontFamily={FONT_FAMILY}>
              Bir halk oyunu elle tutulabilir mi? Peki neden kültürel miras sayılır?
            </text>
          </>
        ) : (
          <>
            <InfoPill x={28} y={36} w={172} h={40} text="CEVAP" fill={PALETTE.emeraldDark} fontSize={15} />
            <text x="224" y="64" fill={PALETTE.emeraldText} fontSize="21" fontWeight="800" fontFamily={FONT_FAMILY}>
              Elle tutulmaz ama kuşaktan kuşağa aktarılarak toplumsal birlikteliği yaşatır.
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

/** SCENE 07 — Dünyanın ortak mirası: 4 örnek */
export function Scene07DunyaninOrtakMirasi(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Peru’da hazırlanan Ceviche', fallbackProgress: 0.28 },
    { phrase: 'Filistin’deki Dabkeh', fallbackProgress: 0.52 },
    { phrase: 'Hiroşima Barış Anıtı', fallbackProgress: 0.76 },
  ]);

  const danceBounce = Number((Math.abs(Math.sin(sceneTime * 4.5)) * 12).toFixed(2));
  const items = [
    { title: 'Mostar Köprüsü', place: 'Bosna Hersek', tag: 'Barış ve birliktelik simgesi', color: PALETTE.blueDark, soft: PALETTE.blueSoft, x: 580, y: 248 },
    { title: 'Ceviche', place: 'Peru', tag: 'Mutfak kültürü (Somut olmayan)', color: PALETTE.amberDark, soft: PALETTE.amberSoft, x: 315, y: 396 },
    { title: 'Dabkeh', place: 'Filistin', tag: 'Toplu halk oyunu (Birliktelik)', color: PALETTE.emeraldDark, soft: PALETTE.emeraldSoft, x: 646, y: 318 },
    { title: 'Hiroşima Barış Anıtı', place: 'Japonya', tag: '6 Ağustos 1945 • Dünya barışı', color: PALETTE.roseDark, soft: PALETTE.roseSoft, x: 1030, y: 298 },
  ];
  const current = items[Math.min(stage, items.length - 1)];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Dünyanın Ortak Mirası">
      <SceneBackdrop id="s07" accent={PALETTE.blue} secondary={PALETTE.emerald} />
      <SceneHeader eyebrow="Dünyadan Örnekler" title="Dünyanın Ortak Mirası" accent={PALETTE.blueDark} />

      {/* Left: World map locator */}
      <WorldMapBackdrop x={70} y={150} w={540} h={340} />
      {items.map((item, idx) => {
        const px = 70 + ((item.x - 80) / 1120) * 540;
        const py = 150 + ((item.y - 148) / 460) * 340;
        return (
          <g key={item.title} transform={`translate(${px}, ${py})`}>
            {idx === stage && <circle r="18" fill={item.color} fillOpacity="0.24" stroke={item.color} strokeWidth="2.5" />}
            <circle r={idx === stage ? 9 : 6} fill={item.color} stroke="#ffffff" strokeWidth="2" />
          </g>
        );
      })}

      {/* Right: Dynamic focused illustration for active world heritage example */}
      <g transform="translate(640, 150)">
        <rect width="570" height="340" rx="28" fill={current.soft} stroke={current.color} strokeWidth="3" />
        <InfoPill x={28} y={24} w={210} h={38} text={current.place} fill={current.color} fontSize={15} />

        {stage === 0 && (
          <g transform="translate(55, 110)">
            {/* Mostar stone arch bridge over river */}
            <rect x="0" y="106" width="460" height="36" rx="10" fill="#bae6fd" />
            <path d="M20,106 Q230,-30 440,106" fill="none" stroke={PALETTE.stoneDark} strokeWidth="22" />
            <path d="M20,106 Q230,-30 440,106" fill="none" stroke="#e7e5e4" strokeWidth="14" />
            <line x1="20" y1="68" x2="440" y2="68" stroke={PALETTE.stoneDark} strokeWidth="5" />
          </g>
        )}

        {stage === 1 && (
          <g transform="translate(285, 165)">
            {/* Ceviche bowl */}
            <ellipse cx="0" cy="40" rx="126" ry="30" fill="#ffffff" stroke={PALETTE.amberDark} strokeWidth="3" />
            <path d="M-126,10 C-126,84 126,84 126,10 Z" fill="#fef3c7" stroke={PALETTE.amberDark} strokeWidth="3" />
            <circle cx="-36" cy="14" r="14" fill="#fb923c" />
            <circle cx="8" cy="10" r="14" fill="#84cc16" />
            <circle cx="44" cy="18" r="12" fill="#f87171" />
            <circle cx="-12" cy="24" r="10" fill="#a855f7" />
          </g>
        )}

        {stage === 2 && (
          <g transform="translate(80, 118)">
            {/* Dabkeh dancers holding hands */}
            {[0, 1, 2, 3, 4].map((dIdx) => {
              const bx = 46 + dIdx * 84;
              const by = 40 - (dIdx % 2 === 0 ? danceBounce : danceBounce * 0.5);
              return (
                <g key={dIdx} transform={`translate(${bx}, ${by})`}>
                  <circle cx="0" cy="0" r="14" fill={PALETTE.emeraldDark} />
                  <rect x="-10" y="16" width="20" height="44" rx="8" fill={PALETTE.emerald} />
                  {dIdx < 4 && (
                    <line x1="10" y1="26" x2="74" y2="26" stroke={PALETTE.emeraldDark} strokeWidth="4" strokeLinecap="round" />
                  )}
                </g>
              );
            })}
            <line x1="20" y1="114" x2="400" y2="114" stroke={PALETTE.emeraldDark} strokeWidth="2.5" strokeDasharray="8 6" />
          </g>
        )}

        {stage === 3 && (
          <g transform="translate(285, 162)">
            {/* Hiroshima Peace Memorial Dome (respectful, serene) */}
            <rect x="-110" y="34" width="220" height="22" rx="6" fill="#cbd5e1" />
            <rect x="-64" y="-12" width="128" height="46" rx="4" fill="#e2e8f0" stroke={PALETTE.stoneDark} strokeWidth="2.5" />
            <path d="M-46,-12 C-46,-62 46,-62 46,-12" fill="none" stroke={PALETTE.roseDark} strokeWidth="4" />
            <line x1="0" y1="-60" x2="0" y2="-12" stroke={PALETTE.roseDark} strokeWidth="3" />
            <line x1="-26" y1="-52" x2="-20" y2="-12" stroke={PALETTE.roseDark} strokeWidth="2.5" />
            <line x1="26" y1="-52" x2="20" y2="-12" stroke={PALETTE.roseDark} strokeWidth="2.5" />
            <text x="0" y="88" textAnchor="middle" fill={PALETTE.roseText} fontSize="14" fontWeight="700" fontFamily={FONT_FAMILY}>
              6 Ağustos 1945’i anma ve dünya barışı çağrısı
            </text>
          </g>
        )}

        <text x="285" y="294" textAnchor="middle" fill={PALETTE.ink} fontSize="24" fontWeight="900" fontFamily={FONT_FAMILY}>
          {current.title}
        </text>
        <text x="285" y="322" textAnchor="middle" fill={current.color} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
          {current.tag}
        </text>
      </g>

      {/* Bottom 4 quick selector chips (all opacity: 1) */}
      <g transform="translate(70, 524)">
        {items.map((item, i) => (
          <g key={item.title} transform={`translate(${i * 290}, 0)`}>
            <rect
              width="270"
              height="108"
              rx="20"
              fill={item.soft}
              stroke={item.color}
              strokeWidth={i === stage ? 3 : 2.5}
            />
            <text x="20" y="42" fill={item.color} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
              {item.title}
            </text>
            <text x="20" y="68" fill={PALETTE.ink} fontSize="14" fontWeight="700" fontFamily={FONT_FAMILY}>
              {item.place}
            </text>
            <text x="20" y="92" fill={PALETTE.muted} fontSize="13" fontWeight="600" fontFamily={FONT_FAMILY}>
              {item.tag}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** SCENE 08 — Türkiye'nin miras haritası */
export function Scene08TurkiyeninMirasHaritasi(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Nevşehir’de Kapadokya', fallbackProgress: 0.25 },
    { phrase: 'Denizli’de Pamukkale', fallbackProgress: 0.45 },
    { phrase: 'Antalya’da Karain', fallbackProgress: 0.65 },
    { phrase: 'Karabük’te Safranbolu', fallbackProgress: 0.82 },
  ]);

  const stops = [
    { key: 'adiyaman', ...TR_COORDS.adiyaman, color: PALETTE.amberDark, side: 'right' as const },
    { key: 'nevsehir', ...TR_COORDS.nevsehir, color: PALETTE.terracotta, side: 'top' as const },
    { key: 'denizli', ...TR_COORDS.denizli, color: PALETTE.blueDark, side: 'left' as const },
    { key: 'antalya', ...TR_COORDS.antalya, color: PALETTE.emeraldDark, side: 'bottom' as const },
    { key: 'karabuk', ...TR_COORDS.karabuk, color: PALETTE.violetDark, side: 'top' as const },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Türkiye'nin Miras Haritası">
      <SceneBackdrop id="s08" accent={PALETTE.amberDark} secondary={PALETTE.blue} />
      <SceneHeader eyebrow="Ülkemizden Örnekler" title="Türkiye’nin Miras Haritası" accent={PALETTE.amberDark} />

      <TurkeyMapLayer
        x={125}
        y={136}
        scale={1.02}
        highlightChildren={
          <g>
            {/* Dashed journey line */}
            <path
              d={`M${TR_COORDS.adiyaman.x},${TR_COORDS.adiyaman.y} L${TR_COORDS.nevsehir.x},${TR_COORDS.nevsehir.y} L${TR_COORDS.denizli.x},${TR_COORDS.denizli.y} L${TR_COORDS.antalya.x},${TR_COORDS.antalya.y} L${TR_COORDS.karabuk.x},${TR_COORDS.karabuk.y}`}
              fill="none"
              stroke={PALETTE.amber}
              strokeWidth="4"
              strokeDasharray="10 8"
            />
            {stops.map((s, idx) => (
              <MapPin
                key={s.key}
                cx={s.x}
                cy={s.y}
                label={s.label}
                sub={s.sub}
                color={s.color}
                active={idx <= stage}
                labelSide={s.side}
              />
            ))}
          </g>
        }
      />

      {/* Legend row */}
      <g transform="translate(80, 620)">
        {stops.map((s, i) => (
          <g key={s.key} transform={`translate(${i * 228}, 0)`}>
            <rect width="212" height="58" rx="16" fill={PALETTE.card} stroke={s.color} strokeWidth="2.5" />
            <text x="16" y="27" fill={s.color} fontSize="14" fontWeight="900" fontFamily={FONT_FAMILY}>
              {s.label}
            </text>
            <text x="16" y="47" fill={PALETTE.body} fontSize="13" fontWeight="700" fontFamily={FONT_FAMILY}>
              {s.sub}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** SCENE 09 — Nemrut Dağı */
export function Scene09NemrutDagi(props: PreviewSceneProps) {
  const climb = easeOutCubic(Math.min(1, props.progress * 1.15));
  const showScale = hasReachedCue(props, '10 metre', 0.45);
  const cameraY = 26 * (1 - climb);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Nemrut Dağı">
      <SceneBackdrop id="s09" accent={PALETTE.amberDark} secondary={PALETTE.stoneDark} />
      <SceneHeader eyebrow="Adıyaman • Kommagene Krallığı" title="Nemrut Dağı" accent={PALETTE.amberDark} />

      <g transform={`translate(0, ${cameraY})`}>
        {/* Sky sun disc */}
        <circle cx="960" cy="240" r="76" fill="#fde68a" opacity="0.65" />

        {/* Tumulus peak */}
        <path d="M160,550 L620,180 L1080,550 Z" fill="#d6d3d1" stroke={PALETTE.stoneDark} strokeWidth="3" />
        <path d="M290,550 L620,248 L950,550 Z" fill="#e7e5e4" opacity="0.65" />

        {/* Ground terrace */}
        <rect x="80" y="544" width="1120" height="32" rx="10" fill={PALETTE.stoneDark} />

        {/* Colossal stone statues */}
        {[290, 480, 670, 860].map((sx, idx) => (
          <g key={sx} transform={`translate(${sx}, ${idx === 1 || idx === 2 ? 290 : 320})`}>
            <rect x="-46" y="130" width="92" height={idx === 1 || idx === 2 ? 124 : 94} rx="8" fill="#a8a29e" stroke={PALETTE.stoneDark} strokeWidth="2.5" />
            <rect x="-34" y="42" width="68" height="94" rx="14" fill="#d6d3d1" stroke={PALETTE.stoneDark} strokeWidth="2.5" />
            <rect x="-24" y="-6" width="48" height="52" rx="18" fill="#e7e5e4" stroke={PALETTE.stoneDark} strokeWidth="2.5" />
            {/* Crown / headdress */}
            <polygon points="-24,-6 0,-36 24,-6" fill="#a8a29e" stroke={PALETTE.stoneDark} strokeWidth="2.5" />
            {/* Simple carved brow & nose */}
            <line x1="-12" y1="16" x2="-4" y2="16" stroke={PALETTE.stoneDark} strokeWidth="2.5" />
            <line x1="4" y1="16" x2="12" y2="16" stroke={PALETTE.stoneDark} strokeWidth="2.5" />
          </g>
        ))}

        {/* Scale comparison human */}
        <g transform="translate(1035, 502)">
          <circle cx="0" cy="-28" r="9" fill={PALETTE.navy} />
          <rect x="-7" y="-17" width="14" height="32" rx="6" fill={PALETTE.navy} />
          <line x1="-4" y1="15" x2="-6" y2="42" stroke={PALETTE.navy} strokeWidth="5" strokeLinecap="round" />
          <line x1="4" y1="15" x2="6" y2="42" stroke={PALETTE.navy} strokeWidth="5" strokeLinecap="round" />
          <text x="0" y="66" textAnchor="middle" fill={PALETTE.navy} fontSize="14" fontWeight="800" fontFamily={FONT_FAMILY}>
            İnsan (~1,7 m)
          </text>
        </g>

        {/* 10m measurement ruler */}
        {showScale && (
          <g transform="translate(185, 290)">
            <line x1="0" y1="0" x2="0" y2="254" stroke={PALETTE.roseDark} strokeWidth="4" />
            <line x1="-14" y1="0" x2="14" y2="0" stroke={PALETTE.roseDark} strokeWidth="4" />
            <line x1="-14" y1="254" x2="14" y2="254" stroke={PALETTE.roseDark} strokeWidth="4" />
            <rect x="-72" y="102" width="144" height="44" rx="14" fill={PALETTE.roseDark} />
            <text x="0" y="130" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
              ~10 metre
            </text>
          </g>
        )}
      </g>

      {/* Bottom fact bar */}
      <g transform="translate(80, 608)">
        <rect width="1120" height="68" rx="18" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="2.5" />
        <text x="560" y="42" textAnchor="middle" fill={PALETTE.amberText} fontSize="19" fontWeight="800" fontFamily={FONT_FAMILY}>
          Kommagene Krallığı’na ait dev taş heykeller ve arkadaki tümülüs (taş yığını)
        </text>
      </g>
    </svg>
  );
}

/** SCENE 10 — Kapadokya ve Pamukkale */
export function Scene10KapadokyaVePamukkale(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const focusRight = hasReachedCue(props, 'Pamukkale', 0.5);
  const waterDrop = (sceneTime * 60) % 100;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kapadokya ve Pamukkale">
      <SceneBackdrop id="s10" accent={PALETTE.blue} secondary={PALETTE.amber} />
      <SceneHeader eyebrow="Nevşehir & Denizli" title="Kapadokya ve Pamukkale" accent={PALETTE.blueDark} />

      {/* Left: Kapadokya & underground city cutaway */}
      <g transform="translate(80, 158)">
        <rect
          width="540"
          height="492"
          rx="26"
          fill={PALETTE.amberSoft}
          stroke={PALETTE.terracotta}
          strokeWidth={!focusRight ? 3 : 2.5}
        />
        <InfoPill x={24} y={22} w={278} h={38} text="Göreme & Kapadokya • Nevşehir" fill={PALETTE.terracotta} fontSize={14} />

        {/* Fairy chimneys */}
        <g transform="translate(0, 70)">
          <path d="M68,210 L82,88 L128,88 L142,210 Z" fill="#fed7aa" stroke={PALETTE.terracotta} strokeWidth="2.5" />
          <ellipse cx="105" cy="84" rx="34" ry="18" fill="#9a3412" />
          <path d="M180,210 L200,56 L262,56 L282,210 Z" fill="#fdba74" stroke={PALETTE.terracotta} strokeWidth="2.5" />
          <ellipse cx="231" cy="52" rx="44" ry="20" fill="#7c2d12" />
          <path d="M328,210 L346,102 L404,102 L422,210 Z" fill="#fed7aa" stroke={PALETTE.terracotta} strokeWidth="2.5" />
          <ellipse cx="375" cy="96" rx="38" ry="18" fill="#9a3412" />

          {/* Underground cutaway */}
          <rect x="34" y="210" width="472" height="148" rx="16" fill="#78350f" />
          <rect x="64" y="232" width="108" height="46" rx="10" fill="#fef3c7" stroke={PALETTE.amber} strokeWidth="2" />
          <rect x="214" y="256" width="112" height="52" rx="10" fill="#fef3c7" stroke={PALETTE.amber} strokeWidth="2" />
          <rect x="366" y="230" width="108" height="46" rx="10" fill="#fef3c7" stroke={PALETTE.amber} strokeWidth="2" />
          {/* Tunnels */}
          <path d="M172,256 L214,276 M326,276 L366,256 M270,210 L270,256" stroke="#fde68a" strokeWidth="8" strokeLinecap="round" />
        </g>

        <text x="270" y="452" textAnchor="middle" fill={PALETTE.amberText} fontSize="17" fontWeight="800" fontFamily={FONT_FAMILY}>
          Doğal + Kültürel miras • Yer altı yaşam alanları
        </text>
      </g>

      {/* Right: Pamukkale travertines */}
      <g transform="translate(660, 158)">
        <rect
          width="540"
          height="492"
          rx="26"
          fill={PALETTE.blueSoft}
          stroke={PALETTE.blue}
          strokeWidth={focusRight ? 3 : 2.5}
        />
        <InfoPill x={24} y={22} w={278} h={38} text="Pamukkale • Denizli" fill={PALETTE.blueDark} fontSize={14} />

        {/* Cascading white travertine terraces */}
        <g transform="translate(50, 96)">
          {[0, 1, 2, 3].map((step) => {
            const tx = step * 36;
            const ty = step * 62;
            const tw = 440 - step * 72;
            return (
              <g key={step}>
                <path
                  d={`M${tx},${ty + 52} Q${tx + tw / 2},${ty + 78} ${tx + tw},${ty + 52} L${tx + tw},${ty + 74} L${tx},${ty + 74} Z`}
                  fill="#ffffff"
                  stroke="#94a3b8"
                  strokeWidth="2.5"
                />
                <ellipse cx={tx + tw / 2} cy={ty + 46} rx={tw / 2 - 12} ry="18" fill="#7dd3fc" stroke="#0284c7" strokeWidth="2" />
              </g>
            );
          })}
          {/* Animated falling mineral water droplets */}
          {[0, 1, 2].map((d) => {
            const dy = ((waterDrop + d * 34) % 180) + 46;
            return <circle key={d} cx={220 + (d - 1) * 32} cy={dy} r="6" fill="#0ea5e9" />;
          })}
        </g>

        <text x="270" y="424" textAnchor="middle" fill={PALETTE.blueDark} fontSize="17" fontWeight="900" fontFamily={FONT_FAMILY}>
          Doğal miras • Su ve kalsiyum birikimi
        </text>
        <text x="270" y="452" textAnchor="middle" fill={PALETTE.body} fontSize="14" fontWeight="600" fontFamily={FONT_FAMILY}>
          Sıcak kaynak sularındaki kalsiyum beyaz basamakları oluşturur.
        </text>
      </g>
    </svg>
  );
}
