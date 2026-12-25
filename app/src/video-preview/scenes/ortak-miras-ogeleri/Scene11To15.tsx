'use client';

import React from 'react';
import { cueStage, hasReachedCue } from '../../timeline';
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
} from './shared';

/** SCENE 11 — Karain Mağarası ve Safranbolu */
export function Scene11KarainVeSafranbolu(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const focusSafran = hasReachedCue(props, 'Safranbolu', 0.5);
  const scanY = Number((128 + ((Math.sin(sceneTime * 1.4) + 1) / 2) * 185).toFixed(2));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Karain Mağarası ve Safranbolu">
      <SceneBackdrop id="s11" accent={PALETTE.stoneDark} secondary={PALETTE.amber} />
      <SceneHeader eyebrow="Antalya & Karabük" title="Karain Mağarası ve Safranbolu" accent={PALETTE.stoneDark} />

      {/* Left: Karain Cave layers & archaeologist scan */}
      <g transform="translate(80, 158)">
        <rect
          width="540"
          height="492"
          rx="26"
          fill={PALETTE.card}
          stroke={PALETTE.stoneDark}
          strokeWidth={!focusSafran ? 3 : 2.5}
        />
        <InfoPill x={24} y={22} w={278} h={38} text="Karain Mağarası • Antalya" fill={PALETTE.stoneDark} fontSize={14} />

        {/* Cave cutaway layers */}
        <g transform="translate(36, 92)">
          <path d="M0,260 L0,60 C80,-10 388,-10 468,60 L468,260 Z" fill="#57534e" />
          <path d="M46,260 L46,112 C120,42 348,42 422,112 L422,260 Z" fill="#e7e5e4" />
          {/* Soil strata */}
          <rect x="46" y="168" width="376" height="30" fill="#d6d3d1" />
          <rect x="46" y="198" width="376" height="32" fill="#a8a29e" />
          <rect x="46" y="230" width="376" height="30" fill="#78716c" />
          {/* Fossil icons */}
          <circle cx="150" cy="184" r="7" fill={PALETTE.amberDark} />
          <circle cx="290" cy="214" r="8" fill="#fef3c7" stroke={PALETTE.stoneDark} strokeWidth="2" />
          <rect x="198" y="240" width="44" height="10" rx="5" fill="#fde68a" />
          {/* Animated scan beam */}
          <line x1="50" y1={scanY - 70} x2="418" y2={scanY - 70} stroke={PALETTE.amber} strokeWidth="3" strokeDasharray="8 6" />
        </g>

        <text x="270" y="408" textAnchor="middle" fill={PALETTE.ink} fontSize="19" fontWeight="900" fontFamily={FONT_FAMILY}>
          Yaklaşık 500 bin yıl öncesine uzanan izler
        </text>
        <text x="270" y="438" textAnchor="middle" fill={PALETTE.body} fontSize="15" fontWeight="700" fontFamily={FONT_FAMILY}>
          Arkeologların kazı ve katman araştırmaları
        </text>
      </g>

      {/* Right: Safranbolu traditional timber houses */}
      <g transform="translate(660, 158)">
        <rect
          width="540"
          height="492"
          rx="26"
          fill={PALETTE.amberSoft}
          stroke={PALETTE.amberDark}
          strokeWidth={focusSafran ? 3 : 2.5}
        />
        <InfoPill x={24} y={22} w={278} h={38} text="Safranbolu Evleri • Karabük" fill={PALETTE.amberDark} fontSize={14} />

        {/* Two traditional Ottoman-era timber-framed houses */}
        <g transform="translate(56, 98)">
          {/* House 1 */}
          <polygon points="0,78 96,18 192,78" fill="#9a3412" />
          <rect x="14" y="78" width="164" height="176" fill="#fff7ed" stroke="#78350f" strokeWidth="3" />
          {/* Bay window overhang */}
          <rect x="4" y="106" width="184" height="72" fill="#fef3c7" stroke="#78350f" strokeWidth="3" />
          {[30, 82, 134].map((wx) => (
            <rect key={wx} x={wx} y="122" width="28" height="40" rx="4" fill="#93c5fd" stroke="#78350f" strokeWidth="2.5" />
          ))}
          <rect x="74" y="198" width="44" height="56" rx="4" fill="#92400e" />

          {/* House 2 */}
          <g transform="translate(218, 22)">
            <polygon points="0,68 96,14 192,68" fill="#b45309" />
            <rect x="14" y="68" width="164" height="164" fill="#fff7ed" stroke="#78350f" strokeWidth="3" />
            <rect x="6" y="96" width="180" height="66" fill="#fde68a" stroke="#78350f" strokeWidth="3" />
            {[30, 82, 134].map((wx) => (
              <rect key={wx} x={wx} y="110" width="28" height="36" rx="4" fill="#93c5fd" stroke="#78350f" strokeWidth="2.5" />
            ))}
            <rect x="76" y="182" width="40" height="50" rx="4" fill="#92400e" />
          </g>
        </g>

        <text x="270" y="408" textAnchor="middle" fill={PALETTE.amberText} fontSize="19" fontWeight="900" fontFamily={FONT_FAMILY}>
          Yaklaşık 2.000 geleneksel ahşap konut
        </text>
        <text x="270" y="438" textAnchor="middle" fill={PALETTE.body} fontSize="15" fontWeight="700" fontFamily={FONT_FAMILY}>
          Çıkmalar, pencereler ve çatılarla yaşayan mahalle kültürü
        </text>
      </g>
    </svg>
  );
}

