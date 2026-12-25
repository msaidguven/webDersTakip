'use client';

import React from 'react';
import { cueProgress, cueStage, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  DataLabBg,
  getPauseWindowState,
  LAB,
  round2,
  SampleDataTag,
  SceneTitle,
  ThinkTimer,
  trNum,
} from './shared';

/** Sahne 13: Ortadaki ve en sık olan */
export function Scene13OrtadakiVeEnSikOlan(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'En çok tekrar', fallbackProgress: 0.28 },
    { phrase: 'Veri sayısı çiftse', fallbackProgress: 0.54 },
  ]);

  const data = [10, 12, 15, 15, 15, 18, 20, 22, 26];

  return (
    <DataLabBg idPrefix="s13" ariaLabel="Ortanca ve tepe değer">
      <SceneTitle
        text={stage === 0 ? 'Ortanca: 15' : stage === 1 ? 'Tepe değer: 15' : '(6 + 8) ÷ 2 = 7'}
        y={102}
        size={46}
        color={stage === 1 ? LAB.yellow : LAB.teal}
      />
      <SampleDataTag x={1125} y={92} />

      {stage < 2 ? (
        <g transform="translate(0, 320)">
          {data.map((val, i) => {
            const x = 148 + i * 112;
            const isMedian = stage === 0 && i === 4;
            const isMode = stage === 1 && val === 15;
            const highlight = isMedian || isMode;
            const yOff = isMode ? -28 : 0;
            return (
              <g key={i} transform={`translate(${x}, ${yOff})`} opacity={highlight ? 1 : 0.3}>
                <rect
                  x="-42"
                  y="-48"
                  width="84"
                  height="96"
                  rx="16"
                  fill={highlight ? LAB.panelAlt : LAB.panel}
                  stroke={isMode ? LAB.yellow : isMedian ? LAB.teal : LAB.border}
                  strokeWidth={highlight ? 3.5 : 2}
                />
                <text x="0" y="10" textAnchor="middle" fill={LAB.text} fontSize="30" fontWeight="700">{val}</text>
              </g>
            );
          })}
          <text x="640" y="135" textAnchor="middle" fill={LAB.muted} fontSize="22">
            Sıralı okula geliş süreleri (dk)
          </text>
        </g>
      ) : (
        <g transform="translate(0, 320)">
          {[4, 6, 8, 10].map((val, i) => {
            const x = 400 + i * 160;
            const mid = i === 1 || i === 2;
            return (
              <g key={val} transform={`translate(${x}, 0)`} opacity={mid ? 1 : 0.35}>
                <rect x="-56" y="-54" width="112" height="108" rx="18" fill={LAB.panelAlt} stroke={mid ? LAB.teal : LAB.border} strokeWidth="3" />
                <text x="0" y="12" textAnchor="middle" fill={LAB.text} fontSize="36" fontWeight="700">{val}</text>
              </g>
            );
          })}
          <text x="640" y="135" textAnchor="middle" fill={LAB.teal} fontSize="28" fontWeight="700">Ortanca: 7</text>
        </g>
      )}
    </DataLabBg>
  );
}

/** Sahne 14: En uçtan en uca: Açıklık */
export function Scene14EnUctanEnUcaAciklik(props: PreviewSceneProps) {
  const showMean = hasReachedCue(props, 'Toplam seksen beş', 0.44);
  const showRange = hasReachedCue(props, 'En büyükten', 0.62);
  const pause = getPauseWindowState(props, { nextCue: 'Toplam seksen beş', pauseSec: 4 });

  const scores = [15, 16, 17, 18, 19];

  return (
    <DataLabBg idPrefix="s14" ariaLabel="Açıklık ve ortalama">
      <SceneTitle
        text={showRange ? '19 − 15 = 4' : showMean ? '85 ÷ 5 = 17' : 'Ortalama ve açıklık kaç?'}
        y={96}
        size={44}
        color={showRange ? LAB.yellow : LAB.teal}
      />
      <SampleDataTag x={1125} y={92} />

      {/* 5 basamak */}
      <g transform="translate(0, 480)">
        <line x1="250" y1="0" x2="1030" y2="0" stroke={LAB.text} strokeWidth="3" />
        {scores.map((val, i) => {
          const shownVal = showMean && !showRange ? 17 : val;
          const h = shownVal * 13.5;
          const x = 315 + i * 140;
          const isEdge = showRange && (i === 0 || i === 4);
          return (
            <g key={i}>
              <rect
                x={x - 42}
                y={-h}
                width="84"
                height={h}
                rx="10"
                fill={isEdge ? LAB.yellow : LAB.teal}
              />
              <text x={x} y={-h - 14} textAnchor="middle" fill={LAB.text} fontSize="24" fontWeight="700">{val}</text>
              <text x={x} y="32" textAnchor="middle" fill={LAB.muted} fontSize="16">Maç {i + 1}</text>
            </g>
          );
        })}

        {/* Açıklık cetveli */}
        {showRange && (
          <g>
            <line x1="1010" y1={-15 * 13.5} x2="1010" y2={-19 * 13.5} stroke={LAB.yellow} strokeWidth="5" />
            <text x="1058" y={-17 * 13.5 + 8} textAnchor="start" fill={LAB.yellow} fontSize="28" fontWeight="800">4</text>
          </g>
        )}
      </g>

      <ThinkTimer x={640} y={592} state={pause} />
    </DataLabBg>
  );
}

