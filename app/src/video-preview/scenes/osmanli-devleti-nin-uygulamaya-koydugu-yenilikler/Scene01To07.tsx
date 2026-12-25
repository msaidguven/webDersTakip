'use client';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  hasReachedCue,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  C,
  FONT,
  GearWheel,
  HistoryBackdrop,
  MapCardFrame,
  ParchmentCard,
  PillBadge,
  SailShip,
  SceneTitle,
  StylizedEuroMedMap,
  r2,
} from './shared';

/* ── SAHNE 1: Açılış — Osmanlı'nın Pazarı Neden Değişti? ── */
export function Scene01OttomanBazaar(props: PreviewSceneProps) {
  const { progress } = props;
  const zoom = lerp(1, 1.07, easeInOutCubic(segment(progress, 0.05, 0.95)));
  const crateShift = lerp(160, 0, easeOutCubic(segment(progress, 0.12, 0.72)));
  const customerShift = lerp(0, 128, easeInOutCubic(segment(progress, 0.25, 0.85)));
  const questionP = easeOutCubic(cueProgress(props, 'eskisi', 0.35, 0.75, 0.6));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Osmanlı'nın Pazarı Neden Değişti?">
      <HistoryBackdrop id="s01" accent={C.amberDark} secondary={C.navy} />

      {/* Camera push-in container */}
      <g transform={`translate(640, 390) scale(${r2(zoom)}) translate(-640, -390)`}>
        {/* Ground / Bazaar cobbles */}
        <rect x="64" y="510" width="1152" height="126" rx="20" fill="#e2d6c0" stroke={C.landStroke} strokeWidth="2.5" />
        {[160, 280, 400, 520, 640, 760, 880, 1000, 1120].map((cx) => (
          <line key={cx} x1={cx} y1="510" x2={cx - 24} y2="636" stroke="#c8b698" strokeWidth="1.5" opacity="0.6" />
        ))}

        {/* Arched Ottoman Bazaar Background */}
        <path d="M 96 510 L 96 226 Q 290 120 484 226 L 484 510 Z" fill="#f5ebda" stroke={C.parchmentStroke} strokeWidth="3" />
        <path d="M 118 510 L 118 250 Q 290 158 462 250 L 462 510 Z" fill="#fffaf0" stroke="#d4b98d" strokeWidth="2" />

        {/* Shop awning */}
        <path d="M 88 260 L 492 260 L 508 296 L 72 296 Z" fill={C.navy} />
        {[96, 176, 256, 336, 416].map((ax) => (
          <rect key={ax} x={ax} y="260" width="38" height="36" fill={C.gold} fillOpacity="0.82" />
        ))}

        {/* Yerli kumaş tezgâhı */}
        <rect x="148" y="424" width="286" height="86" rx="8" fill="#8b5e34" stroke="#5c3a1d" strokeWidth="2.5" />
        {/* Handmade fabric rolls */}
        <rect x="166" y="392" width="66" height="32" rx="10" fill={C.roseDark} stroke="#881337" strokeWidth="1.8" />
        <rect x="242" y="388" width="66" height="36" rx="10" fill={C.amberDark} stroke="#78350f" strokeWidth="1.8" />
        <rect x="318" y="394" width="66" height="30" rx="10" fill={C.emeraldDark} stroke="#065f46" strokeWidth="1.8" />
        <text x="290" y="468" textAnchor="middle" fill="#fffbeb" fontSize="17" fontWeight="800" fontFamily={FONT}>
          Yerli El Tezgâhı Kumaşları
        </text>

        {/* Artisan silhouette (respectful schematic figure) */}
        <g transform="translate(292, 344)">
          <circle cx="0" cy="-24" r="17" fill="#334155" />
          <path d="M -18 -29 Q 0 -52 18 -29 Z" fill="#f8fbff" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M -28 42 Q -22 -4 0 -4 Q 22 -4 28 42 Z" fill="#1e3a5f" />
        </g>

        {/* Right: Incoming European Factory Crates */}
        <g transform={`translate(${760 + crateShift}, 340)`}>
          <ParchmentCard x={0} y={0} w={370} h={172} stroke={C.blueDark} fill={C.blueSoft} rx={16} />
          <text x="185" y="34" textAnchor="middle" fill={C.blueDark} fontSize="17" fontWeight="900" fontFamily={FONT}>
            Avrupa Fabrikasyon Kumaşları
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${28 + i * 110}, 58)`}>
              <rect width="92" height="72" rx="8" fill="#dbeafe" stroke={C.blueDark} strokeWidth="2" />
              <line x1="0" y1="36" x2="92" y2="36" stroke={C.blueDark} strokeWidth="1.5" />
              <line x1="46" y1="0" x2="46" y2="72" stroke={C.blueDark} strokeWidth="1.5" />
              <rect x="20" y="18" width="52" height="36" rx="4" fill="#eff6ff" stroke={C.blue} strokeWidth="1.5" />
              <text x="46" y="42" textAnchor="middle" fill={C.navy} fontSize="13" fontWeight="900" fontFamily={FONT}>
                UCUZ
              </text>
            </g>
          ))}
          <text x="185" y="156" textAnchor="middle" fill={C.body} fontSize="13" fontWeight="700" fontFamily={FONT}>
            Ticaret sandıklarıyla pazara giriş
          </text>
        </g>

        {/* Customers walking toward the right */}
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${545 + i * 64 + customerShift}, 456)`}>
            <circle cx="0" cy="-32" r="13" fill="#475569" />
            <path d="M -16 32 Q -12 -14 0 -14 Q 12 -14 16 32 Z" fill={i === 0 ? '#0369a1' : '#b45309'} />
            <path d="M 18 -6 L 34 -6 L 26 -14 M 34 -6 L 26 2" fill="none" stroke={C.navy} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}

        {/* Opening Hook Text (no definition list!) */}
        <g transform="translate(640, 108)" opacity={1}>
          <rect x="-250" y="-44" width="500" height="72" rx="36" fill={C.navy} stroke={C.gold} strokeWidth="3" />
          <text y="0" textAnchor="middle" fill="#fffbeb" fontSize="30" fontWeight="900" fontFamily={FONT}>
            Bir şeyler değişiyordu...
          </text>
          <rect
            x="-210"
            y="42"
            width="420"
            height="34"
            rx="17"
            fill={C.amberSoft}
            stroke={C.amberDark}
            strokeWidth="2"
            opacity={questionP > 0 ? 1 : 0.92}
          />
          <text y="64" textAnchor="middle" fill={C.amberInk} fontSize="15" fontWeight="800" fontFamily={FONT}>
            Temsilî Osmanlı Çarşısı • 17. yüzyıl sonu
          </text>
        </g>
      </g>
    </svg>
  );
}