/** SCENE 12 — Yaşayan miras: Çay kültürü */
export function Scene12CayKulturu(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const pourWave = Number((Math.sin(sceneTime * 4) * 3).toFixed(2));
  const steamOffset = (sceneTime * 22) % 28;
  const highlightHospitality = hasReachedCue(props, 'misafirperverliği', 0.65);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Çay Kültürü">
      <SceneBackdrop id="s12" accent={PALETTE.terracotta} secondary={PALETTE.amber} />
      <SceneHeader eyebrow="Somut Olmayan Miras" title="Yaşayan Miras: Çay Kültürü" accent={PALETTE.terracotta} />

      {/* Center warm dining scene */}
      <g transform="translate(120, 160)">
        <rect width="1040" height="378" rx="28" fill={PALETTE.amberSoft} stroke={PALETTE.terracotta} strokeWidth="2.5" />
        <InfoPill x={28} y={24} w={278} h={38} text="Türkiye ve Azerbaycan" fill={PALETTE.terracotta} fontSize={15} />

        {/* Table */}
        <rect x="140" y="274" width="760" height="24" rx="12" fill="#92400e" />
        <rect x="210" y="298" width="22" height="58" rx="6" fill="#78350f" />
        <rect x="808" y="298" width="22" height="58" rx="6" fill="#78350f" />

        {/* Three generations around the table */}
        {[
          { x: 250, label: 'Büyükanne / Dede', fill: PALETTE.navy },
          { x: 790, label: 'Anne / Baba', fill: PALETTE.emeraldDark },
          { x: 640, label: 'Çocuklar', fill: PALETTE.violetDark },
        ].map((p) => (
          <g key={p.label} transform={`translate(${p.x}, 148)`}>
            <circle cx="0" cy="0" r="24" fill={p.fill} />
            <path d="M-38,126 C-38,44 38,44 38,126 Z" fill={p.fill} fillOpacity="0.88" />
          </g>
        ))}

        {/* Pouring teapot & glass */}
        <g transform="translate(410, 118)">
          {/* Teapot tilted slightly */}
          <g transform={`translate(0, 0) rotate(${18 + pourWave})`}>
            <ellipse cx="0" cy="40" rx="46" ry="38" fill="#cbd5e1" stroke={PALETTE.navy} strokeWidth="3" />
            <path d="M42,36 L78,22 L76,34 L42,48 Z" fill="#94a3b8" stroke={PALETTE.navy} strokeWidth="2.5" />
            <path d="M-46,20 C-72,20 -72,62 -46,62" fill="none" stroke={PALETTE.navy} strokeWidth="6" />
          </g>
          {/* Tea stream */}
          <line x1="68" y1="60" x2="86" y2="122" stroke="#b91c1c" strokeWidth="5" strokeLinecap="round" />
          {/* Tea glass */}
          <g transform="translate(60, 102)">
            <ellipse cx="26" cy="52" rx="34" ry="8" fill="#fee2e2" stroke={PALETTE.roseDark} strokeWidth="2" />
            <path d="M8,48 C12,32 6,22 10,8 L42,8 C46,22 40,32 44,48 Z" fill="#dc2626" fillOpacity="0.88" stroke={PALETTE.navy} strokeWidth="2.5" />
            {/* Rising steam */}
            <path d={`M18,${0 - steamOffset * 0.4} Q12,${-12 - steamOffset * 0.4} 20,${-24 - steamOffset * 0.4}`} fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
            <path d={`M34,${-4 - steamOffset * 0.5} Q40,${-16 - steamOffset * 0.5} 32,${-28 - steamOffset * 0.5}`} fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Bottom 2 takeaway cards */}
      <g transform="translate(120, 566)">
        <rect width="500" height="94" rx="20" fill={PALETTE.card} stroke={PALETTE.terracotta} strokeWidth="2.5" />
        <text x="250" y="42" textAnchor="middle" fill={PALETTE.terracotta} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
          Misafirperverlik
        </text>
        <text x="250" y="70" textAnchor="middle" fill={PALETTE.body} fontSize="15" fontWeight="600" fontFamily={FONT_FAMILY}>
          Çay, misafiri karşılamanın en sıcak yoludur.
        </text>
      </g>
      <g transform="translate(660, 566)">
        <rect
          width="500"
          height="94"
          rx="20"
          fill={highlightHospitality ? PALETTE.emeraldSoft : PALETTE.card}
          stroke={PALETTE.emerald}
          strokeWidth="2.5"
        />
        <text x="250" y="42" textAnchor="middle" fill={PALETTE.emeraldDark} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
          Sosyal Etkileşim
        </text>
        <text x="250" y="70" textAnchor="middle" fill={PALETTE.body} fontSize="15" fontWeight="600" fontFamily={FONT_FAMILY}>
          Farklı kuşakları aynı sofrada bir araya getirir.
        </text>
      </g>
    </svg>
  );
}

