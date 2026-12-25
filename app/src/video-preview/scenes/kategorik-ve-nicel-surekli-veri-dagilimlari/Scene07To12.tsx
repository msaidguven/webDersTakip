'use client';

import React from 'react';
import { clamp01, cueProgress, cueStage, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  DataLabBg,
  getPauseWindowState,
  LAB,
  round2,
  SampleDataTag,
  SceneTitle,
  ThinkTimer,
} from './shared';

/** Sahne 7: Araştırmanın dört durağı */
export function Scene07ArastirmaninDortDuragi(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Sonra veriyi', fallbackProgress: 0.22 },
    { phrase: 'Ardından analiz', fallbackProgress: 0.45 },
    { phrase: 'Son olarak', fallbackProgress: 0.65 },
  ]);

  const nodes = [
    { label: 'Soru', x: 340, y: 245, color: LAB.teal },
    { label: 'Veri toplama', x: 940, y: 245, color: LAB.yellow },
    { label: 'Analiz', x: 940, y: 475, color: LAB.teal },
    { label: 'Yorum ve karar', x: 340, y: 475, color: LAB.yellow },
  ];

  return (
    <DataLabBg idPrefix="s07" ariaLabel="Araştırmanın dört durağı">
      <SceneTitle text="Araştırmanın dört durağı" y={94} size={42} />

      {/* Döngü yolları */}
      <path
        d="M 480 245 L 800 245 M 940 300 L 940 420 M 800 475 L 480 475 M 340 420 L 340 300"
        fill="none"
        stroke={LAB.border}
        strokeWidth="4"
        strokeDasharray="10 8"
      />

      {nodes.map((n, i) => {
        const active = i === stage;
        return (
          <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
            <rect
              x="-145"
              y="-52"
              width="290"
              height="104"
              rx="22"
              fill={active ? LAB.panelAlt : LAB.panel}
              stroke={active ? n.color : LAB.border}
              strokeWidth={active ? 4 : 2}
              opacity={active ? 1 : 0.6}
            />
            <text x="0" y="10" textAnchor="middle" fill={active ? LAB.text : LAB.muted} fontSize="28" fontWeight="700">
              {n.label}
            </text>
          </g>
        );
      })}
    </DataLabBg>
  );
}

/** Sahne 8: Herkese soramazsak? */
export function Scene08HerkeseSoramazsak(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Onu temsil', fallbackProgress: 0.45 },
  ]);
  const pSample = cueProgress(props, 'Onu temsil', 0.45, 0.9, 1.0);

  const cityPoints = [
    [260, 250], [320, 320], [300, 410], [380, 270], [410, 370],
    [470, 230], [500, 430], [560, 290], [600, 390], [670, 240],
    [710, 340], [740, 440], [820, 260], [860, 360], [920, 290],
    [960, 410], [1010, 330], [440, 320], [620, 300], [800, 400],
  ];
  const sampleIdx = [1, 4, 8, 12, 16, 18];

  return (
    <DataLabBg idPrefix="s08" ariaLabel="Evren ve örneklem">
      <SceneTitle
        text={stage === 0 ? 'Evren: hedeflenen tüm grup' : 'Örneklem: yansız seçilen temsilciler'}
        y={94}
        size={40}
        color={stage === 0 ? LAB.yellow : LAB.teal}
      />

      {/* Evren halkası */}
      <ellipse cx="640" cy="355" rx="460" ry="185" fill={LAB.panel} stroke={LAB.yellow} strokeWidth="3" opacity={stage === 0 ? 1 : 0.45} />

      {/* Noktalar */}
      {cityPoints.map(([x, y], i) => {
        const picked = sampleIdx.includes(i);
        const t = picked ? easeInOutCubic(pSample) : 0;
        const idx = sampleIdx.indexOf(i);
        const tx = picked ? 570 + (idx % 3) * 70 : x;
        const ty = picked ? 328 + Math.floor(idx / 3) * 56 : y;
        return (
          <circle
            key={i}
            cx={round2(lerp(x, tx, t))}
            cy={round2(lerp(y, ty, t))}
            r={picked && stage >= 1 ? 11 : 7}
            fill={picked && stage >= 1 ? LAB.teal : LAB.yellow}
            opacity={picked || stage === 0 ? 1 : 0.4}
          />
        );
      })}

      {/* Örneklem halkası */}
      {stage >= 1 && (
        <ellipse
          cx="640"
          cy="355"
          rx="145"
          ry="92"
          fill={LAB.tealSoft}
          stroke={LAB.teal}
          strokeWidth="3.5"
          opacity={round2(easeOutCubic(pSample))}
        />
      )}
    </DataLabBg>
  );
}

