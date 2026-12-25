'use client';

import React from 'react';
import {
  cueStage,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CircBackdrop,
  DS_COLORS,
  DS_FONT,
  OxygenLegend,
  SceneHeader,
  SimpleHeart,
  ThinkBadge,
  r2,
} from './shared';

/** Sahne 6: Üç damar, üç görev */
export function Scene06UcDamar(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const st = cueStage(props, [
    { phrase: 'İkisini çok ince', fallbackProgress: 0.406 },
    { phrase: 'Marcello Malpighi', fallbackProgress: 0.742 },
  ]);

  const flowT = (sceneTime * 0.45) % 1;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Üç damar, üç görev">
      <CircBackdrop id="s06" accent={DS_COLORS.poor} secondary={DS_COLORS.rich} />
      <SceneHeader title="Üç Damar, Üç Görev" subtitle="Atardamar, toplardamar ve kılcal damar" accent={DS_COLORS.poor} />
      <OxygenLegend x={830} y={34} />

      {/* Main vessel loop: Kalp → Atardamar → Kılcal → Toplardamar → Kalp */}
      <g transform="translate(88, 190)" fontFamily={DS_FONT}>
        <rect width="1104" height="270" rx="28" fill={DS_COLORS.card} fillOpacity="0.96" stroke={DS_COLORS.borderSoft} strokeWidth="2.5" />

        {/* Heart box */}
        <SimpleHeart cx={155} cy={135} scale={0.62} />
        <text x="155" y="238" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="800">
          Kalp
        </text>

        {/* Artery (top, going right) */}
        <path d="M225,84 L800,84" stroke={DS_COLORS.rich} strokeWidth="26" strokeLinecap="round" opacity={st.stage === 0 ? 1 : 0.78} />
        <circle cx={r2(lerp(240, 780, flowT))} cy="84" r="9" fill="#FFFFFF" />
        <text x="510" y="54" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="21" fontWeight="800">
          Atardamar → kalpten organlara
        </text>

        {/* Capillary network (right) */}
        <g transform="translate(830, 84)">
          <path d="M0,0 C80,0 130,20 130,54 C130,88 80,104 0,104" fill="none" stroke={DS_COLORS.accentDark} strokeWidth="7" />
          <path d="M0,0 C60,18 90,36 90,54 C90,72 60,86 0,104" fill="none" stroke={DS_COLORS.rich} strokeWidth="5" />
          <path d="M0,0 C110,10 175,30 175,54 C175,78 110,96 0,104" fill="none" stroke={DS_COLORS.poor} strokeWidth="5" />
          <text x="108" y="-22" textAnchor="middle" fill={DS_COLORS.accentDark} fontSize="20" fontWeight="800">
            Kılcal damar
          </text>
          <text x="108" y="146" textAnchor="middle" fill={DS_COLORS.body} fontSize="16" fontWeight="700">
            Madde & gaz alışverişi
          </text>
        </g>

        {/* Vein (bottom, going left) */}
        <path d="M800,188 L225,188" stroke={DS_COLORS.poor} strokeWidth="26" strokeLinecap="round" opacity={st.stage === 0 ? 1 : 0.78} />
        <circle cx={r2(lerp(780, 240, flowT))} cy="188" r="9" fill="#FFFFFF" />
        <text x="510" y="236" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="21" fontWeight="800">
          ← Toplardamar: vücuttan kalbe
        </text>
      </g>

      {/* Bottom 3 clean cards + Malpighi note */}
      <g transform="translate(88, 490)" fontFamily={DS_FONT}>
        <rect width="340" height="106" rx="20" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="2.5" />
        <text x="170" y="42" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="21" fontWeight="800">
          Atardamar
        </text>
        <text x="170" y="76" textAnchor="middle" fill={DS_COLORS.ink} fontSize="18" fontWeight="600">
          Kanı kalpten götürür
        </text>

        <g transform="translate(362, 0)">
          <rect width="340" height="106" rx="20" fill={DS_COLORS.poorSoft} stroke={DS_COLORS.poor} strokeWidth="2.5" />
          <text x="170" y="42" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="21" fontWeight="800">
            Toplardamar
          </text>
          <text x="170" y="76" textAnchor="middle" fill={DS_COLORS.ink} fontSize="18" fontWeight="600">
            Kanı kalbe getirir
          </text>
        </g>

        <g transform="translate(724, 0)">
          <rect width="380" height="106" rx="20" fill={DS_COLORS.accentSoft} stroke={DS_COLORS.accentDark} strokeWidth="2.5" />
          <text x="190" y="40" textAnchor="middle" fill={DS_COLORS.accentDark} fontSize="21" fontWeight="800">
            Kılcal Damar
          </text>
          <text x="190" y="70" textAnchor="middle" fill={DS_COLORS.ink} fontSize="17" fontWeight="700">
            {st.stage >= 2 ? 'Marcello Malpighi mikroskopla gözlemledi' : 'İki damarı bağlar, alışveriş yapar'}
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Sahne 7: Model laboratuvarı (FB.7.3.3b) */
export function Scene07ModelLaboratuvari(props: PreviewSceneProps) {
  const row1 = hasReachedCue(props, 'Atardamarda kan', 0.633);
  const row2 = hasReachedCue(props, 'Toplardamarda kalbe', 0.757);
  const row3 = hasReachedCue(props, 'Kılcal damarda ise', 0.855);

  const rows = [
    { name: 'Atardamar', dir: 'Kalpten uzaklaşır', role: 'Kanı organlara taşır', shown: row1, color: DS_COLORS.richDark },
    { name: 'Toplardamar', dir: 'Kalbe döner', role: 'Kanı kalbe getirir', shown: row2, color: DS_COLORS.poorDark },
    { name: 'Kılcal damar', dir: 'Atar ↔ Toplar', role: 'Madde alışverişi', shown: row3, color: DS_COLORS.accentDark },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Model laboratuvarı">
      <CircBackdrop id="s07" accent={DS_COLORS.teal} secondary={DS_COLORS.poor} />
      <SceneHeader title="Model Laboratuvarı" subtitle="Oklara bak, gözlem verisini tabloya kaydet" accent={DS_COLORS.teal} />

      {/* Left: Simple Heart-Vessel Model */}
      <g transform="translate(88, 190)" fontFamily={DS_FONT}>
        <rect width="380" height="390" rx="26" fill={DS_COLORS.card} fillOpacity="0.96" stroke={DS_COLORS.teal} strokeWidth="2.5" />
        <SimpleHeart cx={190} cy={140} scale={0.72} showLabels />
        <path d="M235,190 C310,220 310,310 190,320" fill="none" stroke={DS_COLORS.rich} strokeWidth="10" strokeLinecap="round" />
        <path d="M190,320 C70,310 70,220 145,190" fill="none" stroke={DS_COLORS.poor} strokeWidth="10" strokeLinecap="round" />
        <circle cx="190" cy="320" r="18" fill={DS_COLORS.accentSoft} stroke={DS_COLORS.accentDark} strokeWidth="4" />
        <text x="190" y="366" textAnchor="middle" fill={DS_COLORS.body} fontSize="17" fontWeight="700">
          Doku / Kılcal ağ
        </text>
      </g>

      {/* Right: 3-row observation table */}
      <g transform="translate(500, 190)" fontFamily={DS_FONT}>
        <rect width="728" height="390" rx="26" fill={DS_COLORS.card} fillOpacity="0.96" stroke={DS_COLORS.borderSoft} strokeWidth="2.5" />
        {/* Header */}
        <rect x="0" y="0" width="728" height="68" rx="26" fill="#0F172A" />
        <rect x="0" y="42" width="728" height="26" fill="#0F172A" />
        <text x="118" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="800">Damar</text>
        <text x="364" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="800">Akış yönü</text>
        <text x="600" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="800">Görevi</text>

        {rows.map((r, i) => (
          <g key={r.name} transform={`translate(24, ${90 + i * 96})`}>
            <rect width="680" height="78" rx="16" fill={r.shown ? DS_COLORS.cardSoft : '#F1F5F9'} stroke={r.shown ? r.color : DS_COLORS.borderSoft} strokeWidth="2.5" />
            <text x="94" y="46" textAnchor="middle" fill={r.color} fontSize="20" fontWeight="800">
              {r.name}
            </text>
            <text x="340" y="46" textAnchor="middle" fill={r.shown ? DS_COLORS.ink : DS_COLORS.muted} fontSize="19" fontWeight="700">
              {r.shown ? r.dir : '?'}
            </text>
            <text x="568" y="46" textAnchor="middle" fill={r.shown ? DS_COLORS.ink : DS_COLORS.muted} fontSize="19" fontWeight="700">
              {r.shown ? r.role : '?'}
            </text>
          </g>
        ))}
      </g>

      {!row1 ? <ThinkBadge x={640} y={612} label="Defterine kaydet..." /> : null}
    </svg>
  );
}

/** Sahne 8: Küçük kan dolaşımı */
export function Scene08KucukDolasim(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const st = cueStage(props, [
    { phrase: 'Burada karbondioksit', fallbackProgress: 0.357 },
    { phrase: 'Akciğer toplardamarıyla', fallbackProgress: 0.556 },
    { phrase: 'İbnü', fallbackProgress: 0.893 },
  ]);

  const t = (sceneTime * 0.36) % 1;
  // Particle goes: Kalbin sağı (left=555,445) -> Akciğer (640,225) -> Kalbin solu (725,445)
  const pX = t < 0.5 ? lerp(555, 640, t * 2) : lerp(640, 725, (t - 0.5) * 2);
  const pY = t < 0.5 ? lerp(445, 225, t * 2) : lerp(225, 445, (t - 0.5) * 2);
  const pColor = t < 0.5 ? DS_COLORS.poor : DS_COLORS.rich;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Küçük kan dolaşımı">
      <CircBackdrop id="s08" accent={DS_COLORS.poor} secondary={DS_COLORS.rich} />
      <SceneHeader title="Küçük Kan Dolaşımı" subtitle="Kalbin sağı → akciğer → kalbin solu" accent={DS_COLORS.poor} />
      <OxygenLegend x={830} y={34} />

      {/* Center diagram: Lungs top, Heart bottom (Kalbin sağı on viewer LEFT) */}
      <g fontFamily={DS_FONT}>
        {/* Vessels */}
        <path d="M555,390 C440,320 440,235 555,225" fill="none" stroke={DS_COLORS.poor} strokeWidth="22" strokeLinecap="round" />
        <path d="M725,225 C840,235 840,320 725,390" fill="none" stroke={DS_COLORS.rich} strokeWidth="22" strokeLinecap="round" />

        {/* Lungs box */}
        <rect x="505" y="176" width="270" height="106" rx="34" fill="#FEE2E2" stroke={DS_COLORS.rich} strokeWidth="3.5" />
        <text x="640" y="220" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="24" fontWeight="800">
          Akciğerler
        </text>
        <text x="640" y="254" textAnchor="middle" fill={DS_COLORS.ink} fontSize="17" fontWeight="700">
          {st.stage >= 1 ? 'CO₂ çıkar • O₂ geçer' : 'Gaz değişimi burada olur'}
        </text>

        {/* Heart */}
        <SimpleHeart cx={640} cy={458} scale={0.96} showLabels />

        {/* Traveling particle changes color ONLY at lungs */}
        <circle cx={r2(pX)} cy={r2(pY)} r="13" fill={pColor} stroke="#FFFFFF" strokeWidth="3" />

        {/* Vessel labels */}
        <rect x="110" y="280" width="318" height="72" rx="18" fill={DS_COLORS.poorSoft} stroke={DS_COLORS.poor} strokeWidth="2.5" />
        <text x="269" y="310" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="18" fontWeight="800">
          Akciğer atardamarı
        </text>
        <text x="269" y="336" textAnchor="middle" fill={DS_COLORS.body} fontSize="16" fontWeight="700">
          Oksijence fakir kanı götürür
        </text>

        <rect x="852" y="280" width="318" height="72" rx="18" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="2.5" />
        <text x="1011" y="310" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="18" fontWeight="800">
          Akciğer toplardamarı
        </text>
        <text x="1011" y="336" textAnchor="middle" fill={DS_COLORS.body} fontSize="16" fontWeight="700">
          Oksijence zengin kanı getirir
        </text>

        {/* İbnü’n Nefîs badge */}
        <rect x="88" y="514" width="380" height="78" rx="20" fill={DS_COLORS.accentSoft} stroke={DS_COLORS.accentDark} strokeWidth="2.5" />
        <text x="278" y="548" textAnchor="middle" fill={DS_COLORS.accentDark} fontSize="22" fontWeight="800">
          İbnü’n Nefîs
        </text>
        <text x="278" y="576" textAnchor="middle" fill={DS_COLORS.ink} fontSize="16" fontWeight="600">
          Küçük dolaşımı ilk kez keşfetti
        </text>
      </g>
    </svg>
  );
}