/** SCENE 13 — Neden korumalıyız? Zamanın yıprattığı miras */
export function Scene13NedenKorumaliyiz(props: PreviewSceneProps) {
  const showRestore = hasReachedCue(props, 'korunması gerekir', 0.52);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Neden Korumalıyız">
      <SceneBackdrop id="s13" accent={PALETTE.roseDark} secondary={PALETTE.emerald} />
      <SceneHeader eyebrow="Koruma Bilinci" title="Neden Korumalıyız?" accent={PALETTE.roseDark} />

      {/* Left: Weathered building */}
      <g transform="translate(80, 168)">
        <rect width="530" height="368" rx="26" fill={PALETTE.roseSoft} stroke={PALETTE.rose} strokeWidth="2.5" />
        <InfoPill x={24} y={22} w={218} h={38} text="Yıpranan Miras" fill={PALETTE.roseDark} fontSize={15} />
        <g transform="translate(115, 96)">
          <rect x="0" y="46" width="300" height="162" rx="6" fill="#d6d3d1" stroke={PALETTE.stoneDark} strokeWidth="3" />
          <path d="M90,208 L90,118 C90,74 210,74 210,118 L210,208" fill="#57534e" />
          {/* Cracks */}
          <path d="M36,68 L58,108 L44,142 L68,184" fill="none" stroke={PALETTE.roseDark} strokeWidth="4" />
          <path d="M242,60 L226,96 L248,132 L222,172" fill="none" stroke={PALETTE.roseDark} strokeWidth="4" />
          <rect x="190" y="46" width="28" height="22" fill={PALETTE.roseSoft} />
        </g>
        <text x="265" y="336" textAnchor="middle" fill={PALETTE.roseText} fontSize="17" fontWeight="800" fontFamily={FONT_FAMILY}>
          Zaman • Hava koşulları • İhmal
        </text>
      </g>

      {/* Right: Protected & restored building */}
      <g transform="translate(670, 168)">
        <rect
          width="530"
          height="368"
          rx="26"
          fill={showRestore ? PALETTE.emeraldSoft : PALETTE.card}
          stroke={PALETTE.emerald}
          strokeWidth="2.5"
        />
        <InfoPill x={24} y={22} w={218} h={38} text="Korunan Miras" fill={PALETTE.emeraldDark} fontSize={15} />
        <g transform="translate(115, 96)">
          <rect x="0" y="46" width="300" height="162" rx="6" fill="#f8fafc" stroke={PALETTE.emeraldDark} strokeWidth="3" />
          <path d="M90,208 L90,118 C90,74 210,74 210,118 L210,208" fill={PALETTE.emeraldDark} />
          <rect x="-12" y="34" width="324" height="16" rx="4" fill={PALETTE.emerald} />
        </g>
        <text x="265" y="336" textAnchor="middle" fill={PALETTE.emeraldText} fontSize="17" fontWeight="800" fontFamily={FONT_FAMILY}>
          Özenli bakım ve onarım ile gelecek kuşaklara
        </text>
      </g>

      {/* Bottom message */}
      <g transform="translate(80, 568)">
        <rect width="1120" height="84" rx="22" fill={PALETTE.navy} />
        <text x="560" y="50" textAnchor="middle" fill="#ffffff" fontSize="21" fontWeight="800" fontFamily={FONT_FAMILY}>
          Ortak mirası kaybedersek geçmişimizi ve gelecek kuşakların hikâyesini de kaybederiz.
        </text>
      </g>
    </svg>
  );
}