/* ── SAHNE 2: Büyük Resim — Değişen Dünya ── */
export function Scene02ChangingWorld(props: PreviewSceneProps) {
  const tradeP = cueProgress(props, 'ticaret yolları', 0.12, 0.35, 0.7);
  const prodP = cueProgress(props, 'üretim biçimleri', 0.28, 0.52, 0.7);
  const sciP = cueProgress(props, 'bilimsel düşünce', 0.44, 0.68, 0.7);
  const polP = cueProgress(props, 'siyaset', 0.58, 0.82, 0.7);

  const items = [
    { label: 'Yeni Ticaret Yolları', sub: 'Okyanus rotaları', x: 76, y: 170, color: C.blueDark, bg: C.blueSoft, p: tradeP },
    { label: 'Bilim ve Düşünce', sub: 'Rönesans ve Reform', x: 76, y: 318, color: C.violetDark, bg: C.violetSoft, p: sciP },
    { label: 'Makineli Üretim', sub: 'Sanayi İnkılabı', x: 76, y: 466, color: C.amberDark, bg: C.amberSoft, p: prodP },
    { label: 'Milliyetçilik ve Siyaset', sub: 'Fransız İhtilali', x: 896, y: 466, color: C.roseDark, bg: C.roseSoft, p: polP },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Büyük Resim: Değişen Dünya">
      <HistoryBackdrop id="s02" accent={C.navy} secondary={C.blue} />
      <SceneTitle eyebrow="Büyük Resim" title="Dünya Değişiyordu" accent={C.navy} />

      <g transform="translate(410, 148)">
        <MapCardFrame x={0} y={0} w={800} h={440} title="Avrupa ve Osmanlı Coğrafyası" />
        <StylizedEuroMedMap showOttomanHighlight />

        {/* Dynamic focal beacons appearing as narrated */}
        <g opacity={tradeP > 0 ? 1 : 0.35}>
          <path d="M 185 215 Q 74 285 110 404" fill="none" stroke={C.blueDark} strokeWidth="4" strokeDasharray="10 6" />
          <circle cx="110" cy="316" r="11" fill={C.blueDark} stroke="#ffffff" strokeWidth="2.5" />
        </g>
        <g opacity={sciP > 0 ? 1 : 0.35}>
          <circle cx="322" cy="186" r="11" fill={C.violetDark} stroke="#ffffff" strokeWidth="2.5" />
        </g>
        <g opacity={prodP > 0 ? 1 : 0.35}>
          <circle cx="236" cy="118" r="11" fill={C.amberDark} stroke="#ffffff" strokeWidth="2.5" />
        </g>
        <g opacity={polP > 0 ? 1 : 0.35}>
          <circle cx="268" cy="166" r="11" fill={C.roseDark} stroke="#ffffff" strokeWidth="2.5" />
          <path d="M 278 172 L 430 206" fill="none" stroke={C.roseDark} strokeWidth="3" strokeDasharray="6 5" />
        </g>
      </g>

      {/* Four clear cards kept at full readability */}
      {items.map((it) => (
        <g key={it.label} transform={`translate(${it.x}, ${it.y})`}>
          <ParchmentCard x={0} y={0} w={308} h={116} stroke={it.color} fill={it.bg} rx={18} />
          <rect x="20" y="20" width="12" height="76" rx="6" fill={it.color} />
          <text x="48" y="54" fill={C.ink} fontSize="20" fontWeight="900" fontFamily={FONT}>
            {it.label}
          </text>
          <text x="48" y="84" fill={it.color} fontSize="15" fontWeight="700" fontFamily={FONT}>
            {it.sub}
          </text>
          <circle cx="278" cy="28" r="10" fill={it.p > 0.15 ? it.color : C.borderSoft} />
        </g>
      ))}
    </svg>
  );
}