/** Sahne 9: Tek sınıf herkesi anlatır mı? */
export function Scene09TekSinifHerkesiAnlatirMi(props: PreviewSceneProps) {
  const showBiasExplain = hasReachedCue(props, 'Evren ildeki', 0.41);
  const showCanteen = hasReachedCue(props, 'Sen olsan kantin', 0.65);
  const showFix = hasReachedCue(props, 'İlin farklı', 0.87);

  const pause1 = getPauseWindowState(props, { nextCue: 'Evren ildeki', pauseSec: 4 });
  const pause2 = getPauseWindowState(props, { nextCue: 'İlin farklı', pauseSec: 4 });

  const schools = [
    { x: 300, y: 270, lbl: 'A (7/A)' },
    { x: 540, y: 230, lbl: 'B' },
    { x: 820, y: 255, lbl: 'C' },
    { x: 960, y: 390, lbl: 'D' },
    { x: 640, y: 445, lbl: 'E' },
    { x: 350, y: 430, lbl: 'F' },
  ];

  return (
    <DataLabBg idPrefix="s09" ariaLabel="Örneklem yanlılığı">
      <SceneTitle
        text={showFix ? 'Farklı bölgeler, rastgele seçim' : 'Yanlı örneklem'}
        y={92}
        size={42}
        color={showFix ? LAB.teal : LAB.coral}
      />

      {/* Kurgu il şeması */}
      <rect x="200" y="148" width="880" height="318" rx="28" fill={LAB.panel} stroke={showFix ? LAB.teal : LAB.coral} strokeWidth="3" />

      {schools.map((s, i) => {
        const isOnlyA = !showCanteen && i === 0;
        const isSampled = showFix && (i === 0 || i === 2 || i === 3 || i === 4);
        const lit = isOnlyA || isSampled;
        return (
          <g key={s.lbl} transform={`translate(${s.x}, ${s.y - 26})`} opacity={lit ? 1 : 0.45}>
            <circle
              cx="0"
              cy="0"
              r={isOnlyA ? 52 : 34}
              fill={isOnlyA ? LAB.coralSoft : isSampled ? LAB.tealSoft : LAB.panelAlt}
              stroke={isOnlyA ? LAB.coral : isSampled ? LAB.teal : LAB.border}
              strokeWidth={lit ? 3.5 : 2}
            />
            <text x="0" y="7" textAnchor="middle" fill={LAB.text} fontSize={isOnlyA ? 18 : 20} fontWeight="700">
              {showCanteen && i === 0 ? 'A' : s.lbl}
            </text>
          </g>
        );
      })}

      {showBiasExplain && !showCanteen && (
        <text x="640" y="508" textAnchor="middle" fill={LAB.coral} fontSize="24" fontWeight="700">
          30 öğrenci tüm ili temsil edemez
        </text>
      )}

      {showCanteen && !showFix && (
        <text x="640" y="508" textAnchor="middle" fill={LAB.yellow} fontSize="22" fontWeight="600">
          Kantin fiyatları için nereden veri alırsın?
        </text>
      )}

      <ThinkTimer x={640} y={566} state={!showCanteen ? pause1 : pause2} />
    </DataLabBg>
  );
}

/** Sahne 10: İyi anket yönlendirmez */
export function Scene10IyiAnketYonlendirmez(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Bu soru ise', fallbackProgress: 0.24 },
    { phrase: 'Planımız', fallbackProgress: 0.44 },
    { phrase: 'Dokuz kişi', fallbackProgress: 0.78 },
  ]);

  return (
    <DataLabBg idPrefix="s10" ariaLabel="İyi anket yönlendirmez">
      <SceneTitle text="İyi anket yönlendirmez" y={94} size={42} />

      {/* Tablet anket */}
      <g transform="translate(260, 155)">
        <rect x="0" y="0" width="760" height="250" rx="28" fill={LAB.panel} stroke={stage === 0 ? LAB.coral : LAB.teal} strokeWidth="3.5" />
        {stage === 0 ? (
          <g>
            <text x="380" y="108" textAnchor="middle" fill={LAB.text} fontSize="30" fontWeight="700">
              Okula geç kalmak kötü, değil mi?
            </text>
            <line x1="110" y1="98" x2="650" y2="98" stroke={LAB.coral} strokeWidth="5" />
            <text x="380" y="168" textAnchor="middle" fill={LAB.coral} fontSize="24" fontWeight="700">Yönlendirici soru</text>
          </g>
        ) : (
          <g>
            <text x="380" y="108" textAnchor="middle" fill={LAB.text} fontSize="30" fontWeight="700">
              Bugün okula gelmen kaç dakika sürdü?
            </text>
            <text x="380" y="168" textAnchor="middle" fill={LAB.teal} fontSize="24" fontWeight="700">Açık ve ölçülebilir</text>
          </g>
        )}
      </g>

      {/* Plan: Kim / Ne zaman / Nasıl */}
      {stage >= 2 && (
        <g transform="translate(0, 445)">
          {[
            { t: 'Kim?', v: '9 öğrenci', x: 310 },
            { t: 'Ne zaman?', v: 'Aynı sabah', x: 640 },
            { t: 'Nasıl?', v: 'Dakika', x: 970 },
          ].map((item) => (
            <g key={item.t} transform={`translate(${item.x}, 0)`}>
              <rect x="-140" y="0" width="280" height="106" rx="18" fill={LAB.panelAlt} stroke={LAB.yellow} strokeWidth="2.5" />
              <text x="0" y="42" textAnchor="middle" fill={LAB.yellow} fontSize="24" fontWeight="700">{item.t}</text>
              <text x="0" y="80" textAnchor="middle" fill={LAB.text} fontSize="22">{item.v}</text>
            </g>
          ))}
        </g>
      )}
    </DataLabBg>
  );
}

