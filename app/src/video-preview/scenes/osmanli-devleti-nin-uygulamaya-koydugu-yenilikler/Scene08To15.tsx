'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  C,
  FONT,
  HistoryBackdrop,
  MapCardFrame,
  ParchmentCard,
  PillBadge,
  SceneTitle,
  StylizedEuroMedMap,
  WaxSeal,
  r2,
} from './shared';

/* ── SAHNE 8: Lale Devri (1718–1730) ── */
export function Scene08TulipPeriod(props: PreviewSceneProps) {
  const lineP = easeInOutCubic(cueProgress(props, '1718', 0.1, 0.85, 2.2));
  const endP = cueProgress(props, '1730', 0.65, 0.95, 0.8);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Lale Devri">
      <HistoryBackdrop id="s08" accent={C.amberDark} secondary={C.roseDark} />
      <SceneTitle eyebrow="Lale Devri • 1718–1730" title="Batı'yı Daha Yakından Tanıma Dönemi" accent={C.amberDark} />

      {/* Leaders cards */}
      <g transform="translate(68, 136)">
        <ParchmentCard x={0} y={0} w={540} h={210} stroke={C.amberDark} fill={C.parchment} rx={22} />
        <circle cx="92" cy="105" r="56" fill={C.amberSoft} stroke={C.amberDark} strokeWidth="3" />
        <text x="92" y="114" textAnchor="middle" fill={C.amberInk} fontSize="22" fontWeight="900" fontFamily={FONT}>III</text>
        <text x="174" y="88" fill={C.ink} fontSize="26" fontWeight="900" fontFamily={FONT}>Sultan III. Ahmed</text>
        <text x="174" y="122" fill={C.amberDark} fontSize="17" fontWeight="800" fontFamily={FONT}>Dönemin Padişahı</text>
        <text x="174" y="154" fill={C.body} fontSize="15" fontWeight="600" fontFamily={FONT}>
          Kültür, sanat ve teknik gelişmelere önem verildi.
        </text>
      </g>

      <g transform="translate(672, 136)">
        <ParchmentCard x={0} y={0} w={540} h={210} stroke={C.navy} fill={C.card} rx={22} />
        <circle cx="92" cy="105" r="56" fill={C.navySoft} stroke={C.navy} strokeWidth="3" />
        <text x="92" y="114" textAnchor="middle" fill={C.navy} fontSize="20" fontWeight="900" fontFamily={FONT}>SDİP</text>
        <text x="174" y="82" fill={C.ink} fontSize="23" fontWeight="900" fontFamily={FONT}>Nevşehirli Damat</text>
        <text x="174" y="112" fill={C.ink} fontSize="23" fontWeight="900" fontFamily={FONT}>İbrahim Paşa</text>
        <text x="174" y="146" fill={C.navy} fontSize="17" fontWeight="800" fontFamily={FONT}>Dönemin Sadrazamı</text>
      </g>

      {/* Stylized Tulip motifs + Timeline */}
      <g transform="translate(68, 392)">
        <ParchmentCard x={0} y={0} w={1144} h={212} stroke={C.parchmentStroke} fill={C.parchment} rx={24} />
        <line x1="120" y1="106" x2="1024" y2="106" stroke="#cbd5e1" strokeWidth="10" strokeLinecap="round" />
        <line
          x1="120"
          y1="106"
          x2={r2(lerp(120, 1024, Math.max(0.2, lineP)))}
          y2="106"
          stroke={C.amberDark}
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Start node */}
        <circle cx="140" cy="106" r="22" fill={C.emeraldDark} stroke="#ffffff" strokeWidth="4" />
        <text x="140" y="64" textAnchor="middle" fill={C.emeraldDark} fontSize="26" fontWeight="900" fontFamily={FONT}>1718</text>
        <text x="140" y="156" textAnchor="middle" fill={C.ink} fontSize="16" fontWeight="800" fontFamily={FONT}>Pasarofça Antlaşması</text>
        <text x="140" y="178" textAnchor="middle" fill={C.body} fontSize="14" fontWeight="600" fontFamily={FONT}>Lale Devri başlar</text>

        {/* Center tulip emblem */}
        <g transform="translate(572, 106)">
          <circle r="34" fill={C.roseSoft} stroke={C.roseDark} strokeWidth="2.5" />
          <path d="M 0 18 Q -16 6 -12 -10 Q -5 0 0 -16 Q 5 0 12 -10 Q 16 6 0 18 Z" fill={C.roseDark} />
        </g>

        {/* End node */}
        <circle cx="1004" cy="106" r="22" fill={endP > 0 ? C.roseDark : C.navy} stroke="#ffffff" strokeWidth="4" />
        <text x="1004" y="64" textAnchor="middle" fill={C.roseDark} fontSize="26" fontWeight="900" fontFamily={FONT}>1730</text>
        <text x="1004" y="156" textAnchor="middle" fill={C.ink} fontSize="16" fontWeight="800" fontFamily={FONT}>Patrona Halil İsyanı</text>
        <text x="1004" y="178" textAnchor="middle" fill={C.body} fontSize="14" fontWeight="600" fontFamily={FONT}>Dönem sona erer</text>
      </g>
    </svg>
  );
}