/* ── SAHNE 3: Coğrafi Keşifler — Ticaret Yolları Değişiyor ── */
export function Scene03GeographicalDiscoveries(props: PreviewSceneProps) {
  const oceanP = easeInOutCubic(cueProgress(props, 'okyanuslara', 0.25, 0.72, 1.4));
  const incomeP = easeInOutCubic(cueProgress(props, 'gelir', 0.55, 0.92, 1.0));
  const shipX = lerp(218, 96, oceanP);
  const shipY = lerp(226, 392, oceanP);
  const medBar = lerp(180, 108, incomeP); // relative decline, never zero

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Coğrafi Keşifler">
      <HistoryBackdrop id="s03" accent={C.blueDark} secondary={C.amberDark} />
      <SceneTitle eyebrow="Coğrafi Keşifler" title="Ticaret Yolları Okyanuslara Kayıyor" accent={C.blueDark} />

      <g transform="translate(68, 138)">
        <MapCardFrame x={0} y={0} w={800} h={440} title="Eski ve Yeni Ticaret Rotaları" />
        <StylizedEuroMedMap showOttomanHighlight />

        {/* Traditional Silk & Spice routes */}
        <path
          d="M 744 218 L 630 226 L 542 232 L 424 252 L 328 242"
          fill="none"
          stroke={C.amberDark}
          strokeWidth="4"
          strokeDasharray="10 6"
          opacity="0.9"
        />
        <path
          d="M 748 310 L 610 318 L 538 296 L 434 268"
          fill="none"
          stroke="#92400e"
          strokeWidth="3.5"
          strokeDasharray="8 6"
          opacity="0.82"
        />
        <PillBadge x={538} y={178} w={172} label="İpek & Baharat Yolu" bg={C.amberDark} />

        {/* New Ocean Route drawn progressively */}
        <path
          d="M 216 218 C 122 250, 74 334, 118 410"
          fill="none"
          stroke={C.blueDark}
          strokeWidth="5"
          strokeDasharray="340"
          strokeDashoffset={r2((1 - Math.max(0.18, oceanP)) * 340)}
          strokeLinecap="round"
        />
        <SailShip x={shipX} y={shipY} scale={0.95} hull="#1e3a5f" sail="#e0f2fe" />
        <SailShip x={392} y={258} scale={0.65} hull="#78350f" sail="#fef3c7" />
        <PillBadge x={24} y={358} w={146} label="Yeni Okyanus Yolu" bg={C.blueDark} />
      </g>

      {/* Right panel: relative impact visualization */}
      <g transform="translate(902, 138)">
        <ParchmentCard x={0} y={0} w={310} h={440} stroke={C.blueDark} fill={C.card} rx={22} />
        <text x="26" y="46" fill={C.navy} fontSize="20" fontWeight="900" fontFamily={FONT}>
          Göreli Ticaret Değişimi
        </text>
        <text x="26" y="72" fill={C.body} fontSize="14" fontWeight="600" fontFamily={FONT}>
          Akdeniz ticareti tamamen bitmedi;
        </text>
        <text x="26" y="92" fill={C.body} fontSize="14" fontWeight="600" fontFamily={FONT}>
          eski ağırlığını göreli olarak kaybetti.
        </text>

        <text x="26" y="148" fill={C.amberDark} fontSize="15" fontWeight="800" fontFamily={FONT}>
          Akdeniz Yoğunluğu
        </text>
        <rect x="26" y="162" width="256" height="26" rx="13" fill="#e2e8f0" />
        <rect x="26" y="162" width={r2(medBar)} height="26" rx="13" fill={C.amberDark} />

        <text x="26" y="232" fill={C.blueDark} fontSize="15" fontWeight="800" fontFamily={FONT}>
          Okyanus Ticareti
        </text>
        <rect x="26" y="246" width="256" height="26" rx="13" fill="#e2e8f0" />
        <rect x="26" y="246" width={r2(lerp(80, 226, oceanP))} height="26" rx="13" fill={C.blueDark} />

        <rect x="26" y="314" width="258" height="96" rx="14" fill={C.amberSoft} stroke={C.amberDark} strokeWidth="2" />
        <text x="155" y="348" textAnchor="middle" fill={C.amberInk} fontSize="15" fontWeight="900" fontFamily={FONT}>
          Yeni yollar → Değişen ticaret
        </text>
        <text x="155" y="376" textAnchor="middle" fill={C.body} fontSize="13.5" fontWeight="700" fontFamily={FONT}>
          Osmanlı gümrük gelirleri
        </text>
        <text x="155" y="395" textAnchor="middle" fill={C.body} fontSize="13.5" fontWeight="700" fontFamily={FONT}>
          olumsuz etkilendi.
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 4: Rönesans ve Reform ── */
export function Scene04RenaissanceAndReform(props: PreviewSceneProps) {
  const renP = cueProgress(props, 'Rönesans', 0.05, 0.35, 0.8);
  const refP = cueProgress(props, 'Reform', 0.35, 0.65, 0.8);
  const orbitDeg = lerp(0, 360, progressSafe(props.progress));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Rönesans ve Reform">
      <HistoryBackdrop id="s04" accent={C.violetDark} secondary={C.amberDark} />
      <SceneTitle eyebrow="Düşünce ve Din Dünyası" title="Rönesans ve Reform Ayrı Süreçlerdi" accent={C.violetDark} />

      {/* Left: Rönesans */}
      <g transform="translate(68, 138)">
        <ParchmentCard x={0} y={0} w={552} h={430} stroke={C.violetDark} fill={C.violetSoft} rx={22} />
        <PillBadge x={26} y={24} w={172} label="RÖNESANS" bg={C.violetDark} />
        <text x="26" y="88" fill={C.ink} fontSize="22" fontWeight="900" fontFamily={FONT}>
          Bilim, Sanat ve Düşüncede Yenilenme
        </text>

        {/* Animated atomic/scientific observation visual */}
        <g transform="translate(150, 224)">
          <circle r="76" fill="#ffffff" stroke={C.violetDark} strokeWidth="2.5" />
          <ellipse cx="0" cy="0" rx="58" ry="24" fill="none" stroke={C.violet} strokeWidth="2" transform={`rotate(${r2(orbitDeg * 0.4)})`} />
          <ellipse cx="0" cy="0" rx="58" ry="24" fill="none" stroke={C.blueDark} strokeWidth="2" transform={`rotate(${r2(60 - orbitDeg * 0.3)})`} />
          <circle r="11" fill={C.violetDark} />
        </g>

        {/* Open book & brush icons */}
        <g transform="translate(290, 148)">
          <rect x="0" y="0" width="224" height="62" rx="14" fill="#ffffff" stroke={C.violetDark} strokeWidth="2" />
          <text x="20" y="38" fill={C.violetInk} fontSize="18" fontWeight="800" fontFamily={FONT}>
            Akıl, Gözlem ve Deney
          </text>
          <rect x="0" y="78" width="224" height="62" rx="14" fill="#ffffff" stroke={C.violetDark} strokeWidth="2" />
          <text x="20" y="116" fill={C.violetInk} fontSize="18" fontWeight="800" fontFamily={FONT}>
            Sanat ve Edebiyat Eserleri
          </text>
        </g>

        <text x="26" y="392" fill={C.body} fontSize="15" fontWeight="700" fontFamily={FONT}>
          {renP > 0 ? 'Avrupa bilimde ve sanatta hız kazandı.' : 'Avrupa’da düşünce dünyası değişti.'}
        </text>
      </g>

      {/* Right: Reform */}
      <g transform="translate(660, 138)">
        <ParchmentCard x={0} y={0} w={552} h={430} stroke={C.amberDark} fill={C.amberSoft} rx={22} />
        <PillBadge x={26} y={24} w={152} label="REFORM" bg={C.amberDark} />
        <text x="26" y="88" fill={C.ink} fontSize="22" fontWeight="900" fontFamily={FONT}>
          Dinî Bölünmeler ve Mezhep Çatışmaları
        </text>

        {/* Split Europe schematic */}
        <g transform="translate(46, 130)">
          <rect x="0" y="0" width="210" height="148" rx="18" fill="#fef3c7" stroke={C.amberDark} strokeWidth="2.5" />
          <text x="105" y="64" textAnchor="middle" fill={C.amberInk} fontSize="18" fontWeight="900" fontFamily={FONT}>
            Katolik
          </text>
          <text x="105" y="92" textAnchor="middle" fill={C.body} fontSize="14" fontWeight="700" fontFamily={FONT}>
            Kilise otoritesi sarsıldı
          </text>

          <line x1="230" y1="8" x2="230" y2="140" stroke={C.roseDark} strokeWidth="4" strokeDasharray="8 6" />

          <rect x="250" y="0" width="210" height="148" rx="18" fill="#fff1f2" stroke={C.roseDark} strokeWidth="2.5" />
          <text x="355" y="64" textAnchor="middle" fill={C.roseInk} fontSize="18" fontWeight="900" fontFamily={FONT}>
            Protestan
          </text>
          <text x="355" y="92" textAnchor="middle" fill={C.body} fontSize="14" fontWeight="700" fontFamily={FONT}>
            Yeni mezhepler doğdu
          </text>
        </g>

        <rect x="46" y="302" width="460" height="92" rx="14" fill="#ffffff" stroke={C.emeraldDark} strokeWidth="2" />
        <text x="66" y="336" fill={C.emeraldDark} fontSize="16" fontWeight="900" fontFamily={FONT}>
          Osmanlı Siyasetine Etkisi
        </text>
        <text x="66" y="364" fill={C.body} fontSize="14" fontWeight="700" fontFamily={FONT}>
          {refP > 0
            ? 'Avrupa’daki mezhep çatışmaları, bazı dönemlerde Osmanlı’nın'
            : 'Osmanlı aynı dinî çatışmaları yaşamadı;'}
        </text>
        <text x="66" y="384" fill={C.body} fontSize="14" fontWeight="700" fontFamily={FONT}>
          siyasi ve askerî hareket alanını genişletti.
        </text>
      </g>
    </svg>
  );
}