/** Sahne 15: Ortalamadan ne kadar uzak? */
export function Scene15OrtalamadanNeKadarUzak(props: PreviewSceneProps) {
  const showSum = hasReachedCue(props, 'Uzaklıkların toplamı', 0.30);
  const showDiv = hasReachedCue(props, 'Dokuza bölünce', 0.45);
  const pStrings = cueProgress(props, 'uzaklığını ölçelim', 0, 0.3, 1.2);

  const data = [10, 12, 15, 15, 15, 18, 20, 22, 26];
  const dists = [7, 5, 2, 2, 2, 1, 3, 5, 9];
  const xOf = (v: number) => 200 + ((v - 10) / 16) * 880;
  const meanX = xOf(17);

  return (
    <DataLabBg idPrefix="s15" ariaLabel="Ortalama mutlak sapma">
      <SceneTitle
        text={showDiv ? '36 ÷ 9 = 4 dk' : showSum ? 'Uzaklıklar toplamı: 36' : 'Ortalamaya uzaklıklar'}
        y={96}
        size={44}
        color={showDiv ? LAB.teal : LAB.text}
      />
      <SampleDataTag x={1125} y={92} />

      {/* 17 ortalama çizgisi */}
      <line x1={round2(meanX)} y1="150" x2={round2(meanX)} y2="495" stroke={LAB.yellow} strokeWidth="3.5" strokeDasharray="8 6" />
      <text x={round2(meanX)} y="142" textAnchor="middle" fill={LAB.yellow} fontSize="20" fontWeight="700">17 dk</text>

      {/* Uzaklık ipleri */}
      {data.map((val, i) => {
        const y = 182 + i * 33;
        const x = xOf(val);
        const curX = lerp(x, meanX, easeOutCubic(pStrings));
        return (
          <g key={i}>
            <line x1={round2(x)} y1={y} x2={round2(curX)} y2={y} stroke={LAB.teal} strokeWidth="4" />
            <circle cx={round2(x)} cy={y} r="7" fill={LAB.text} />
            <text
              x={round2((x + meanX) / 2)}
              y={y - 7}
              textAnchor="middle"
              fill={LAB.teal}
              fontSize="14"
              fontWeight="700"
            >
              {dists[i]}
            </text>
          </g>
        );
      })}

      {/* 36 birimlik şerit ve 9 eşit parça */}
      {showSum && (
        <g transform="translate(190, 520)">
          <rect x="0" y="0" width="900" height="44" rx="10" fill={LAB.panelAlt} stroke={LAB.teal} strokeWidth="2.5" />
          {showDiv
            ? [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
                <g key={k}>
                  <line x1={k * 100} y1="0" x2={k * 100} y2="44" stroke={LAB.teal} strokeWidth="2" />
                  <text x={k * 100 + 50} y="28" textAnchor="middle" fill={LAB.text} fontSize="20" fontWeight="700">4</text>
                </g>
              ))
            : <text x="450" y="29" textAnchor="middle" fill={LAB.teal} fontSize="24" fontWeight="700">36 dk</text>}
        </g>
      )}
    </DataLabBg>
  );
}

