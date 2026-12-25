'use client';

import React from 'react';
import type { PreviewSceneProps } from '../../types';
import { cueProgress, cueStage, easeOutCubic, hasReachedCue } from '../../timeline';
import {
  IKLIM_COLORS,
  IKLIM_FONT,
  IklimBackground,
  IklimBanner,
  IklimHeader,
  MiniCloud,
  RainDrops,
  SunIcon,
  ThermometerGauge,
  TurkeyMap,
  r2,
} from './shared';

/** SAHNE 1 — Aynı Gün, Üç Farklı Hava (Açılış Kancası: selamlamasız, liste/tanım yok) */
export function IklimScene01Hook(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const showRain = hasReachedCue(props, 'sağanak yağmur', 0.14);
  const showDry = hasReachedCue(props, 'kuru toprak', 0.28);
  const showWarm = hasReachedCue(props, 'ılık bir rüzgâr', 0.42);
  const showTitle = hasReachedCue(props, 'beş doğal küreyi', 0.72);
  const windOffset = (progress * 90) % 28;
  const titleT = easeOutCubic(cueProgress(props, 'beş doğal küreyi', 0.72, 0.88, 0.7));

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />

      {/* Üst merak sorusu (konu başlığı gelmeden önce) */}
      {!thumbnail && !showTitle && (
        <g transform="translate(640, 66)" textAnchor="middle">
          <text y="0" fill={IKLIM_COLORS.text} fontSize="34" fontWeight="800">
            Aynı gün, aynı ülke… Peki nasıl?
          </text>
        </g>
      )}

      {/* Türkiye haritası (merkez odak) */}
      <TurkeyMap x={640} y={358} scale={1.55} showMountains fill="#F1F5F9" stroke="#475569" />

      {/* 1. Karadeniz kıyısı — sağanak yağmur */}
      {showRain && (
        <g transform="translate(875, 222)">
          <circle cx="0" cy="18" r="24" fill="#0284C7" fillOpacity="0.16" stroke="#0284C7" strokeWidth="2.5" />
          <MiniCloud x={0} y={-24} scale={0.95} fill="#E0F2FE" stroke="#0369A1" />
          <RainDrops x={0} y={-6} phase={progress * 4} count={5} spread={44} />
          <rect x="-86" y="-84" width="172" height="34" rx="17" fill={IKLIM_COLORS.infoFill} stroke={IKLIM_COLORS.infoBorder} strokeWidth="2.2" />
          <text x="0" y="-61" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="16" fontWeight="800">
            Sağanak Yağış
          </text>
        </g>
      )}

      {/* 2. İç Anadolu / Tuz Gölü çevresi — kuru toprak */}
      {showDry && (
        <g transform="translate(558, 372)">
          <circle cx="0" cy="0" r="26" fill="#D97706" fillOpacity="0.18" stroke="#D97706" strokeWidth="2.5" />
          <SunIcon x={0} y={-48} r={16} />
          <rect x="-78" y="34" width="156" height="34" rx="17" fill={IKLIM_COLORS.warmFill} stroke={IKLIM_COLORS.warmBorder} strokeWidth="2.2" />
          <text x="0" y="57" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="16" fontWeight="800">
            Kuru Toprak
          </text>
        </g>
      )}

      {/* 3. Güneybatı — kar eriten ılık rüzgâr */}
      {showWarm && (
        <g transform="translate(268, 494)">
          <g transform={`translate(${r2(windOffset - 10)}, -8)`}>
            <path d="M -52,18 Q -10,-6 44,-24" fill="none" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M -42,34 Q 2,10 56,-8" fill="none" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
            <polygon points="48,-30 34,-27 42,-16" fill="#DC2626" />
            <polygon points="60,-14 46,-11 54,0" fill="#EA580C" />
          </g>
          <rect x="-86" y="42" width="172" height="34" rx="17" fill={IKLIM_COLORS.redFill} stroke={IKLIM_COLORS.redBorder} strokeWidth="2.2" />
          <text x="0" y="65" textAnchor="middle" fill={IKLIM_COLORS.redText} fontSize="16" fontWeight="800">
            Ilık Rüzgâr
          </text>
        </g>
      )}

      {/* Konu başlığı (olaydan sonra belirir) */}
      {showTitle && (
        <g transform={`translate(640, ${r2(102 - (1 - titleT) * 14)})`} opacity={titleT}>
          <rect x="-330" y="-66" width="660" height="106" rx="22" fill={IKLIM_COLORS.neutralFill} fillOpacity="0.97" stroke={IKLIM_COLORS.infoBorder} strokeWidth="3" />
          <rect x="-106" y="-50" width="212" height="28" rx="14" fill={IKLIM_COLORS.infoText} />
          <text x="0" y="-31" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            9. Sınıf · Coğrafya
          </text>
          <text x="0" y="18" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="29" fontWeight="800">
            İklim Sisteminin Bileşen ve Değişkenleri
          </text>
        </g>
      )}
    </svg>
  );
}