function progressSafe(p: number): number {
  return Math.max(0, Math.min(1, p));
}

/* ── SAHNE 5: Sanayi İnkılabı — El Tezgâhından Fabrikaya ── */
export function Scene05IndustrialRevolution(props: PreviewSceneProps) {
  const { progress } = props;
  const gearAngle = progress * 420;
  const shuttleX = Number((Math.sin(progress * Math.PI * 6) * 44).toFixed(2));
  const fabricOffset = (progress * 180) % 44;
  const shipMove = easeInOutCubic(cueProgress(props, 'pazarlarına', 0.48, 0.88, 1.0));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sanayi İnkılabı">
      <HistoryBackdrop id="s05" accent={C.amberDark} secondary={C.blueDark} />
      <SceneTitle eyebrow="Sanayi İnkılabı" title="El Tezgâhından Buharlı Fabrikaya" accent={C.amberDark} />

      {/* Left: Hand loom */}
      <g transform="translate(68, 134)">
        <ParchmentCard x={0} y={0} w={540} h={338} stroke={C.amberDark} fill={C.amberSoft} rx={22} />
        <PillBadge x={24} y={22} w={218} label="OSMANLI • EL TEZGÂHI" bg={C.amberDark} />
        <g transform="translate(270, 178)">
          <rect x="-130" y="-76" width="260" height="148" rx="8" fill="#fef3c7" stroke="#78350f" strokeWidth="6" />
          {[-90, -45, 0, 45, 90].map((lx) => (
            <line key={lx} x1={lx} y1="-72" x2={lx} y2="68" stroke="#b45309" strokeWidth="2" opacity="0.65" />
          ))}
          <rect x={r2(shuttleX - 24)} y="-12" width="48" height="24" rx="12" fill={C.roseDark} />
          <rect x="-120" y="24" width="240" height="40" fill={C.amberDark} fillOpacity="0.35" />
        </g>
        <text x="270" y="302" textAnchor="middle" fill={C.amberInk} fontSize="18" fontWeight="900" fontFamily={FONT}>
          El emeği • Daha yavaş ve sınırlı üretim
        </text>
      </g>

      {/* Right: Steam factory */}
      <g transform="translate(672, 134)">
        <ParchmentCard x={0} y={0} w={540} h={338} stroke={C.blueDark} fill={C.blueSoft} rx={22} />
        <PillBadge x={24} y={22} w={236} label="AVRUPA • BUHARLI FABRİKA" bg={C.blueDark} />
        {/* Gears */}
        <GearWheel cx={128} cy={146} r={34} angleDeg={gearAngle} fill="#93c5fd" stroke={C.navy} />
        <GearWheel cx={196} cy={176} r={26} angleDeg={-gearAngle * 1.25} fill="#bfdbfe" stroke={C.navy} />
        {/* Conveyor belt producing multiple bolts */}
        <rect x="254" y="182" width="246" height="26" rx="13" fill="#334155" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={r2(264 + ((i * 46 + fabricOffset) % 210))}
            y="148"
            width="30"
            height="34"
            rx="6"
            fill={C.blueDark}
            stroke="#eff6ff"
            strokeWidth="1.5"
          />
        ))}
        {/* Chimney steam */}
        <rect x="440" y="74" width="28" height="72" fill="#475569" rx="4" />
        <circle cx="454" cy={r2(58 - (progress * 18) % 14)} r="12" fill="#cbd5e1" opacity="0.85" />
        <circle cx="470" cy={r2(44 - (progress * 22) % 14)} r="15" fill="#e2e8f0" opacity="0.7" />
        <text x="270" y="302" textAnchor="middle" fill={C.blueDark} fontSize="18" fontWeight="900" fontFamily={FONT}>
          Seri üretim • Çok sayıda ve ucuz ürün
        </text>
      </g>

      {/* Bottom flow bar */}
      <g transform="translate(68, 502)">
        <ParchmentCard x={0} y={0} w={1144} h={118} stroke={C.navy} fill={C.card} rx={20} />
        <g transform={`translate(${r2(lerp(80, 390, shipMove))}, 64)`}>
          <SailShip x={0} y={0} scale={0.9} hull={C.navy} sail="#e0f2fe" />
        </g>
        <text x="640" y="54" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900" fontFamily={FONT}>
          Ucuz Avrupa malları Osmanlı pazarlarına girdi
        </text>
        <text x="640" y="88" textAnchor="middle" fill={C.body} fontSize="17" fontWeight="700" fontFamily={FONT}>
          El emeğiyle üretim yapan yerli esnaf rekabette zorlandı.
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 6: Fransız İhtilali — Milliyetçilik Yayılıyor ── */
export function Scene06FrenchRevolution(props: PreviewSceneProps) {
  const waveP = easeOutCubic(cueProgress(props, 'milliyetçilik', 0.2, 0.85, 1.8));
  const waveR1 = 26 + waveP * 145;
  const waveR2 = 16 + waveP * 92;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Fransız İhtilali">
      <HistoryBackdrop id="s06" accent={C.roseDark} secondary={C.navy} />
      <SceneTitle eyebrow="1789 • Fransız İhtilali" title="Milliyetçilik Fikri Çok Uluslu Yapıyı Zorladı" accent={C.roseDark} />

      <g transform="translate(68, 138)">
        <MapCardFrame x={0} y={0} w={800} h={440} title="Fikir Dalgalarının Yayılışı (Temsilî)" />
        <StylizedEuroMedMap showOttomanHighlight />

        {/* Expanding idea waves originating from France */}
        <circle cx="256" cy="176" r={r2(waveR1)} fill="none" stroke={C.roseDark} strokeWidth="3.5" opacity={r2(Math.max(0.18, 0.9 - waveP * 0.55))} />
        <circle cx="256" cy="176" r={r2(waveR2)} fill="none" stroke={C.rose} strokeWidth="2.5" strokeDasharray="8 6" opacity="0.85" />
        <circle cx="256" cy="176" r="14" fill={C.roseDark} stroke="#ffffff" strokeWidth="3" />
        <PillBadge x={182} y={120} w={148} label="1789 • Fransa" bg={C.roseDark} />

        {/* Unrest markers on schematic Balkans / multi-ethnic regions */}
        {[
          { x: 432, y: 196 },
          { x: 454, y: 218 },
          { x: 420, y: 228 },
        ].map((pt, i) => (
          <g key={i} transform={`translate(${pt.x}, ${pt.y})`}>
            <circle r={(8 + Math.sin(props.progress * Math.PI * 4 + i) * 3).toFixed(2)} fill={C.amberDark} fillOpacity="0.85" stroke="#fffbeb" strokeWidth="2" />
          </g>
        ))}
      </g>

      <g transform="translate(902, 138)">
        <ParchmentCard x={0} y={0} w={310} h={440} stroke={C.roseDark} fill={C.roseSoft} rx={22} />
        <PillBadge x={24} y={24} w={180} label="YAYILAN FİKİRLER" bg={C.roseDark} />
        {['Özgürlük', 'Eşitlik', 'Milliyetçilik'].map((idea, idx) => (
          <g key={idea} transform={`translate(24, ${82 + idx * 62})`}>
            <rect width="262" height="48" rx="14" fill="#ffffff" stroke={C.roseDark} strokeWidth="2" />
            <text x="131" y="31" textAnchor="middle" fill={C.roseInk} fontSize="19" fontWeight="900" fontFamily={FONT}>
              {idea}
            </text>
          </g>
        ))}
        <rect x="24" y="294" width="262" height="122" rx="16" fill="#ffffff" stroke={C.navy} strokeWidth="2" />
        <text x="155" y="328" textAnchor="middle" fill={C.navy} fontSize="16" fontWeight="900" fontFamily={FONT}>
          Osmanlı’ya Etkisi
        </text>
        <text x="155" y="356" textAnchor="middle" fill={C.body} fontSize="13.5" fontWeight="700" fontFamily={FONT}>
          Çok uluslu yapıda bazı toplulukların
        </text>
        <text x="155" y="376" textAnchor="middle" fill={C.body} fontSize="13.5" fontWeight="700" fontFamily={FONT}>
          bağımsızlık talepleri arttı; siyasi
        </text>
        <text x="155" y="396" textAnchor="middle" fill={C.body} fontSize="13.5" fontWeight="700" fontFamily={FONT}>
          bütünlük zorlanmaya başladı.
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 7: Karşılaştırma — Ekonomik mi, Siyasi mi? ── */
export function Scene07EconomicOrPolitical(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Fransız İhtilali', fallbackProgress: 0.28 },
    { phrase: 'Peki', fallbackProgress: 0.58 },
  ]);
  const showAnswer = hasReachedCue(props, 'Doğru cevap', 0.90, 1);

  const indSteps = ['Fabrika', 'Ucuz ürün', 'Osmanlı pazarı', 'Yerli esnaf'];
  const frSteps = ['Milliyetçilik', 'Bağımsızlık', 'İsyanlar', 'Siyasi bütünlük'];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Karşılaştırma: Ekonomik mi, Siyasi mi?">
      <HistoryBackdrop id="s07" accent={C.blueDark} secondary={C.roseDark} />
      <SceneTitle eyebrow="Karşılaştırma" title="Ekonomik mi, Siyasi mi?" accent={C.navy} />

      {/* Economic chain */}
      <g transform="translate(68, 134)">
        <ParchmentCard x={0} y={0} w={552} h={286} stroke={C.amberDark} fill={C.amberSoft} rx={22} />
        <PillBadge x={24} y={22} w={252} label="SANAYİ İNKILABI • EKONOMİK" bg={C.amberDark} />
        {indSteps.map((st, idx) => (
          <g key={st} transform={`translate(${24 + (idx % 2) * 260}, ${84 + Math.floor(idx / 2) * 92})`}>
            <rect width="238" height="68" rx="14" fill="#ffffff" stroke={C.amberDark} strokeWidth="2.5" />
            <text x="119" y="42" textAnchor="middle" fill={C.ink} fontSize="19" fontWeight="900" fontFamily={FONT}>
              {idx + 1}. {st}
            </text>
          </g>
        ))}
      </g>

      {/* Political chain */}
      <g transform="translate(660, 134)">
        <ParchmentCard x={0} y={0} w={552} h={286} stroke={C.roseDark} fill={C.roseSoft} rx={22} />
        <PillBadge x={24} y={22} w={248} label="FRANSIZ İHTİLALİ • SİYASİ" bg={C.roseDark} />
        {frSteps.map((st, idx) => (
          <g key={st} transform={`translate(${24 + (idx % 2) * 260}, ${84 + Math.floor(idx / 2) * 92})`}>
            <rect width="238" height="68" rx="14" fill="#ffffff" stroke={C.roseDark} strokeWidth="2.5" />
            <text x="119" y="42" textAnchor="middle" fill={C.ink} fontSize="19" fontWeight="900" fontFamily={FONT}>
              {idx + 1}. {st}
            </text>
          </g>
        ))}
      </g>

      {/* Reflection Question Banner */}
      <g transform="translate(68, 456)">
        <ParchmentCard x={0} y={0} w={1144} h={168} stroke={showAnswer ? C.emeraldDark : C.navy} fill={showAnswer ? C.emeraldSoft : C.card} rx={22} />
        <PillBadge x={28} y={22} w={164} label={stage >= 1 ? 'DÜŞÜNME SORUSU' : 'SORU'} bg={C.navy} />
        <text x="212" y="44" fill={C.ink} fontSize="24" fontWeight="900" fontFamily={FONT}>
          Osmanlı’daki bir kumaş ustasını hangisi doğrudan etkilerdi?
        </text>

        {showAnswer ? (
          <g transform={`translate(28, ${78 + (1 - easeOutBack(cueProgress(props, 'Doğru cevap', 0.90, 0.98, 0.5))) * 12})`}>
            <rect width="1088" height="64" rx="16" fill={C.emeraldDark} />
            <text x="544" y="40" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900" fontFamily={FONT}>
              ✓ Cevap: Sanayi İnkılabı (ucuz fabrikasyon ürünlerle rekabet)
            </text>
          </g>
        ) : (
          <g transform="translate(28, 82)">
            <rect width="528" height="58" rx="16" fill={C.amberSoft} stroke={C.amberDark} strokeWidth="2.5" />
            <text x="264" y="36" textAnchor="middle" fill={C.amberInk} fontSize="20" fontWeight="800" fontFamily={FONT}>
              Sanayi İnkılabı
            </text>
            <rect x="560" width="528" height="58" rx="16" fill={C.roseSoft} stroke={C.roseDark} strokeWidth="2.5" />
            <text x="824" y="36" textAnchor="middle" fill={C.roseInk} fontSize="20" fontWeight="800" fontFamily={FONT}>
              Fransız İhtilali
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}