/** Sahne 16: Koçun cevabı */
export function Scene16KocunCevabi(props: PreviewSceneProps) {
  const showRange = hasReachedCue(props, 'Açıklık Ada için', 0.40);
  const showOms = hasReachedCue(props, 'Ortalama mutlak sapma', 0.56);
  const showVerdict = hasReachedCue(props, 'Ada daha istikrarlı', 0.72);
  const pause = getPauseWindowState(props, { nextCue: 'Açıklık Ada için', pauseSec: 4 });

  const ada = [12, 11, 12, 13, 12];
  const deniz = [9, 18, 6, 15, 12];
  const xOf = (v: number) => 220 + ((v - 5) / 14) * 840;
  const meanX = xOf(12);

  return (
    <DataLabBg idPrefix="s16" ariaLabel="Koçun cevabı">
      <SceneTitle
        text={showVerdict ? 'Ada daha istikrarlı' : 'Eşit ortalama: 12'}
        y={94}
        size={44}
        color={showVerdict ? LAB.teal : LAB.text}
      />
      <SampleDataTag x={1125} y={92} />

      {/* Ortak eksen ve 12 ortalama çizgisi */}
      <line x1={round2(meanX)} y1="150" x2={round2(meanX)} y2="495" stroke={LAB.text} strokeWidth="3" strokeDasharray="8 6" />
      <text x={round2(meanX)} y="140" textAnchor="middle" fill={LAB.text} fontSize="18" fontWeight="700">Ort. 12</text>

      {/* Ada grafiği */}
      <g transform="translate(0, 235)">
        <text x="165" y="6" textAnchor="end" fill={LAB.teal} fontSize="26" fontWeight="700">Ada</text>
        <line x1="220" y1="0" x2="1060" y2="0" stroke={LAB.border} strokeWidth="2" />
        {ada.map((v, i) => (
          <circle key={i} cx={round2(xOf(v))} cy={i === 0 ? -18 : i === 2 ? 0 : i === 4 ? 18 : 0} r="12" fill={LAB.teal} />
        ))}
        {showRange && (
          <text x="640" y="64" textAnchor="middle" fill={LAB.teal} fontSize="24" fontWeight="700">
            {showOms ? `Açıklık: 2 · OMS: ${trNum(0.4)}` : 'Açıklık: 2'}
          </text>
        )}
      </g>

      {/* Deniz grafiği */}
      <g transform="translate(0, 415)">
        <text x="165" y="6" textAnchor="end" fill={LAB.yellow} fontSize="26" fontWeight="700">Deniz</text>
        <line x1="220" y1="0" x2="1060" y2="0" stroke={LAB.border} strokeWidth="2" />
        {deniz.map((v, i) => (
          <circle key={i} cx={round2(xOf(v))} cy="0" r="12" fill={LAB.yellow} />
        ))}
        {showRange && (
          <text x="640" y="64" textAnchor="middle" fill={LAB.yellow} fontSize="24" fontWeight="700">
            {showOms ? `Açıklık: 12 · OMS: ${trNum(3.6)}` : 'Açıklık: 12'}
          </text>
        )}
      </g>

      <text x="640" y="538" textAnchor="middle" fill={LAB.muted} fontSize="20">Maç sayısı (puan)</text>
      <ThinkTimer x={640} y={600} state={pause} />
    </DataLabBg>
  );
}

/** Sahne 17: Ateş nasıl değişti? */
export function Scene17AtesNasilDegisti(props: PreviewSceneProps) {
  const showLine = hasReachedCue(props, 'Zamanla değişen', 0.42);
  const showDiff = hasReachedCue(props, 'Sıcaklık toplam', 0.62);
  const pause = getPauseWindowState(props, { nextCue: 'Zamanla değişen', pauseSec: 4 });

  const pts = [
    { h: 1, t: 38.5 },
    { h: 2, t: 38.0 },
    { h: 3, t: 37.5 },
    { h: 4, t: 37.0 },
    { h: 5, t: 36.8 },
  ];
  const xOf = (h: number) => 270 + (h - 1) * 185;
  const yOf = (t: number) => 470 - ((t - 36.0) / 3.0) * 280;
  const poly = pts.map((p) => `${round2(xOf(p.h))},${round2(yOf(p.t))}`).join(' ');

  return (
    <DataLabBg idPrefix="s17" ariaLabel="Çizgi grafiği: sıcaklık değişimi">
      <SceneTitle
        text={showDiff ? '38,5 − 36,8 = 1,7 °C düşüş' : 'Çizgi grafiği'}
        y={94}
        size={44}
        color={showDiff ? LAB.teal : LAB.text}
      />
      <SampleDataTag x={1125} y={92} />

      {/* Eksenler ve kırık eksen işareti */}
      <line x1="220" y1="160" x2="220" y2="500" stroke={LAB.text} strokeWidth="3" />
      <path d="M 210 492 L 230 484 L 210 476" fill="none" stroke={LAB.yellow} strokeWidth="3" />
      <line x1="220" y1="500" x2="1060" y2="500" stroke={LAB.text} strokeWidth="3" />

      {[36, 37, 38, 39].map((v) => (
        <g key={v}>
          <line x1="210" y1={round2(yOf(v))} x2="1060" y2={round2(yOf(v))} stroke={LAB.gridMajor} strokeWidth="1" />
          <text x="202" y={round2(yOf(v) + 6)} textAnchor="end" fill={LAB.muted} fontSize="18">{v}</text>
        </g>
      ))}
      <text x="155" y="330" textAnchor="middle" fill={LAB.text} fontSize="18" transform="rotate(-90 155 330)">Sıcaklık (°C)</text>
      <text x="640" y="556" textAnchor="middle" fill={LAB.text} fontSize="22">Saat</text>

      {showLine && <polyline points={poly} fill="none" stroke={LAB.teal} strokeWidth="5" strokeLinejoin="round" />}
      {pts.map((p) => (
        <g key={p.h}>
          <circle cx={round2(xOf(p.h))} cy={round2(yOf(p.t))} r="10" fill={LAB.yellow} />
          <text x={round2(xOf(p.h))} y={round2(yOf(p.t) - 18)} textAnchor="middle" fill={LAB.text} fontSize="18" fontWeight="700">
            {trNum(p.t)}
          </text>
          <text x={round2(xOf(p.h))} y="528" textAnchor="middle" fill={LAB.muted} fontSize="18">{p.h}</text>
        </g>
      ))}

      <ThinkTimer x={640} y={606} state={pause} />
    </DataLabBg>
  );
}