/** SCENE 14 — Mirası kim koruyor? 1972/1983 ve kurumlar */
export function Scene14MirasiKimKoruyor(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: '16 Mart 1983', fallbackProgress: 0.28 },
    { phrase: 'Kültür ve Turizm Bakanlığı', fallbackProgress: 0.48 },
    { phrase: 'valilikler', fallbackProgress: 0.76 },
  ]);

  const group1 = [
    'T.C. Kültür ve Turizm Bakanlığı',
    'Vakıflar Genel Müdürlüğü',
    'Kültür Varlıkları ve Müzeler Genel Müdürlüğü',
  ];
  const group2 = [
    'Valilikler',
    'Yerel Yönetimler (Belediyeler)',
    'Sivil Toplum Kuruluşları (STK’ler)',
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Mirası Kim Koruyor">
      <SceneBackdrop id="s14" accent={PALETTE.navy} secondary={PALETTE.blue} />
      <SceneHeader eyebrow="Sözleşme ve Kurumlar" title="Mirası Kim Koruyor?" accent={PALETTE.navy} />

      {/* Top Timeline: 1972 -> 1983 */}
      <g transform="translate(80, 152)">
        <rect width="1120" height="122" rx="22" fill={PALETTE.card} stroke={PALETTE.blue} strokeWidth="2.5" />
        <line x1="200" y1="62" x2="920" y2="62" stroke={PALETTE.borderSoft} strokeWidth="6" strokeLinecap="round" />
        <line x1="200" y1="62" x2={stage >= 1 ? 760 : 420} y2="62" stroke={PALETTE.blueDark} strokeWidth="6" strokeLinecap="round" />

        <g transform="translate(200, 62)">
          <circle r="16" fill={PALETTE.blueDark} stroke="#ffffff" strokeWidth="4" />
          <text x="0" y="-26" textAnchor="middle" fill={PALETTE.blueDark} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
            1972
          </text>
          <text x="0" y="42" textAnchor="middle" fill={PALETTE.body} fontSize="14" fontWeight="700" fontFamily={FONT_FAMILY}>
            UNESCO Dünya Mirası Sözleşmesi
          </text>
        </g>

        <g transform="translate(760, 62)">
          <circle r="16" fill={PALETTE.amberDark} stroke="#ffffff" strokeWidth="4" />
          <text x="0" y="-26" textAnchor="middle" fill={PALETTE.amberDark} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
            16 Mart 1983
          </text>
          <text x="0" y="42" textAnchor="middle" fill={PALETTE.body} fontSize="14" fontWeight="700" fontFamily={FONT_FAMILY}>
            Türkiye sözleşmeyi kabul etti
          </text>
        </g>
      </g>

      {/* Two clean groups side by side */}
      <g transform="translate(80, 308)">
        <rect width="540" height="332" rx="24" fill={PALETTE.blueSoft} stroke={PALETTE.navy} strokeWidth={stage === 2 ? 3 : 2.5} />
        <InfoPill x={24} y={24} w={250} h={38} text="Merkezî Koruma Kurumları" fill={PALETTE.navy} fontSize={14} />
        {group1.map((item, idx) => (
          <g key={item} transform={`translate(24, ${90 + idx * 72})`}>
            <rect width="492" height="54" rx="14" fill={PALETTE.card} stroke={PALETTE.borderSoft} strokeWidth="2" />
            <text x="20" y="34" fill={PALETTE.ink} fontSize="17" fontWeight="800" fontFamily={FONT_FAMILY}>
              {idx + 1}. {item}
            </text>
          </g>
        ))}
      </g>

      <g transform="translate(660, 308)">
        <rect width="540" height="332" rx="24" fill={PALETTE.emeraldSoft} stroke={PALETTE.emeraldDark} strokeWidth={stage >= 3 ? 3 : 2.5} />
        <InfoPill x={24} y={24} w={278} h={38} text="Yerel ve Toplumsal Destek" fill={PALETTE.emeraldDark} fontSize={14} />
        {group2.map((item, idx) => (
          <g key={item} transform={`translate(24, ${90 + idx * 72})`}>
            <rect width="492" height="54" rx="14" fill={PALETTE.card} stroke={PALETTE.borderSoft} strokeWidth="2" />
            <text x="20" y="34" fill={PALETTE.ink} fontSize="17" fontWeight="800" fontFamily={FONT_FAMILY}>
              {idx + 1}. {item}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** SCENE 15 — Gelenekler nasıl yaşatılır? Giresun Çanakçı Islık Dili */
export function Scene15GeleneklerNasilYasatilir(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const waveShift = (sceneTime * 120) % 360;
  const showCourse = hasReachedCue(props, 'Halk Eğitimi Merkezlerinde', 0.55);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Gelenekler Nasıl Yaşatılır">
      <SceneBackdrop id="s15" accent={PALETTE.emeraldDark} secondary={PALETTE.blue} />
      <SceneHeader eyebrow="Giresun • Çanakçı" title="Gelenekler Nasıl Yaşatılır? — Islık Dili" accent={PALETTE.emeraldDark} />

      {/* Left: Mountain valley with whistle sound waves */}
      <g transform="translate(80, 158)">
        <rect width="700" height="398" rx="26" fill={PALETTE.blueSoft} stroke={PALETTE.emerald} strokeWidth="2.5" />
        <InfoPill x={24} y={22} w={218} h={38} text="Dağlık Vadi İletişimi" fill={PALETTE.emeraldDark} fontSize={14} />

        {/* Two green mountain slopes */}
        <path d="M0,398 L0,210 L210,330 L320,398 Z" fill="#86efac" stroke={PALETTE.emeraldDark} strokeWidth="2.5" />
        <path d="M700,398 L700,196 L480,330 L380,398 Z" fill="#4ade80" stroke={PALETTE.emeraldDark} strokeWidth="2.5" />

        {/* Caller person left */}
        <g transform="translate(116, 198)">
          <circle cx="0" cy="0" r="18" fill={PALETTE.navy} />
          <rect x="-12" y="20" width="24" height="48" rx="10" fill={PALETTE.navy} />
        </g>

        {/* Listener person right */}
        <g transform="translate(592, 184)">
          <circle cx="0" cy="0" r="18" fill={PALETTE.amberDark} />
          <rect x="-12" y="20" width="24" height="48" rx="10" fill={PALETTE.amberDark} />
        </g>

        {/* Traveling whistle sound arcs */}
        {[0, 1, 2].map((w) => {
          const x = 160 + ((waveShift + w * 120) % 360);
          return (
            <path
              key={w}
              d={`M${x},176 Q${x + 18},196 ${x},216`}
              fill="none"
              stroke={PALETTE.blueDark}
              strokeWidth="4"
              strokeLinecap="round"
            />
          );
        })}

        <text x="350" y="366" textAnchor="middle" fill={PALETTE.ink} fontSize="17" fontWeight="800" fontFamily={FONT_FAMILY}>
          Islık sesleri vadide yankılanarak uzak mesafeye ulaşır.
        </text>
      </g>

      {/* Right: Map & Halk Eğitimi course card */}
      <g transform="translate(810, 158)">
        <TurkeyMapLayer
          x={0}
          y={0}
          scale={0.38}
          highlightChildren={<MapPin cx={TR_COORDS.giresun.x} cy={TR_COORDS.giresun.y} label="Giresun" color={PALETTE.emeraldDark} active labelSide="left" />}
        />

        <g transform="translate(0, 210)">
          <rect
            width="390"
            height="188"
            rx="22"
            fill={showCourse ? PALETTE.emeraldSoft : PALETTE.card}
            stroke={PALETTE.emeraldDark}
            strokeWidth="2.5"
          />
          <InfoPill x={22} y={20} w={250} h={34} text="Halk Eğitimi Merkezleri" fill={PALETTE.emeraldDark} fontSize={14} />
          <text x="22" y="92" fill={PALETTE.ink} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
            Kurslarda yeni kuşaklara
          </text>
          <text x="22" y="120" fill={PALETTE.ink} fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
            uygulamalı öğretilir.
          </text>
          <text x="22" y="156" fill={PALETTE.emeraldText} fontSize="14" fontWeight="700" fontFamily={FONT_FAMILY}>
            Yaşatmak = Uygulamak + Öğretmek
          </text>
        </g>
      </g>

      {/* Core message bar */}
      <g transform="translate(80, 586)">
        <rect width="1120" height="72" rx="20" fill={PALETTE.navy} />
        <text x="560" y="44" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800" fontFamily={FONT_FAMILY}>
          Bir gelenek yalnızca anlatılarak değil, uygulanarak ve yeni kuşaklara öğretilerek yaşatılır.
        </text>
      </g>
    </svg>
  );
}