/** Sahne 11: Noktalar nerede toplanıyor? */
export function Scene11NoktalarNeredeToplaniyor(props: PreviewSceneProps) {
  const data = [10, 12, 15, 15, 15, 18, 20, 22, 26];
  const counts: Record<number, number> = {};
  const pDrop = easeOutCubic(clamp01(props.progress * 1.6));
  const stackHighlight = hasReachedCue(props, 'Aynı değerler', 0.32);

  const xOf = (v: number) => 210 + ((v - 10) / 16) * 860;

  return (
    <DataLabBg idPrefix="s11" ariaLabel="Nokta grafiği">
      <SceneTitle text="Nokta grafiği" y={94} size={42} />
      <SampleDataTag x={1125} y={90} />

      {/* Eksen */}
      <line x1="170" y1="455" x2="1110" y2="455" stroke={LAB.text} strokeWidth="3" />
      {[10, 12, 14, 16, 18, 20, 22, 24, 26].map((tick) => {
        const x = xOf(tick);
        return (
          <g key={tick}>
            <line x1={x} y1="448" x2={x} y2="466" stroke={LAB.text} strokeWidth="2" />
            <text x={x} y="496" textAnchor="middle" fill={LAB.muted} fontSize="20">{tick}</text>
          </g>
        );
      })}
      <text x="640" y="544" textAnchor="middle" fill={LAB.text} fontSize="24" fontWeight="600">
        Okula geliş süresi (dk)
      </text>

      {/* Noktalar */}
      {data.map((val, i) => {
        const stackIdx = (counts[val] = (counts[val] ?? 0) + 1) - 1;
        const show = pDrop > i * 0.08;
        if (!show) return null;
        const is15 = val === 15 && stackHighlight;
        return (
          <circle
            key={i}
            cx={round2(xOf(val))}
            cy={422 - stackIdx * 42}
            r="17"
            fill={is15 ? LAB.yellow : LAB.teal}
          />
        );
      })}
    </DataLabBg>
  );
}

/** Sahne 12: Denge noktası: Ortalama */
export function Scene12DengeNoktasiOrtalama(props: PreviewSceneProps) {
  const showDiv = hasReachedCue(props, 'Veri sayısı dokuza', 0.30);
  const pBalance = cueProgress(props, 'denge noktası', 0.55, 0.95, 1.0);

  const data = [10, 12, 15, 15, 15, 18, 20, 22, 26];
  const counts: Record<number, number> = {};
  const xOf = (v: number) => 220 + ((v - 10) / 16) * 840;
  const fulcrumX = xOf(17);
  const tilt = round2((1 - easeInOutCubic(pBalance)) * Math.sin(props.progress * 10) * 5);

  return (
    <DataLabBg idPrefix="s12" ariaLabel="Denge noktası: Ortalama">
      <SceneTitle text="153 ÷ 9 = 17 dk" y={102} size={46} color={showDiv ? LAB.teal : LAB.text} />
      <SampleDataTag x={1125} y={92} />

      {/* Denge tahtası */}
      <g transform={`translate(${round2(fulcrumX)}, 410) rotate(${tilt})`}>
        <line x1={220 - fulcrumX} y1="0" x2={1060 - fulcrumX} y2="0" stroke={LAB.text} strokeWidth="6" strokeLinecap="round" />
        {data.map((val, i) => {
          const stackIdx = (counts[val] = (counts[val] ?? 0) + 1) - 1;
          return (
            <circle
              key={i}
              cx={round2(xOf(val) - fulcrumX)}
              cy={-26 - stackIdx * 36}
              r="14"
              fill={LAB.teal}
            />
          );
        })}
      </g>

      {/* Üçgen destek noktası (17) */}
      <polygon
        points={`${round2(fulcrumX)},414 ${round2(fulcrumX - 28)},468 ${round2(fulcrumX + 28)},468`}
        fill={LAB.yellow}
      />
      <text x={round2(fulcrumX)} y="510" textAnchor="middle" fill={LAB.yellow} fontSize="28" fontWeight="800">17 dk</text>
      <text x="640" y="560" textAnchor="middle" fill={LAB.muted} fontSize="22">Okula geliş süresi (dk)</text>
    </DataLabBg>
  );
}