/* ── SAHNE 9: Matbaa (1727) ── */
export function Scene09PrintingPress(props: PreviewSceneProps) {
  const pressCycle = (props.progress * 3) % 1;
  const pressY = pressCycle < 0.5 ? lerp(0, 56, pressCycle * 2) : lerp(56, 0, (pressCycle - 0.5) * 2);
  const paperSlide = lerp(0, 128, easeOutCubic(cueProgress(props, 'Vankulu', 0.45, 0.85, 1.0)));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="1727 İlk Özel Türk Matbaası">
      <HistoryBackdrop id="s09" accent={C.navy} secondary={C.amberDark} />
      <SceneTitle eyebrow="1727 • Kültür ve Bilim" title="İlk Özel Türk Matbaası ve Vankulu Lügati" accent={C.navy} />

      {/* Animated Printing Press Mechanism */}
      <g transform="translate(68, 136)">
        <ParchmentCard x={0} y={0} w={612} h={456} stroke={C.navy} fill={C.parchment} rx={22} />
        <PillBadge x={26} y={24} w={218} label="1727 • BASKI MEKANİZMASI" bg={C.navy} />

        {/* Wooden Frame */}
        <rect x="132" y="102" width="28" height="292" rx="6" fill="#78350f" />
        <rect x="444" y="102" width="28" height="292" rx="6" fill="#78350f" />
        <rect x="116" y="88" width="372" height="32" rx="8" fill="#5c3a1d" />
        {/* Screw */}
        <rect x="288" y="120" width="28" height={r2(96 + pressY)} rx="4" fill="#64748b" stroke="#334155" strokeWidth="2" />
        {/* Press plate */}
        <rect x="192" y={r2(214 + pressY)} width="220" height="28" rx="6" fill="#334155" />
        {/* Moving press handle */}
        <line x1="302" y1={r2(148 + pressY * 0.4)} x2={r2(400 - pressY * 0.8)} y2={r2(166 + pressY * 0.4)} stroke={C.gold} strokeWidth="10" strokeLinecap="round" />

        {/* Type bed */}
        <rect x="168" y="318" width="268" height="28" rx="6" fill="#92400e" />
        <g transform="translate(186, 304)">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={i * 29} y="0" width="20" height="14" rx="2" fill="#475569" />
          ))}
        </g>

        {/* Emerging printed sheet */}
        <g transform={`translate(${r2(226 + paperSlide)}, 350)`}>
          <rect width="122" height="80" rx="6" fill="#ffffff" stroke={C.navy} strokeWidth="2" />
          <line x1="16" y1="22" x2="106" y2="22" stroke="#334155" strokeWidth="3" />
          <line x1="16" y1="36" x2="94" y2="36" stroke="#64748b" strokeWidth="2.5" />
          <line x1="16" y1="50" x2="102" y2="50" stroke="#64748b" strokeWidth="2.5" />
          <line x1="16" y1="64" x2="80" y2="64" stroke="#94a3b8" strokeWidth="2" />
        </g>
      </g>

      {/* Right panel: Founders + Vankulu Lügati + Context */}
      <g transform="translate(716, 136)">
        <ParchmentCard x={0} y={0} w={496} h={210} stroke={C.amberDark} fill={C.amberSoft} rx={22} />
        <text x="28" y="48" fill={C.amberDark} fontSize="16" fontWeight="900" fontFamily={FONT}>KURUCULAR</text>
        <text x="28" y="92" fill={C.ink} fontSize="24" fontWeight="900" fontFamily={FONT}>İbrahim Müteferrika</text>
        <text x="28" y="128" fill={C.ink} fontSize="24" fontWeight="900" fontFamily={FONT}>ve Said Efendi</text>
        <text x="28" y="172" fill={C.body} fontSize="15" fontWeight="700" fontFamily={FONT}>
          İlk basılan eser: Vankulu Lügati (sözlük)
        </text>
        <WaxSeal x={430} y={102} label="1727" color={C.navy} />

        <g transform="translate(0, 238)">
          <ParchmentCard x={0} y={0} w={496} h={218} stroke={C.emeraldDark} fill={C.card} rx={22} />
          {/* Book illustration */}
          <rect x="28" y="34" width="112" height="148" rx="8" fill={C.navy} stroke={C.gold} strokeWidth="3" />
          <rect x="40" y="54" width="88" height="46" rx="4" fill="#fffbeb" />
          <text x="84" y="83" textAnchor="middle" fill={C.navy} fontSize="12" fontWeight="900" fontFamily={FONT}>VANKULU</text>
          <text x="84" y="138" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800" fontFamily={FONT}>LÜGATİ</text>

          <text x="166" y="64" fill={C.ink} fontSize="20" fontWeight="900" fontFamily={FONT}>Bilgi Daha Hızlı Yayıldı</text>
          <text x="166" y="102" fill={C.body} fontSize="15" fontWeight="700" fontFamily={FONT}>
            Kitaplar tek tek elle yazılmak yerine
          </text>
          <text x="166" y="126" fill={C.body} fontSize="15" fontWeight="700" fontFamily={FONT}>
            basılarak çoğaltılabiliyordu.
          </text>
          <rect x="166" y="148" width="302" height="42" rx="10" fill={C.amberSoft} stroke={C.amberDark} strokeWidth="1.5" />
          <text x="317" y="174" textAnchor="middle" fill={C.amberInk} fontSize="13.5" fontWeight="800" fontFamily={FONT}>
            Dinî eser basımı hattatlar için sınırlıydı.
          </text>
        </g>
      </g>
    </svg>
  );
}