/** Sahne 18: Doğru grafiği seç */
export function Scene18DogruGrafigiSec(props: PreviewSceneProps) {
  const showLine = hasReachedCue(props, 'Çünkü zamana bağlı', 0.34);
  const showBar = hasReachedCue(props, 'Ulaşım türlerinin', 0.58);
  const showDot = hasReachedCue(props, 'Sayısal değerlerin', 0.82);
  const pause = getPauseWindowState(props, { nextCue: 'Çünkü zamana bağlı', pauseSec: 4 });

  const mode = showDot ? 'dot' : showBar ? 'bar' : 'line';

  return (
    <DataLabBg idPrefix="s18" ariaLabel="Doğru grafiği seç">
      <SceneTitle
        text={mode === 'dot' ? 'Yığılma: nokta' : mode === 'bar' ? 'Kategori sıklığı: sütun' : 'Zamanla değişim: çizgi'}
        y={96}
        size={42}
        color={mode === 'bar' ? LAB.yellow : LAB.teal}
      />

      {/* Tek veri kartı */}
      <g transform="translate(185, 245)">
        <rect x="0" y="0" width="370" height="220" rx="22" fill={LAB.panel} stroke={mode === 'bar' ? LAB.yellow : LAB.teal} strokeWidth="3" />
        <text x="185" y="102" textAnchor="middle" fill={LAB.text} fontSize="28" fontWeight="700">
          {mode === 'dot' ? 'Süre listesi (dk)' : mode === 'bar' ? 'Ulaşım türü' : 'Hava sıcaklığı'}
        </text>
        <text x="185" y="148" textAnchor="middle" fill={LAB.muted} fontSize="22">
          {mode === 'dot' ? '10, 12, 15, 15…' : mode === 'bar' ? 'Yürüyüş, servis…' : 'Altın fiyatı'}
        </text>
      </g>

      {/* Tek grafik önizlemesi */}
      <g transform="translate(650, 200)">
        <rect x="0" y="0" width="445" height="310" rx="22" fill={LAB.panelAlt} stroke={LAB.border} strokeWidth="2.5" />
        {mode === 'line' && (showLine || true) && (
          <polyline points="60,220 150,150 240,185 330,95 390,125" fill="none" stroke={LAB.teal} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {mode === 'bar' && (
          <g>
            <rect x="75" y="120" width="66" height="130" rx="8" fill={LAB.yellow} />
            <rect x="190" y="72" width="66" height="178" rx="8" fill={LAB.yellow} />
            <rect x="305" y="155" width="66" height="95" rx="8" fill={LAB.yellow} />
          </g>
        )}
        {mode === 'dot' && (
          <g>
            <line x1="55" y1="240" x2="390" y2="240" stroke={LAB.text} strokeWidth="3" />
            {[110, 175, 230, 230, 230, 290, 345].map((x, i) => (
              <circle key={i} cx={x} cy={i === 3 ? 176 : i === 4 ? 132 : 218} r="15" fill={LAB.teal} />
            ))}
          </g>
        )}
      </g>

      <ThinkTimer x={640} y={592} state={pause} />
    </DataLabBg>
  );
}