/** SAHNE 2 — İklim Sisteminin Beş Doğal Küresi */
export function IklimScene02FiveSpheres(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const st = cueStage(props, [
    { phrase: 'kriyosfer', fallbackProgress: 0.56 },
  ]);
  const showStep2 = st.stage >= 1;
  const showAtmos = hasReachedCue(props, 'atmosfer', 0.14);
  const showHydro = hasReachedCue(props, 'hidrosfer', 0.28);
  const showLitho = hasReachedCue(props, 'litosfer', 0.42);
  const showCryo = hasReachedCue(props, 'kriyosfer', 0.56);
  const showBio = hasReachedCue(props, 'biyosfer', 0.72);
  const cloudDrift = r2((progress * 36) % 24 - 12);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="İklim Sisteminin Beş Doğal Küresi"
        subtitle={showStep2 ? 'Kriyosfer ve Biyosfer' : 'Atmosfer, Hidrosfer ve Litosfer'}
        accent={IKLIM_COLORS.greenText}
        thumbnail={thumbnail}
      />

      {/* Ortada Dünya modeli */}
      <g transform="translate(640, 360)">
        <circle cx="0" cy="0" r="142" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" strokeDasharray="10 7" />
        <circle cx="0" cy="0" r="118" fill="#7DD3FC" stroke="#0369A1" strokeWidth="3" />
        {/* Kıta şekilleri */}
        <path d="M -68,-44 Q -24,-66 8,-28 Q 22,-4 -6,28 Q -38,52 -74,16 Z" fill="#86EFAC" stroke="#047857" strokeWidth="2" />
        <path d="M 32,-12 Q 74,-34 94,8 Q 84,56 44,44 Q 20,24 32,-12 Z" fill="#86EFAC" stroke="#047857" strokeWidth="2" />
        {/* Kutup buz şapkaları */}
        <path d="M -54,-104 Q 0,-122 54,-104 Q 24,-82 -24,-82 Z" fill="#F0FDFA" stroke="#0891B2" strokeWidth="1.8" />
        <path d="M -46,108 Q 0,122 46,108 Q 20,90 -20,90 Z" fill="#F0FDFA" stroke="#0891B2" strokeWidth="1.8" />
        {/* Hareketli bulut */}
        <g transform={`translate(${cloudDrift}, -36)`}>
          <MiniCloud x={0} y={0} scale={0.48} fill="#FFFFFF" stroke="#64748B" />
        </g>
        {/* Okyanus akıntısı oku */}
        {showHydro && !showStep2 && (
          <path d="M -4,76 Q 28,24 6,-62" fill="none" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" markerEnd="url(#iklim-warm-arrow)" />
        )}
        <defs>
          <marker id="iklim-warm-arrow" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0,1 L 11,6 L 0,11 Z" fill="#EA580C" />
          </marker>
        </defs>
        {/* Albedo yansıma ışınları */}
        {showCryo && (
          <g transform="translate(0, -108)">
            <line x1="-68" y1="-58" x2="-10" y2="-4" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
            <line x1="-10" y1="-4" x2="54" y2="-64" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 4" />
            <polygon points="58,-68 44,-66 52,-54" fill="#F59E0B" />
          </g>
        )}
      </g>

      {/* ADIM 1: En fazla 3 ana kart */}
      {!showStep2 && (
        <g>
          {/* Atmosfer */}
          <g transform="translate(220, 250)">
            <rect x="-150" y="-76" width="300" height="152" rx="18" fill={IKLIM_COLORS.infoFill} fillOpacity="0.96" stroke={IKLIM_COLORS.infoBorder} strokeWidth="2.8" />
            <MiniCloud x={0} y={-34} scale={0.62} fill="#FFFFFF" stroke="#0284C7" />
            <text x="0" y="14" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="23" fontWeight="800">Atmosfer</text>
            <text x="0" y="42" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">
              {showAtmos ? 'Isı, nem ve bulut taşır' : 'Hava küresi'}
            </text>
          </g>

          {/* Hidrosfer */}
          <g transform="translate(1060, 250)">
            <rect x="-150" y="-76" width="300" height="152" rx="18" fill={IKLIM_COLORS.coldFill} fillOpacity="0.96" stroke={IKLIM_COLORS.coldBorder} strokeWidth="2.8" />
            <path d="M -38,-34 Q -18,-50 0,-34 T 38,-34" fill="none" stroke="#0891B2" strokeWidth="4" strokeLinecap="round" />
            <path d="M -38,-20 Q -18,-36 0,-20 T 38,-20" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            <text x="0" y="14" textAnchor="middle" fill={IKLIM_COLORS.coldText} fontSize="23" fontWeight="800">Hidrosfer</text>
            <text x="0" y="42" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">
              {showHydro ? 'Okyanus akıntıları ile ısı taşır' : 'Su küresi'}
            </text>
          </g>

          {/* Litosfer */}
          <g transform="translate(220, 466)">
            <rect x="-150" y="-76" width="300" height="152" rx="18" fill={IKLIM_COLORS.warmFill} fillOpacity="0.96" stroke={IKLIM_COLORS.warmBorder} strokeWidth="2.8" />
            <polygon points="-44,-14 -12,-54 20,-14" fill="#B45309" />
            <polygon points="-6,-14 22,-44 50,-14" fill="#D97706" />
            <text x="0" y="18" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="23" fontWeight="800">Litosfer</text>
            <text x="0" y="46" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">
              {showLitho ? 'Yer şekilleri ve volkanizma' : 'Taş küre'}
            </text>
          </g>
        </g>
      )}

      {/* ADIM 2: Kriyosfer ve Biyosfer */}
      {showStep2 && (
        <g>
          {/* Kriyosfer */}
          <g transform="translate(226, 354)">
            <rect x="-158" y="-92" width="316" height="184" rx="20" fill={IKLIM_COLORS.coldFill} fillOpacity="0.96" stroke={IKLIM_COLORS.coldBorder} strokeWidth="3" />
            <polygon points="-46,-18 -8,-64 30,-18" fill="#E0F2FE" stroke="#0891B2" strokeWidth="2.5" />
            <polygon points="8,-18 34,-48 60,-18" fill="#F0FDFA" stroke="#0891B2" strokeWidth="2.5" />
            <text x="0" y="20" textAnchor="middle" fill={IKLIM_COLORS.coldText} fontSize="24" fontWeight="800">
              Kriyosfer
            </text>
            <text x="0" y="48" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="700">
              Yüksek Albedo
            </text>
            <text x="0" y="72" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="600">
              Kar ve buz ışınları yansıtır
            </text>
          </g>

          {/* Biyosfer */}
          <g transform="translate(1054, 354)">
            <rect x="-158" y="-92" width="316" height="184" rx="20" fill={IKLIM_COLORS.greenFill} fillOpacity="0.96" stroke={IKLIM_COLORS.greenBorder} strokeWidth="3" />
            <circle cx="-18" cy="-42" r="22" fill="#10B981" />
            <rect x="-22" y="-26" width="8" height="20" fill="#78350F" />
            <circle cx="28" cy="-32" r="7" fill="#0D9488" />
            <circle cx="42" cy="-22" r="5" fill="#14B8A6" />
            <circle cx="22" cy="-16" r="4" fill="#0F766E" />
            <text x="0" y="20" textAnchor="middle" fill={IKLIM_COLORS.greenText} fontSize="24" fontWeight="800">
              Biyosfer
            </text>
            <text x="0" y="48" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="17" fontWeight="700">
              {showBio ? 'CO₂ Dengesi' : 'Canlı küre'}
            </text>
            <text x="0" y="72" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="600">
              Bitkiler ve fitoplanktonlar
            </text>
          </g>
        </g>
      )}

      <IklimBanner
        text={
          showStep2
            ? 'Beş doğal küreden biri değişirse iklim sistemi etkilenir'
            : 'İklim sistemi beş doğal kürenin sürekli etkileşimiyle çalışır'
        }
        accent={showStep2 ? IKLIM_COLORS.greenBorder : IKLIM_COLORS.infoBorder}
      />
    </svg>
  );
}