/* ── SAHNE 10: Paris'e Gönderilen Elçi ── */
export function Scene10ParisEmbassy(props: PreviewSceneProps) {
  const travelP = easeInOutCubic(cueProgress(props, 'Paris', 0.12, 0.62, 1.4));
  const bookP = easeOutCubic(cueProgress(props, 'Sefaretname', 0.45, 0.85, 0.9));
  const dotX = lerp(496, 260, travelP);
  const dotY = lerp(224, 178, travelP);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Paris'e Gönderilen Elçi">
      <HistoryBackdrop id="s10" accent={C.blueDark} secondary={C.parchmentStroke} />
      <SceneTitle eyebrow="Geçici Elçilik" title="28 Çelebi Mehmed Efendi ve Sefaretname" accent={C.blueDark} />

      <g transform="translate(68, 136)">
        <MapCardFrame x={0} y={0} w={740} h={440} title="İstanbul → Paris Elçilik Rotası" />
        <g transform="scale(0.925, 1)">
          <StylizedEuroMedMap showOttomanHighlight />
        </g>
        <path
          d="M 496 224 Q 380 120 260 178"
          fill="none"
          stroke={C.roseDark}
          strokeWidth="4.5"
          strokeDasharray="10 6"
        />
        <circle cx="496" cy="224" r="9" fill={C.amberDark} stroke="#ffffff" strokeWidth="2.5" />
        <PillBadge x={448} y={240} w={106} label="İstanbul" bg={C.navy} />

        <circle cx="260" cy="178" r="9" fill={C.blueDark} stroke="#ffffff" strokeWidth="2.5" />
        <PillBadge x={206} y={132} w={92} label="Paris" bg={C.blueDark} />

        {/* Moving envoy marker */}
        <circle cx={r2(dotX)} cy={r2(dotY)} r="13" fill={C.roseDark} stroke="#fffbeb" strokeWidth="3" />
      </g>

      <g transform="translate(842, 136)">
        <ParchmentCard x={0} y={0} w={370} h={440} stroke={C.parchmentStroke} fill={C.parchment} rx={22} />
        <PillBadge x={24} y={24} w={164} label="GEÇİCİ ELÇİLİK" bg={C.blueDark} />
        <text x="24" y="92" fill={C.ink} fontSize="22" fontWeight="900" fontFamily={FONT}>
          28 Çelebi Mehmed Efendi
        </text>
        <text x="24" y="122" fill={C.body} fontSize="15" fontWeight="600" fontFamily={FONT}>
          Paris’te şehir düzenini, mimariyi
        </text>
        <text x="24" y="144" fill={C.body} fontSize="15" fontWeight="600" fontFamily={FONT}>
          ve teknik gelişmeleri inceledi.
        </text>

        {/* Open Sefaretname notebook */}
        <g transform={`translate(24, ${r2(182 - bookP * 6)})`}>
          <rect width="156" height="190" rx="10" fill="#fffbeb" stroke={C.parchmentStroke} strokeWidth="2.5" />
          <rect x="160" width="156" height="190" rx="10" fill="#fffbeb" stroke={C.parchmentStroke} strokeWidth="2.5" />
          <text x="78" y="42" textAnchor="middle" fill={C.navy} fontSize="15" fontWeight="900" fontFamily={FONT}>SEFARETNAME</text>
          {[68, 92, 116, 140, 164].map((ly) => (
            <React.Fragment key={ly}>
              <line x1="20" y1={ly} x2="136" y2={ly} stroke="#cbd5e1" strokeWidth="3" />
              <line x1="180" y1={ly} x2="296" y2={ly} stroke="#cbd5e1" strokeWidth="3" />
            </React.Fragment>
          ))}
        </g>

        <text x="185" y="410" textAnchor="middle" fill={C.navy} fontSize="15" fontWeight="800" fontFamily={FONT}>
          Osmanlı Avrupa’yı ilk kez yakından tanıdı.
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 11: Toplumsal ve Teknik Yenilikler ── */
export function Scene11SocialTechInnovations(props: PreviewSceneProps) {
  const waterP = (props.progress * 4) % 1;
  const cardCues = [
    cueProgress(props, 'Çiçek aşısı', 0.1, 0.35, 0.7),
    cueProgress(props, 'Tulumbacılar', 0.35, 0.65, 0.7),
    cueProgress(props, 'üretimini', 0.65, 0.9, 0.7),
  ];

  const cards = [
    {
      title: 'Çiçek Aşısı',
      sub: 'Sağlık Uygulaması',
      desc: 'Salgın hastalığa karşı dönemin önemli koruyucu sağlık adımı.',
      color: C.emeraldDark,
      bg: C.emeraldSoft,
      icon: 'vaccine',
    },
    {
      title: 'Tulumbacılar Ocağı',
      sub: 'Yangınla Mücadele',
      desc: 'Su tulumbasıyla İstanbul yangınlarına hızlı müdahale edildi.',
      color: C.blueDark,
      bg: C.blueSoft,
      icon: 'pump',
    },
    {
      title: 'Üretim Tesisleri',
      sub: 'Yalova ve İstanbul',
      desc: 'Yalova’da kâğıt, İstanbul’da kumaş ve çini üretimi desteklendi.',
      color: C.amberDark,
      bg: C.amberSoft,
      icon: 'factory',
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Toplumsal ve Teknik Yenilikler">
      <HistoryBackdrop id="s11" accent={C.emeraldDark} secondary={C.blueDark} />
      <SceneTitle eyebrow="Lale Devri • Toplumsal ve Teknik" title="Günlük Hayata Dokunan Yenilikler" accent={C.emeraldDark} />

      {cards.map((c, idx) => (
        <g key={c.title} transform={`translate(${68 + idx * 392}, 152)`}>
          <ParchmentCard x={0} y={0} w={360} h={438} stroke={c.color} fill={c.bg} rx={24} />
          <circle cx="180" cy="140" r="76" fill="#ffffff" stroke={c.color} strokeWidth="3" />

          {c.icon === 'vaccine' && (
            <g transform="translate(180, 140)">
              <rect x="-12" y="-34" width="24" height="68" rx="6" fill={C.emeraldSoft} stroke={C.emeraldDark} strokeWidth="3" />
              <line x1="0" y1="34" x2="0" y2="54" stroke={C.emeraldDark} strokeWidth="3" />
              <line x1="-22" y1="-34" x2="22" y2="-34" stroke={C.emeraldDark} strokeWidth="4" />
              <path d="M -8 0 H 8 M 0 -8 V 8" stroke={C.emeraldDark} strokeWidth="4" strokeLinecap="round" />
            </g>
          )}
          {c.icon === 'pump' && (
            <g transform="translate(180, 140)">
              <rect x="-32" y="-8" width="64" height="40" rx="8" fill={C.blueDark} />
              <line x1="-20" y1="-8" x2="20" y2="-28" stroke={C.navy} strokeWidth="6" strokeLinecap="round" />
              <path
                d={`M 30 -10 Q ${r2(46 + waterP * 18)} ${r2(-38 - waterP * 10)} ${r2(58 + waterP * 16)} 8`}
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </g>
          )}
          {c.icon === 'factory' && (
            <g transform="translate(180, 140)">
              <rect x="-36" y="-26" width="72" height="58" rx="6" fill="#fef3c7" stroke={C.amberDark} strokeWidth="3" />
              <rect x="-24" y="-14" width="48" height="34" rx="4" fill="#ffffff" stroke={C.amberDark} strokeWidth="2" />
              <line x1="-14" y1="-2" x2="14" y2="-2" stroke={C.amberDark} strokeWidth="2.5" />
              <line x1="-14" y1="8" x2="10" y2="8" stroke={C.amberDark} strokeWidth="2.5" />
            </g>
          )}

          <PillBadge x={72} y={244} w={216} label={c.sub} bg={cardCues[idx] > 0 ? c.color : C.navy} />
          <text x="180" y="314" textAnchor="middle" fill={C.ink} fontSize="25" fontWeight="900" fontFamily={FONT}>
            {c.title}
          </text>
          <foreignObject x="28" y="336" width="304" height="82">
            <div style={{ textAlign: 'center', color: C.body, fontSize: '16px', lineHeight: 1.4, fontWeight: 700, fontFamily: FONT }}>
              {c.desc}
            </div>
          </foreignObject>
        </g>
      ))}
    </svg>
  );
}

/* ── SAHNE 12: Eski Ordu, Yeni İhtiyaçlar ── */
export function Scene12OldArmyNewNeeds(props: PreviewSceneProps) {
  const alignP = easeInOutCubic(cueProgress(props, 'III. Selim', 0.3, 0.85, 1.2));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Eski Ordu, Yeni İhtiyaçlar">
      <HistoryBackdrop id="s12" accent={C.navy} secondary={C.amberDark} />
      <SceneTitle eyebrow="III. Selim Dönemi (1789–1807)" title="Eski Ordu, Yeni İhtiyaçlar" accent={C.navy} />

      {/* Old scattered formation */}
      <g transform="translate(68, 148)">
        <ParchmentCard x={0} y={0} w={540} h={416} stroke={C.border} fill="#f1f5f9" rx={22} />
        <PillBadge x={24} y={24} w={210} label="ESKİ ASKERÎ DÜZEN" bg="#475569" />
        {[
          { x: 118, y: 170 }, { x: 224, y: 210 }, { x: 312, y: 150 },
          { x: 404, y: 230 }, { x: 170, y: 280 }, { x: 332, y: 288 },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x}, ${p.y})`}>
            <circle cx="0" cy="-16" r="11" fill="#64748b" />
            <rect x="-12" y="-3" width="24" height="32" rx="8" fill="#475569" />
          </g>
        ))}
        <text x="270" y="376" textAnchor="middle" fill={C.body} fontSize="17" fontWeight="800" fontFamily={FONT}>
          Zamanla bozulan disiplin ve eski yöntemler
        </text>
      </g>

      {/* Modern aligned formation */}
      <g transform="translate(672, 148)">
        <ParchmentCard x={0} y={0} w={540} h={416} stroke={C.navy} fill={C.navySoft} rx={22} />
        <PillBadge x={24} y={24} w={228} label="MODERN ORDU İHTİYACI" bg={C.navy} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const x = lerp(120 + (i % 2) * 30, 140 + col * 130, alignP);
          const y = lerp(220 + (i % 3) * 18, 176 + row * 108, alignP);
          return (
            <g key={i} transform={`translate(${r2(x)}, ${r2(y)})`}>
              <circle cx="0" cy="-16" r="11" fill={C.navy} />
              <rect x="-12" y="-3" width="24" height="32" rx="8" fill={C.blueDark} />
              <line x1="15" y1="-26" x2="15" y2="28" stroke={C.amberDark} strokeWidth="3" />
            </g>
          );
        })}
        <text x="270" y="376" textAnchor="middle" fill={C.navy} fontSize="17" fontWeight="900" fontFamily={FONT}>
          Düzenli talim, yeni silahlar ve disiplin
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 13: Nizam-ı Cedid ve İrad-ı Cedid ── */
export function Scene13NizamAndTreasury(props: PreviewSceneProps) {
  const flowP = easeOutCubic(cueProgress(props, 'İrad-ı Cedid', 0.45, 0.9, 0.9));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Nizam-ı Cedid ve İrad-ı Cedid">
      <HistoryBackdrop id="s13" accent={C.amberDark} secondary={C.navy} />
      <SceneTitle eyebrow="III. Selim Dönemi" title="Nizam-ı Cedid Ordusu ve İrad-ı Cedid Hazinesi" accent={C.amberDark} />

      {/* Three-step cause-effect flow */}
      <g transform="translate(68, 168)">
        <ParchmentCard x={0} y={0} w={340} h={340} stroke={C.navy} fill={C.navySoft} rx={22} />
        <PillBadge x={24} y={24} w={172} label="1. YENİ ORDU" bg={C.navy} />
        <text x="170" y="138" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900" fontFamily={FONT}>
          Nizam-ı Cedid
        </text>
        <text x="170" y="176" textAnchor="middle" fill={C.body} fontSize="16" fontWeight="700" fontFamily={FONT}>
          Batı tarzında eğitilen
        </text>
        <text x="170" y="200" textAnchor="middle" fill={C.body} fontSize="16" fontWeight="700" fontFamily={FONT}>
          modern Osmanlı ordusu
        </text>
        <rect x="64" y="244" width="212" height="52" rx="14" fill={C.navy} />
        <text x="170" y="276" textAnchor="middle" fill="#fffbeb" fontSize="16" fontWeight="800" fontFamily={FONT}>
          Düzenli Askerî Talim
        </text>
      </g>

      <path d="M 418 338 L 462 338" stroke={C.navy} strokeWidth="6" strokeLinecap="round" />
      <polygon points="462,324 484,338 462,352" fill={C.navy} />

      <g transform="translate(492, 168)">
        <ParchmentCard x={0} y={0} w={296} h={340} stroke={C.blueDark} fill={C.blueSoft} rx={22} />
        <PillBadge x={24} y={24} w={184} label="2. KAYNAK İHTİYACI" bg={C.blueDark} />
        <circle cx="148" cy="176" r="64" fill="#ffffff" stroke={C.blueDark} strokeWidth="3" />
        <text x="148" y="170" textAnchor="middle" fill={C.blueDark} fontSize="19" fontWeight="900" fontFamily={FONT}>Askerî</text>
        <text x="148" y="196" textAnchor="middle" fill={C.blueDark} fontSize="19" fontWeight="900" fontFamily={FONT}>Giderler</text>
        <text x="148" y="286" textAnchor="middle" fill={C.body} fontSize="15" fontWeight="700" fontFamily={FONT}>
          Eğitim, silah ve kışla masrafları
        </text>
      </g>

      <path d="M 798 338 L 842 338" stroke={C.amberDark} strokeWidth="6" strokeLinecap="round" />
      <polygon points="842,324 864,338 842,352" fill={C.amberDark} />

      <g transform="translate(872, 168)">
        <ParchmentCard x={0} y={0} w={340} h={340} stroke={C.amberDark} fill={C.amberSoft} rx={22} />
        <PillBadge x={24} y={24} w={186} label="3. ÖZEL HAZİNE" bg={C.amberDark} />
        <text x="170" y="138" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900" fontFamily={FONT}>
          İrad-ı Cedid
        </text>
        {/* Treasury chest icon */}
        <rect x="98" y="168" width="144" height="84" rx="12" fill="#92400e" stroke="#451a03" strokeWidth="3" />
        <line x1="98" y1="202" x2="242" y2="202" stroke={C.gold} strokeWidth="6" />
        <circle cx="170" cy="202" r="14" fill={C.gold} stroke="#451a03" strokeWidth="2.5" />
        <text x="170" y="290" textAnchor="middle" fill={C.amberInk} fontSize="15" fontWeight="800" fontFamily={FONT}>
          {flowP > 0 ? 'Ordunun finansmanını sağlar.' : 'Yeni gelir kaynakları oluşturuldu.'}
        </text>
      </g>
    </svg>
  );
}

/* ── SAHNE 14: Daimî Elçilikler ve Mühendishane ── */
export function Scene14PermanentEmbassies(props: PreviewSceneProps) {
  const drawP = easeInOutCubic(cueProgress(props, 'Londra', 0.15, 0.7, 1.3));
  const cities = [
    { name: 'Londra', x: 186, y: 112 },
    { name: 'Paris', x: 214, y: 168 },
    { name: 'Berlin', x: 288, y: 118 },
    { name: 'Viyana', x: 306, y: 170 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Daimî Elçilikler ve Mühendishane">
      <HistoryBackdrop id="s14" accent={C.blueDark} secondary={C.navy} />
      <SceneTitle eyebrow="Diplomasi ve Askerî Eğitim" title="Daimî Elçilikler ve Mühendishane" accent={C.blueDark} />

      {/* Map */}
      <g transform="translate(68, 136)">
        <MapCardFrame x={0} y={0} w={680} h={436} title="İlk Daimî Elçilik Merkezleri" />
        <g transform="scale(0.85, 0.99)">
          <StylizedEuroMedMap showOttomanHighlight />
        </g>
        {cities.map((c) => (
          <g key={c.name}>
            <line
              x1="448"
              y1="214"
              x2={r2(lerp(448, c.x, Math.max(0.25, drawP)))}
              y2={r2(lerp(214, c.y, Math.max(0.25, drawP)))}
              stroke={C.blueDark}
              strokeWidth="3"
              strokeDasharray="6 4"
            />
            <circle cx={c.x} cy={c.y} r="9" fill={C.blueDark} stroke="#ffffff" strokeWidth="2.5" />
            <rect x={c.x - 36} y={c.y - 34} width="72" height="22" rx="11" fill={C.navy} />
            <text x={c.x} y={c.y - 19} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily={FONT}>
              {c.name}
            </text>
          </g>
        ))}
        <circle cx="448" cy="214" r="10" fill={C.amberDark} stroke="#ffffff" strokeWidth="2.5" />
      </g>

      {/* Right stacked comparison + Mühendishane */}
      <g transform="translate(782, 136)">
        <ParchmentCard x={0} y={0} w={430} h={210} stroke={C.blueDark} fill={C.blueSoft} rx={20} />
        <PillBadge x={22} y={20} w={238} label="GEÇİCİ vs DAİMÎ ELÇİ" bg={C.blueDark} />
        <text x="24" y="92" fill={C.ink} fontSize="17" fontWeight="900" fontFamily={FONT}>Geçici elçi:</text>
        <text x="132" y="92" fill={C.body} fontSize="16" fontWeight="700" fontFamily={FONT}>Kısa süreli gözlem</text>
        <line x1="24" y1="116" x2="404" y2="116" stroke="#cbd5e1" strokeWidth="2" />
        <text x="24" y="152" fill={C.blueDark} fontSize="17" fontWeight="900" fontFamily={FONT}>Daimî elçi:</text>
        <text x="132" y="152" fill={C.navy} fontSize="16" fontWeight="800" fontFamily={FONT}>Sürekli bilgi ve haber akışı</text>

        <g transform="translate(0, 232)">
          <ParchmentCard x={0} y={0} w={430} h={204} stroke={C.navy} fill={C.card} rx={20} />
          <PillBadge x={22} y={20} w={286} label="MÜHENDİSHANE-İ BERRÎ-İ HÜMÂYUN" bg={C.navy} />
          <text x="24" y="92" fill={C.ink} fontSize="19" fontWeight="900" fontFamily={FONT}>
            Askerî Mühendislik Eğitimi
          </text>
          <text x="24" y="128" fill={C.body} fontSize="15.5" fontWeight="700" fontFamily={FONT}>
            Harita çizimi, ölçüm, matematik ve
          </text>
          <text x="24" y="152" fill={C.body} fontSize="15.5" fontWeight="700" fontFamily={FONT}>
            kara ordusu için teknik subay yetiştirme.
          </text>
        </g>
      </g>
    </svg>
  );
}

/* ── SAHNE 15: Yerli Üretimi Desteklemek ── */
export function Scene15DomesticProduction(props: PreviewSceneProps) {
  const tilt = lerp(-10, 12, easeInOutCubic(cueProgress(props, 'yerli kumaş', 0.15, 0.85, 1.0)));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yerli Üretimi Desteklemek">
      <HistoryBackdrop id="s15" accent={C.emeraldDark} secondary={C.amberDark} />
      <SceneTitle eyebrow="III. Selim • Ekonomik Önlem" title="Yerli Kumaş Kullanımının Desteklenmesi" accent={C.emeraldDark} />

      <g transform="translate(68, 148)">
        <ParchmentCard x={0} y={0} w={1144} h={430} stroke={C.emeraldDark} fill={C.card} rx={24} />

        {/* Scale */}
        <g transform="translate(572, 240)">
          <rect x="-12" y="-86" width="24" height="168" rx="8" fill={C.navy} />
          <rect x="-110" y="74" width="220" height="22" rx="11" fill={C.navy} />
          <g transform={`translate(0, -68) rotate(${r2(-tilt)})`}>
            <rect x="-280" y="-8" width="560" height="16" rx="8" fill={C.gold} stroke={C.navy} strokeWidth="2" />
            {/* Left pan: Domestic fabric */}
            <g transform={`translate(-240, 10) rotate(${r2(tilt)})`}>
              <rect x="-110" y="34" width="220" height="96" rx="16" fill={C.emeraldSoft} stroke={C.emeraldDark} strokeWidth="3" />
              <text x="0" y="74" textAnchor="middle" fill={C.emeraldDark} fontSize="22" fontWeight="900" fontFamily={FONT}>Yerli Kumaş</text>
              <text x="0" y="106" textAnchor="middle" fill={C.emeraldInk} fontSize="15" fontWeight="800" fontFamily={FONT}>Desteklendi ✓</text>
            </g>
            {/* Right pan: Imported fabric */}
            <g transform={`translate(240, 10) rotate(${r2(tilt)})`}>
              <rect x="-110" y="34" width="220" height="96" rx="16" fill={C.roseSoft} stroke={C.roseDark} strokeWidth="3" />
              <text x="0" y="74" textAnchor="middle" fill={C.roseDark} fontSize="22" fontWeight="900" fontFamily={FONT}>İthal Kumaş</text>
              <text x="0" y="106" textAnchor="middle" fill={C.roseInk} fontSize="15" fontWeight="800" fontFamily={FONT}>Dışa bağımlılık</text>
            </g>
          </g>
        </g>

        <text x="572" y="388" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900" fontFamily={FONT}>
          Amaç: Ekonomik bağımsızlığı ve yerli üreticiyi güçlendirmek
        </text>
      </g>
    </svg>
  );
}