/** Sahne 9: Büyük dolaşım ve karşılaştırma */
export function Scene09BuyukDolasim(props: PreviewSceneProps) {
  const showCompare = hasReachedCue(props, 'Küçük dolaşım sağda', 0.561);
  const showException = hasReachedCue(props, 'Dikkat', 0.762);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Büyük dolaşım ve karşılaştırma">
      <CircBackdrop id="s09" accent={DS_COLORS.rich} secondary={DS_COLORS.poor} />
      <SceneHeader title="Büyük Dolaşım ve Karşılaştırma" subtitle="Harvey (1628) ve akciğer damarları istisnası" />
      <OxygenLegend x={830} y={34} />

      {!showCompare ? (
        <g fontFamily={DS_FONT}>
          <rect x="88" y="186" width="1104" height="390" rx="28" fill={DS_COLORS.card} fillOpacity="0.96" stroke={DS_COLORS.borderSoft} strokeWidth="2.5" />
          <SimpleHeart cx={640} cy={300} scale={0.85} showLabels />
          {/* Body loop: Kalbin solu (right) -> Vücut -> Kalbin sağı (left) */}
          <path d="M724,334 C860,360 880,490 640,498" fill="none" stroke={DS_COLORS.rich} strokeWidth="20" strokeLinecap="round" />
          <path d="M640,498 C400,490 420,360 556,334" fill="none" stroke={DS_COLORS.poor} strokeWidth="20" strokeLinecap="round" />
          <rect x="515" y="466" width="250" height="62" rx="18" fill={DS_COLORS.accentSoft} stroke={DS_COLORS.accentDark} strokeWidth="3" />
          <text x="640" y="504" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="800">
            Vücut Dokuları
          </text>
          <text x="235" y="254" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="20" fontWeight="800">
            Kalbin sağına döner
          </text>
          <text x="1040" y="254" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="20" fontWeight="800">
            Kalbin solundan çıkar
          </text>
          <rect x="880" y="486" width="260" height="62" rx="16" fill="#0F172A" />
          <text x="1010" y="524" textAnchor="middle" fill={DS_COLORS.accent} fontSize="21" fontWeight="800">
            William Harvey, 1628
          </text>
        </g>
      ) : !showException ? (
        <g fontFamily={DS_FONT}>
          <g transform="translate(88, 198)">
            <rect width="530" height="360" rx="26" fill={DS_COLORS.poorSoft} stroke={DS_COLORS.poor} strokeWidth="3" />
            <text x="265" y="64" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="28" fontWeight="800">
              Küçük Dolaşım
            </text>
            <text x="265" y="138" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="700">
              Başlangıç: Kalbin sağı
            </text>
            <text x="265" y="186" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="700">
              Bitiş: Kalbin solu
            </text>
            <rect x="70" y="236" width="390" height="68" rx="18" fill="#FFFFFF" stroke={DS_COLORS.poor} strokeWidth="2.5" />
            <text x="265" y="278" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="21" fontWeight="800">
              Amaç: Kana oksijen kazandırmak
            </text>
          </g>
          <g transform="translate(662, 198)">
            <rect width="530" height="360" rx="26" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="3" />
            <text x="265" y="64" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="28" fontWeight="800">
              Büyük Dolaşım
            </text>
            <text x="265" y="138" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="700">
              Başlangıç: Kalbin solu
            </text>
            <text x="265" y="186" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="700">
              Bitiş: Kalbin sağı
            </text>
            <rect x="70" y="236" width="390" height="68" rx="18" fill="#FFFFFF" stroke={DS_COLORS.rich} strokeWidth="2.5" />
            <text x="265" y="278" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="21" fontWeight="800">
              Amaç: Dokuları beslemek
            </text>
          </g>
        </g>
      ) : (
        <g fontFamily={DS_FONT}>
          <rect x="88" y="198" width="1104" height="368" rx="28" fill={DS_COLORS.accentSoft} stroke={DS_COLORS.accentDark} strokeWidth="3.5" />
          <text x="640" y="264" textAnchor="middle" fill={DS_COLORS.accentDark} fontSize="30" fontWeight="900">
            DİKKAT: Akciğer Damarları İstisnası
          </text>
          <g transform="translate(138, 306)">
            <rect width="470" height="176" rx="22" fill={DS_COLORS.poorSoft} stroke={DS_COLORS.poor} strokeWidth="3" />
            <text x="235" y="62" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="24" fontWeight="800">
              Akciğer Atardamarı
            </text>
            <text x="235" y="114" textAnchor="middle" fill={DS_COLORS.ink} fontSize="24" fontWeight="900">
              Oksijence FAKİR kan
            </text>
          </g>
          <g transform="translate(672, 306)">
            <rect width="470" height="176" rx="22" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="3" />
            <text x="235" y="62" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="24" fontWeight="800">
              Akciğer Toplardamarı
            </text>
            <text x="235" y="114" textAnchor="middle" fill={DS_COLORS.ink} fontSize="24" fontWeight="900">
              Oksijence ZENGİN kan
            </text>
          </g>
          <text x="640" y="528" textAnchor="middle" fill={DS_COLORS.body} fontSize="20" fontWeight="700">
            Damarın adı taşıdığı kana göre değil, kanın yönüne göre (kalpten / kalbe) verilir.
          </text>
        </g>
      )}

      {!showCompare ? <ThinkBadge x={640} y={612} label="İki dolaşımı karşılaştır..." /> : null}
    </svg>
  );
}