/** SAHNE 3 — Atmosferin Beş Katmanı ve Sıcaklık Eğrisi */
export function IklimScene03AtmosphereLayers(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const askThink = hasReachedCue(props, 'Bir saniye düşün', 0.44);
  const showOzoneAnswer = hasReachedCue(props, 'ozon tabakası', 0.56);
  const showUpper = hasReachedCue(props, 'mezosfer', 0.68);
  const showTropoHeat = hasReachedCue(props, 'yerden yansıyan ışıma', 0.24);

  const layers = [
    { name: 'Ekzosfer', desc: 'En zayıf yer çekimi', y: 120, h: 78, fill: '#E2E8F0', stroke: '#64748B', text: '#334155' },
    { name: 'Termosfer', desc: 'İyonlaşma · Radyo · Kutup ışıkları', y: 198, h: 86, fill: '#EDE9FE', stroke: '#7C3AED', text: '#5B21B6' },
    { name: 'Mezosfer', desc: 'Gök taşlarını parçalar', y: 284, h: 84, fill: '#E0F2FE', stroke: '#0284C7', text: '#0369A1' },
    { name: 'Stratosfer', desc: 'Ozon tabakası · UV süzer · Isınır ↑', y: 368, h: 98, fill: '#FEF3C7', stroke: '#D97706', text: '#B45309' },
    { name: 'Troposfer', desc: '~%80 gaz · Su buharı · Hava olayları · Soğur ↓', y: 466, h: 108, fill: '#DBEAFE', stroke: '#2563EB', text: '#1E40AF' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="Atmosferin Beş Katmanı"
        subtitle="Troposferde sıcaklık düşer, stratosferde artar"
        accent={IKLIM_COLORS.infoText}
        thumbnail={thumbnail}
      />

      {/* Katman kesiti (sol-orta) */}
      <g transform="translate(86, 0)">
        {layers.map((layer) => (
          <g key={layer.name}>
            <rect
              x="0"
              y={layer.y}
              width="660"
              height={layer.h}
              fill={layer.fill}
              fillOpacity="0.95"
              stroke={layer.stroke}
              strokeWidth="2.5"
            />
            <text x="24" y={layer.y + 34} fill={layer.text} fontSize="22" fontWeight="800">
              {layer.name}
            </text>
            <text x="24" y={layer.y + 62} fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">
              {layer.desc}
            </text>
          </g>
        ))}

        {/* Zemin */}
        <rect x="0" y="574" width="660" height="18" fill="#64748B" />

        {/* Troposfer yerden ışıma ve bulut */}
        <MiniCloud x={560} y={506} scale={0.58} fill="#FFFFFF" stroke="#2563EB" />
        <RainDrops x={560} y={518} phase={props.progress * 3} count={4} spread={32} />
        {showTropoHeat && (
          <g stroke="#EA580C" strokeWidth="3" strokeLinecap="round">
            <line x1="485" y1="568" x2="485" y2="532" />
            <line x1="505" y1="568" x2="505" y2="538" />
          </g>
        )}

        {/* Stratosfer ozon şeridi */}
        <rect x="405" y="408" width="230" height="12" rx="6" fill="#0D9488" fillOpacity="0.7" />
        <text x="520" y="400" textAnchor="middle" fill="#0F766E" fontSize="13" fontWeight="800">Ozon Tabakası</text>

        {/* Mezosfer meteor */}
        {showUpper && (
          <g transform="translate(560, 318)">
            <line x1="-26" y1="-16" x2="8" y2="10" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 4" />
            <circle cx="10" cy="12" r="7" fill="#78350F" />
          </g>
        )}

        {/* Termosfer kutup ışıkları */}
        {showUpper && (
          <path d="M 480,256 Q 520,214 560,248 T 632,226" fill="none" stroke="#10B981" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
        )}
      </g>

      {/* Sağda Sıcaklık Eğrisi + Karşılaştırma / Düşünme Kartı */}
      <g transform="translate(788, 120)">
        <rect x="0" y="0" width="406" height="296" rx="18" fill={IKLIM_COLORS.neutralFill} fillOpacity="0.96" stroke={IKLIM_COLORS.neutralBorder} strokeWidth="2.5" />
        <text x="203" y="32" textAnchor="middle" fill={IKLIM_COLORS.text} fontSize="19" fontWeight="800">
          Yükseldikçe Sıcaklık
        </text>
        {/* Sıcaklık kırık çizgisi */}
        <polyline
          points="240,264 130,204 222,126 112,72"
          fill="none"
          stroke="#DC2626"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="240" cy="264" r="6" fill="#1E40AF" />
        <circle cx="130" cy="204" r="6" fill="#1E40AF" />
        <circle cx="222" cy="126" r="6" fill="#D97706" />
        <text x="252" y="268" fill="#1E40AF" fontSize="14" fontWeight="700">Sıcak</text>
        <text x="48" y="208" fill="#1E40AF" fontSize="14" fontWeight="700">Soğuk</text>
        <text x="234" y="130" fill="#B45309" fontSize="14" fontWeight="700">Artar ↑</text>
      </g>

      {/* Düşünme sorusu ve cevap */}
      <g transform="translate(788, 434)">
        <rect x="0" y="0" width="406" height="158" rx="18" fill={IKLIM_COLORS.warmFill} fillOpacity="0.96" stroke={IKLIM_COLORS.warmBorder} strokeWidth="2.5" />
        <text x="203" y="34" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="18" fontWeight="800">
          {askThink ? 'Düşün: Stratosfer neden ısınır?' : 'Troposfer vs Stratosfer'}
        </text>
        {!showOzoneAnswer ? (
          <text x="203" y="88" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="16" fontWeight="600">
            {askThink ? 'Kısa bir tahmin yürüt...' : 'Troposfer yerden ışıma ile ısınır.'}
          </text>
        ) : (
          <g textAnchor="middle">
            <rect x="28" y="54" width="350" height="80" rx="12" fill={IKLIM_COLORS.greenFill} stroke={IKLIM_COLORS.greenBorder} strokeWidth="2" />
            <text x="203" y="86" fill={IKLIM_COLORS.greenText} fontSize="17" fontWeight="800">
              Ozon tabakası UV ışınlarını emer
            </text>
            <text x="203" y="114" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="600">
              Bu yüzden yükseldikçe sıcaklık artar
            </text>
          </g>
        )}
      </g>

      <IklimBanner
        text="Troposferde yükseldikçe sıcaklık düşer; stratosferde yükseldikçe artar"
        accent={IKLIM_COLORS.warmBorder}
      />
    </svg>
  );
}

/** SAHNE 4 — Sıcaklık ve Astronomik Faktörler */
export function IklimScene04TempAstronomical(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const st = cueStage(props, [
    { phrase: 'yirmi bir Haziran', fallbackProgress: 0.58 },
    { phrase: 'yirmi bir Aralık', fallbackProgress: 0.72 },
    { phrase: 'ekinoks', fallbackProgress: 0.85 },
  ]);

  const dateLabel =
    st.stage === 1
      ? '21 Haziran · Yengeç Dönencesi’ne dik'
      : st.stage === 2
        ? '21 Aralık · Oğlak Dönencesi’ne dik'
        : st.stage === 3
          ? '21 Mart / 23 Eylül · Ekvator’a dik'
          : '23° 27′ Eksen Eğikliği';

  const rayTargetY = st.stage === 1 ? -46 : st.stage === 2 ? 46 : 0;
  const thermoLevel = st.stage === 1 ? 0.86 : st.stage === 2 ? 0.34 : 0.65;
  const tiltDeg = st.stage === 2 ? -23.45 : 23.45;

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full" fontFamily={IKLIM_FONT}>
      <IklimBackground />
      <IklimHeader
        title="Sıcaklık ve Astronomik Faktörler"
        subtitle={dateLabel}
        accent={IKLIM_COLORS.warmText}
        thumbnail={thumbnail}
      />

      {/* Güneş (sol) */}
      <SunIcon x={188} y={358} r={54} />

      {/* Paralel Güneş ışınları */}
      <g stroke="#F59E0B" strokeWidth="4" strokeLinecap="round">
        <line x1="274" y1="278" x2="468" y2="278" />
        <line x1="274" y1="358" x2="468" y2="358" />
        <line x1="274" y1="438" x2="468" y2="438" />
        {/* Aktif dik ışın vurgusu */}
        <line
          x1="274"
          y1={358 + rayTargetY}
          x2="496"
          y2={358 + rayTargetY}
          stroke="#DC2626"
          strokeWidth="6"
        />
        <polygon
          points={`504,${358 + rayTargetY} 488,${350 + rayTargetY} 488,${366 + rayTargetY}`}
          fill="#DC2626"
        />
      </g>

      {/* Eğik eksenli Dünya */}
      <g transform={`translate(620, 358) rotate(${r2(tiltDeg)})`}>
        <circle cx="0" cy="0" r="126" fill="#7DD3FC" stroke="#0369A1" strokeWidth="3.5" />
        {/* Kıtalar */}
        <path d="M -52,-54 Q -8,-72 28,-30 Q 44,12 4,48 Q -48,46 -64,4 Z" fill="#86EFAC" stroke="#047857" strokeWidth="2" />
        {/* Ekvator */}
        <line x1="-126" y1="0" x2="126" y2="0" stroke="#0F172A" strokeWidth="2.5" strokeDasharray="8 5" />
        {/* Yengeç ve Oğlak Dönenceleri */}
        <line x1="-116" y1="-48" x2="116" y2="-48" stroke="#D97706" strokeWidth="2" />
        <line x1="-116" y1="48" x2="116" y2="48" stroke="#D97706" strokeWidth="2" />
        {/* Eksen çizgisi */}
        <line x1="0" y1="-156" x2="0" y2="156" stroke="#334155" strokeWidth="3" strokeDasharray="6 4" />
        <text x="0" y="-164" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="800">23° 27′</text>
      </g>

      {/* Sağda 3 kompakt bilgi kartı (sabit netlikte) */}
      <g transform="translate(816, 178)">
        <rect x="0" y="0" width="232" height="96" rx="16" fill={IKLIM_COLORS.warmFill} fillOpacity="0.96" stroke={IKLIM_COLORS.warmBorder} strokeWidth="2.5" />
        <text x="116" y="34" textAnchor="middle" fill={IKLIM_COLORS.warmText} fontSize="17" fontWeight="800">21 Haziran</text>
        <text x="116" y="64" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="600">Yengeç Dönencesi’ne dik</text>

        <rect x="0" y="114" width="232" height="96" rx="16" fill={IKLIM_COLORS.infoFill} fillOpacity="0.96" stroke={IKLIM_COLORS.infoBorder} strokeWidth="2.5" />
        <text x="116" y="148" textAnchor="middle" fill={IKLIM_COLORS.infoText} fontSize="17" fontWeight="800">21 Mart / 23 Eylül</text>
        <text x="116" y="178" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="600">Ekvator’a dik (Ekinoks)</text>

        <rect x="0" y="228" width="232" height="96" rx="16" fill={IKLIM_COLORS.coldFill} fillOpacity="0.96" stroke={IKLIM_COLORS.coldBorder} strokeWidth="2.5" />
        <text x="116" y="262" textAnchor="middle" fill={IKLIM_COLORS.coldText} fontSize="17" fontWeight="800">21 Aralık</text>
        <text x="116" y="292" textAnchor="middle" fill={IKLIM_COLORS.textMuted} fontSize="15" fontWeight="600">Oğlak Dönencesi’ne dik</text>
      </g>

      {/* Termometre */}
      <ThermometerGauge x={1142} y={348} level={thermoLevel} label="°C" scale={1.08} />

      <IklimBanner
        text="Geoit şekil ve eksen eğikliği, Güneş ışınlarının geliş açısını değiştirir"
        accent={IKLIM_COLORS.warmBorder}
      />
    </svg>
  );
}
