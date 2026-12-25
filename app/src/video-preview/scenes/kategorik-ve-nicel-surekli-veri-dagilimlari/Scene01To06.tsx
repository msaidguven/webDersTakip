'use client';

import React from 'react';
import { clamp01, cueProgress, cueStage, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  DataLabBg,
  fadeSlide,
  getPauseWindowState,
  LAB,
  round2,
  SampleDataTag,
  SceneTitle,
  ThinkTimer,
} from './shared';

/** Sahne 1: Koç kimi seçmeli? */
export function Scene01KocKimiSecmeli(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Tabelaya bak', fallbackProgress: 0.25 },
    { phrase: 'Peki gerçekten', fallbackProgress: 0.50 },
  ]);
  const pScores = cueProgress(props, 'Son maç', 0, 0.24, 1.2);
  const pBoard = cueProgress(props, 'Tabelaya bak', 0.25, 0.45, 0.8);
  const pause = getPauseWindowState(props, { pauseSec: 4 });
  const arrowAngle = stage >= 2 ? round2(Math.sin(props.sceneTime * 3.4) * 28) : 0;

  const adaScores = [12, 11, 12, 13, 12];
  const denizScores = [9, 18, 6, 15, 12];

  return (
    <DataLabBg idPrefix="s01" ariaLabel="Koç kimi seçmeli?">
      {/* Basit basketbol potası silueti ve saha çizgisi */}
      <line x1="120" y1="538" x2="1160" y2="538" stroke={LAB.border} strokeWidth="2.5" />
      <g transform="translate(640, 148)" opacity="0.28">
        <rect x="-54" y="0" width="108" height="62" rx="6" fill="none" stroke={LAB.text} strokeWidth="2.5" />
        <rect x="-18" y="32" width="36" height="24" fill="none" stroke={LAB.text} strokeWidth="2" />
        <ellipse cx="0" cy="64" rx="22" ry="5" fill="none" stroke={LAB.coral} strokeWidth="3" />
      </g>

      <SceneTitle text="Kimi seçerdin?" y={96} size={46} />
      <SampleDataTag x={1125} y={90} />

      {/* Ada (Turkuaz) */}
      <g transform="translate(215, 225)">
        <rect x="0" y="0" width="350" height="290" rx="20" fill={LAB.panel} stroke={LAB.teal} strokeWidth="2.5" />
        {/* Forma simgesi */}
        <path
          d="M 150 22 L 165 22 Q 175 34 185 22 L 200 22 L 210 38 L 198 46 L 195 72 L 155 72 L 152 46 L 140 38 Z"
          fill={LAB.tealSoft}
          stroke={LAB.teal}
          strokeWidth="2.5"
        />
        <text x="175" y="57" textAnchor="middle" fill={LAB.teal} fontSize="18" fontWeight="700">A</text>
        <text x="175" y="102" textAnchor="middle" fill={LAB.text} fontSize="26" fontWeight="700">Ada</text>

        {/* 5 maç sütunu */}
        {adaScores.map((val, i) => {
          const show = pScores > i * 0.16;
          const h = val * 6.2;
          const x = 44 + i * 56;
          return (
            <g key={i} opacity={show ? 1 : 0.15}>
              <rect x={x} y={248 - h} width="38" height={h} rx="6" fill={LAB.teal} />
              <text x={x + 19} y={240 - h} textAnchor="middle" fill={LAB.text} fontSize="16" fontWeight="700">
                {show ? val : ''}
              </text>
            </g>
          );
        })}
        <text x="175" y="274" textAnchor="middle" fill={LAB.muted} fontSize="14">5 maç sayısı</text>
      </g>

      {/* Deniz (Sarı) */}
      <g transform="translate(715, 225)">
        <rect x="0" y="0" width="350" height="290" rx="20" fill={LAB.panel} stroke={LAB.yellow} strokeWidth="2.5" />
        <path
          d="M 150 22 L 165 22 Q 175 34 185 22 L 200 22 L 210 38 L 198 46 L 195 72 L 155 72 L 152 46 L 140 38 Z"
          fill={LAB.yellowSoft}
          stroke={LAB.yellow}
          strokeWidth="2.5"
        />
        <text x="175" y="57" textAnchor="middle" fill={LAB.yellow} fontSize="18" fontWeight="700">D</text>
        <text x="175" y="102" textAnchor="middle" fill={LAB.text} fontSize="26" fontWeight="700">Deniz</text>

        {denizScores.map((val, i) => {
          const show = pScores > i * 0.16;
          const h = val * 6.2;
          const x = 44 + i * 56;
          return (
            <g key={i} opacity={show ? 1 : 0.15}>
              <rect x={x} y={248 - h} width="38" height={h} rx="6" fill={LAB.yellow} />
              <text x={x + 19} y={240 - h} textAnchor="middle" fill={LAB.text} fontSize="16" fontWeight="700">
                {show ? val : ''}
              </text>
            </g>
          );
        })}
        <text x="175" y="274" textAnchor="middle" fill={LAB.muted} fontSize="14">5 maç sayısı</text>
      </g>

      {/* Ortadaki Skor Tabelası */}
      {stage >= 1 && (
        <g transform="translate(640, 355)" opacity={round2(easeOutCubic(pBoard))}>
          <rect x="-66" y="-58" width="132" height="116" rx="18" fill={LAB.panelAlt} stroke={LAB.text} strokeWidth="2.5" />
          <text x="0" y="-22" textAnchor="middle" fill={LAB.muted} fontSize="15" fontWeight="600">Ortalama</text>
          <text x="0" y="24" textAnchor="middle" fill={LAB.text} fontSize="48" fontWeight="800">12</text>
          <g transform={`translate(0, 78) rotate(${arrowAngle})`}>
            <path d="M 0 -20 L 0 18 M -10 -8 L 0 -20 L 10 -8" fill="none" stroke={LAB.coral} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )}

      <ThinkTimer x={640} y={592} state={pause} label="Tahminini yap" />
    </DataLabBg>
  );
}

/** Sahne 2: Başlık */
export function Scene02Baslik(props: PreviewSceneProps) {
  const t = easeInOutCubic(clamp01(props.progress * 1.4));
  // 13 veri noktası dağınıktan çan eğrisi benzeri bir dağılıma dizilir
  const points = [
    { sx: 140, sy: 180, ex: 340, ey: 500, c: LAB.teal },
    { sx: 260, sy: 540, ex: 400, ey: 472, c: LAB.teal },
    { sx: 380, sy: 160, ex: 460, ey: 430, c: LAB.teal },
    { sx: 500, sy: 560, ex: 520, ey: 390, c: LAB.yellow },
    { sx: 620, sy: 140, ex: 580, ey: 356, c: LAB.teal },
    { sx: 740, sy: 550, ex: 640, ey: 340, c: LAB.teal },
    { sx: 860, sy: 170, ex: 700, ey: 356, c: LAB.yellow },
    { sx: 980, sy: 520, ex: 760, ey: 390, c: LAB.teal },
    { sx: 1120, sy: 210, ex: 820, ey: 430, c: LAB.teal },
    { sx: 1040, sy: 380, ex: 880, ey: 472, c: LAB.yellow },
    { sx: 220, sy: 360, ex: 940, ey: 500, c: LAB.teal },
    { sx: 580, sy: 480, ex: 610, ey: 420, c: LAB.teal },
    { sx: 720, sy: 240, ex: 670, ey: 420, c: LAB.yellow },
  ];

  return (
    <DataLabBg idPrefix="s02" ariaLabel="Verinin Anlattıkları">
      <line x1="280" y1="518" x2="1000" y2="518" stroke={LAB.border} strokeWidth="2" opacity={t} />
      {points.map((pt, i) => (
        <circle
          key={i}
          cx={round2(lerp(pt.sx, pt.ex, t))}
          cy={round2(lerp(pt.sy, pt.ey, t))}
          r={round2(lerp(12, 10, t))}
          fill={pt.c}
          opacity="0.9"
        />
      ))}

      <g {...fadeSlide(clamp01(props.progress * 2.2), 18)}>
        <SceneTitle text="Verinin Anlattıkları" y={230} size={62} />
        <text x="640" y="288" textAnchor="middle" fill={LAB.teal} fontSize="28" fontWeight="600">
          Kategorik ve Sürekli Veri Dağılımları
        </text>
      </g>
    </DataLabBg>
  );
}

/** Sahne 3: Sayı mı, özellik mi? */
export function Scene03SayiMiOzellikMi(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Boy ve süre', fallbackProgress: 0.36 },
    { phrase: 'Dikkat', fallbackProgress: 0.64 },
  ]);

  // Aynı anda tek kart görünür
  let activeCard: { label: string; target: 'kat' | 'nic' | 'bounce' } = { label: 'Kan grubu', target: 'kat' };
  if (stage === 0) {
    if (stageProgress < 0.34) activeCard = { label: 'Kan grubu', target: 'kat' };
    else if (stageProgress < 0.67) activeCard = { label: 'Sevilen ders', target: 'kat' };
    else activeCard = { label: 'Cinsiyet', target: 'kat' };
  } else if (stage === 1) {
    activeCard = stageProgress < 0.5 ? { label: 'Boy', target: 'nic' } : { label: 'Süre', target: 'nic' };
  } else {
    activeCard = { label: 'Forma no: 23', target: 'bounce' };
  }

  let cardX = 640;
  let cardY = 230;
  let cardBorder: string = LAB.teal;
  if (activeCard.target === 'kat') {
    const p = easeInOutCubic(clamp01((stageProgress % 0.34) * 2.2));
    cardX = lerp(640, 355, p);
    cardY = lerp(215, 365, p);
    cardBorder = LAB.yellow;
  } else if (activeCard.target === 'nic') {
    const p = easeInOutCubic(clamp01((stageProgress % 0.5) * 1.8));
    cardX = lerp(640, 925, p);
    cardY = lerp(215, 365, p);
    cardBorder = LAB.teal;
  } else {
    // Forma no önce nicel sepete gider, sonra sekip kategoriğe geçer
    const p = clamp01(stageProgress);
    if (p < 0.45) {
      const k = easeInOutCubic(p / 0.45);
      cardX = lerp(640, 900, k);
      cardY = lerp(215, 355, k);
      cardBorder = LAB.coral;
    } else {
      const k = easeInOutCubic((p - 0.45) / 0.45);
      cardX = lerp(900, 355, k);
      cardY = 355 - round2(Math.sin(k * Math.PI) * 115);
      cardBorder = k > 0.5 ? LAB.yellow : LAB.coral;
    }
  }

  return (
    <DataLabBg idPrefix="s03" ariaLabel="Kategorik ve nicel veri ayrımı">
      <SceneTitle text="Sayı mı, özellik mi?" y={92} size={42} />

      {/* Sol Sepet: Kategorik */}
      <g transform="translate(175, 425)">
        <path d="M 0 0 L 360 0 L 330 165 L 30 165 Z" fill={LAB.panel} stroke={LAB.yellow} strokeWidth="3" />
        <text x="180" y="74" textAnchor="middle" fill={LAB.yellow} fontSize="30" fontWeight="700">Kategorik</text>
        <text x="180" y="114" textAnchor="middle" fill={LAB.text} fontSize="22">özellik</text>
      </g>

      {/* Sağ Sepet: Nicel */}
      <g transform="translate(745, 425)">
        <path d="M 0 0 L 360 0 L 330 165 L 30 165 Z" fill={LAB.panel} stroke={LAB.teal} strokeWidth="3" />
        <text x="180" y="74" textAnchor="middle" fill={LAB.teal} fontSize="30" fontWeight="700">Nicel</text>
        <text x="180" y="114" textAnchor="middle" fill={LAB.text} fontSize="22">sayısal büyüklük</text>
      </g>

      {/* Aktif Tek Kart */}
      <g transform={`translate(${round2(cardX)}, ${round2(cardY)})`}>
        <rect x="-135" y="-42" width="270" height="84" rx="18" fill={LAB.panelAlt} stroke={cardBorder} strokeWidth="3" />
        <text x="0" y="10" textAnchor="middle" fill={LAB.text} fontSize="28" fontWeight="700">
          {activeCard.label}
        </text>
      </g>

      {stage >= 2 && (
        <text x="640" y="155" textAnchor="middle" fill={LAB.coral} fontSize="24" fontWeight="700">
          Miktar göstermez → Kategorik
        </text>
      )}
    </DataLabBg>
  );
}

/** Sahne 4: Arada kaç değer var? */
export function Scene04AradaKacDegerVar(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Boy ise', fallbackProgress: 0.25 },
    { phrase: 'Yakınlaştıkça', fallbackProgress: 0.50 },
    { phrase: 'Kesikli veri her zaman', fallbackProgress: 0.74 },
  ]);

  const jumpT = easeInOutCubic(clamp01(stageProgress * 1.6));
  const figX = lerp(420, 720, jumpT);
  const figY = 390 - round2(Math.sin(jumpT * Math.PI) * 90);

  return (
    <DataLabBg idPrefix="s04" ariaLabel="Kesikli ve sürekli veri ayrımı">
      <SceneTitle
        text={stage === 0 || stage === 3 ? 'Kesikli: ayrık değerler' : 'Sürekli: aradaki her değer mümkün'}
        y={96}
        size={40}
        color={stage === 0 || stage === 3 ? LAB.yellow : LAB.teal}
      />

      {/* Aşama 0: Kardeş sayısı ayrık basamakları */}
      {stage === 0 && (
        <g>
          {[0, 1, 2, 3].map((n, i) => {
            const x = 220 + i * 240;
            return (
              <g key={n} transform={`translate(${x}, 420)`}>
                <rect x="-70" y="0" width="140" height="80" rx="14" fill={LAB.panel} stroke={LAB.yellow} strokeWidth="2.5" />
                <text x="0" y="50" textAnchor="middle" fill={LAB.text} fontSize="34" fontWeight="700">{n}</text>
              </g>
            );
          })}
          {/* Boşlukta "1,5 yok" */}
          <text x="580" y="468" textAnchor="middle" fill={LAB.coral} fontSize="22" fontWeight="700">✕</text>
          {/* Zıplayan figür */}
          <g transform={`translate(${round2(figX)}, ${round2(figY)})`}>
            <circle cx="0" cy="-24" r="18" fill={LAB.yellow} />
            <rect x="-12" y="-4" width="24" height="32" rx="8" fill={LAB.yellow} />
          </g>
          <text x="640" y="560" textAnchor="middle" fill={LAB.muted} fontSize="22">Kardeş sayısı</text>
        </g>
      )}

      {/* Aşama 1: Cetvel 12–13 cm */}
      {stage === 1 && (
        <g transform="translate(0, 60)">
          <line x1="180" y1="300" x2="1100" y2="300" stroke={LAB.teal} strokeWidth="6" strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => {
            const x = 220 + k * 84;
            const big = k === 0 || k === 5 || k === 10;
            return (
              <g key={k}>
                <line x1={x} y1={big ? 268 : 284} x2={x} y2="316" stroke={LAB.text} strokeWidth={big ? 3 : 2} />
                {big && (
                  <text x={x} y="358" textAnchor="middle" fill={LAB.text} fontSize="26" fontWeight="700">
                    {k === 0 ? '12' : k === 5 ? '12,5' : '13'}
                  </text>
                )}
              </g>
            );
          })}
          <text x="640" y="425" textAnchor="middle" fill={LAB.muted} fontSize="22">Bitki boyu (cm)</text>
        </g>
      )}

      {/* Aşama 2: Mikroskop yakınlaşması 12,4–12,5 cm */}
      {stage === 2 && (
        <g transform="translate(0, 60)">
          <rect x="200" y="185" width="880" height="230" rx="24" fill={LAB.panel} stroke={LAB.teal} strokeWidth="2.5" />
          <line x1="250" y1="300" x2="1030" y2="300" stroke={LAB.teal} strokeWidth="6" strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => {
            const x = 260 + k * 76;
            const big = k === 0 || k === 5 || k === 10;
            return (
              <g key={k}>
                <line x1={x} y1={big ? 264 : 282} x2={x} y2="318" stroke={LAB.text} strokeWidth={big ? 3 : 2} />
                {big && (
                  <text x={x} y="358" textAnchor="middle" fill={LAB.teal} fontSize="24" fontWeight="700">
                    {k === 0 ? '12,40' : k === 5 ? '12,45' : '12,50'}
                  </text>
                )}
              </g>
            );
          })}
          <text x="640" y="465" textAnchor="middle" fill={LAB.muted} fontSize="22">Yakınlaştıkça yeni ara değerler (cm)</text>
        </g>
      )}

      {/* Aşama 3: Kesikli her zaman tam sayı değildir */}
      {stage === 3 && (
        <g transform="translate(640, 355)">
          <rect x="-320" y="-95" width="640" height="190" rx="24" fill={LAB.panel} stroke={LAB.yellow} strokeWidth="3" />
          <text x="0" y="-32" textAnchor="middle" fill={LAB.muted} fontSize="22">Ayakkabı numarası</text>
          <g>
            {['38', '38,5', '39'].map((lbl, i) => (
              <g key={lbl} transform={`translate(${(i - 1) * 185}, 30)`}>
                <rect
                  x="-72"
                  y="-34"
                  width="144"
                  height="68"
                  rx="16"
                  fill={i === 1 ? LAB.yellowSoft : LAB.panelAlt}
                  stroke={LAB.yellow}
                  strokeWidth={i === 1 ? 3 : 2}
                />
                <text x="0" y="10" textAnchor="middle" fill={LAB.text} fontSize="30" fontWeight="700">{lbl}</text>
              </g>
            ))}
          </g>
        </g>
      )}
    </DataLabBg>
  );
}

/** Sahne 5: Sıra sende: Kesikli mi, sürekli mi? */
export function Scene05SiraSendeKesikliSurekli(props: PreviewSceneProps) {
  const ans1 = hasReachedCue(props, 'Öğrenciler sayılır', 0.34);
  const showPair2 = hasReachedCue(props, 'Peki kütüphanedeki', 0.56);
  const ans2 = hasReachedCue(props, 'Kitap sayısı kesikli', 0.87);

  const pause1 = getPauseWindowState(props, { nextCue: 'Öğrenciler sayılır', pauseSec: 4 });
  const pause2 = getPauseWindowState(props, { nextCue: 'Kitap sayısı kesikli', pauseSec: 4 });

  return (
    <DataLabBg idPrefix="s05" ariaLabel="Kesikli mi, sürekli mi?">
      <SceneTitle text="Kesikli mi, sürekli mi?" y={94} size={42} />

      {!showPair2 ? (
        <g>
          {/* Sol: Öğrenci sayısı */}
          <g transform="translate(185, 200)">
            <rect x="0" y="0" width="400" height="295" rx="22" fill={LAB.panel} stroke={ans1 ? LAB.yellow : LAB.border} strokeWidth="3" />
            <text x="200" y="52" textAnchor="middle" fill={LAB.text} fontSize="26" fontWeight="700">Öğrenci sayısı</text>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${78 + i * 61}, 135)`}>
                <circle cx="0" cy="0" r="16" fill={LAB.yellow} />
                <rect x="-12" y="20" width="24" height="44" rx="8" fill={LAB.yellow} opacity="0.85" />
              </g>
            ))}
            {ans1 && (
              <g transform="translate(200, 246)">
                <rect x="-90" y="-22" width="180" height="44" rx="22" fill={LAB.yellow} />
                <text x="0" y="7" textAnchor="middle" fill={LAB.white} fontSize="22" fontWeight="800">Kesikli</text>
              </g>
            )}
          </g>

          {/* Sağ: Fidan uzaması */}
          <g transform="translate(695, 200)">
            <rect x="0" y="0" width="400" height="295" rx="22" fill={LAB.panel} stroke={ans1 ? LAB.teal : LAB.border} strokeWidth="3" />
            <text x="200" y="52" textAnchor="middle" fill={LAB.text} fontSize="26" fontWeight="700">Fidanın uzaması</text>
            <line x1="120" y1="205" x2="280" y2="205" stroke={LAB.border} strokeWidth="4" />
            <line x1="200" y1="205" x2="200" y2={round2(lerp(180, 108, clamp01(props.progress * 3)))} stroke={LAB.teal} strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="182" cy={round2(lerp(180, 128, clamp01(props.progress * 3)))} rx="18" ry="9" fill={LAB.teal} transform={`rotate(-25 182 ${round2(lerp(180, 128, clamp01(props.progress * 3)))})`} />
            <ellipse cx="218" cy={round2(lerp(180, 118, clamp01(props.progress * 3)))} rx="18" ry="9" fill={LAB.teal} transform={`rotate(25 218 ${round2(lerp(180, 118, clamp01(props.progress * 3)))})`} />
            {ans1 && (
              <g transform="translate(200, 246)">
                <rect x="-90" y="-22" width="180" height="44" rx="22" fill={LAB.teal} />
                <text x="0" y="7" textAnchor="middle" fill={LAB.white} fontSize="22" fontWeight="800">Sürekli</text>
              </g>
            )}
          </g>

          <ThinkTimer x={640} y={568} state={pause1} />
        </g>
      ) : (
        <g>
          {/* Sol: Kitap sayısı */}
          <g transform="translate(185, 200)">
            <rect x="0" y="0" width="400" height="295" rx="22" fill={LAB.panel} stroke={ans2 ? LAB.yellow : LAB.border} strokeWidth="3" />
            <text x="200" y="52" textAnchor="middle" fill={LAB.text} fontSize="26" fontWeight="700">Kitap sayısı</text>
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={100 + i * 42} y={102 + (i % 2) * 14} width="32" height={96 - (i % 2) * 14} rx="5" fill={LAB.yellow} opacity="0.9" />
            ))}
            {ans2 && (
              <g transform="translate(200, 246)">
                <rect x="-90" y="-22" width="180" height="44" rx="22" fill={LAB.yellow} />
                <text x="0" y="7" textAnchor="middle" fill={LAB.white} fontSize="22" fontWeight="800">Kesikli</text>
              </g>
            )}
          </g>

          {/* Sağ: Kitabın kütlesi */}
          <g transform="translate(695, 200)">
            <rect x="0" y="0" width="400" height="295" rx="22" fill={LAB.panel} stroke={ans2 ? LAB.teal : LAB.border} strokeWidth="3" />
            <text x="200" y="52" textAnchor="middle" fill={LAB.text} fontSize="26" fontWeight="700">Kitabın kütlesi (g)</text>
            <rect x="130" y="160" width="140" height="40" rx="10" fill={LAB.panelAlt} stroke={LAB.teal} strokeWidth="2.5" />
            <rect x="148" y="114" width="104" height="42" rx="6" fill={LAB.teal} opacity="0.9" />
            <text x="200" y="186" textAnchor="middle" fill={LAB.teal} fontSize="18" fontWeight="700">g</text>
            {ans2 && (
              <g transform="translate(200, 246)">
                <rect x="-90" y="-22" width="180" height="44" rx="22" fill={LAB.teal} />
                <text x="0" y="7" textAnchor="middle" fill={LAB.white} fontSize="22" fontWeight="800">Sürekli</text>
              </g>
            )}
          </g>

          <ThinkTimer x={640} y={568} state={pause2} />
        </g>
      )}
    </DataLabBg>
  );
}

/** Sahne 6: Hangi soru araştırılır? */
export function Scene06HangiSoruArastirilir(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Kendi süreni', fallbackProgress: 0.23 },
    { phrase: 'Yedinci sınıfların', fallbackProgress: 0.43 },
    { phrase: 'Yürüyenlerle', fallbackProgress: 0.78 },
  ]);

  return (
    <DataLabBg idPrefix="s06" ariaLabel="Hangi soru araştırılır?">
      <SceneTitle text={stage >= 2 ? 'Değişen cevaplar' : 'Tek cevap'} y={94} size={42} color={stage >= 2 ? LAB.teal : LAB.yellow} />

      {/* Okul kapısı silueti */}
      <g transform="translate(640, 560)" opacity="0.35">
        <rect x="-180" y="-56" width="360" height="56" rx="8" fill={LAB.panelAlt} stroke={LAB.border} strokeWidth="2" />
        <line x1="-540" y1="0" x2="540" y2="0" stroke={LAB.border} strokeWidth="2" />
      </g>

      {/* Sol: Tek cevap */}
      {stage >= 1 && (
        <g transform="translate(170, 215)" opacity={stage >= 3 ? 0.35 : 1}>
          <rect x="0" y="0" width="420" height="235" rx="22" fill={LAB.panel} stroke={LAB.yellow} strokeWidth="2.5" />
          <text x="210" y="66" textAnchor="middle" fill={LAB.text} fontSize="24" fontWeight="600">Benim okula gelişim</text>
          <text x="210" y="98" textAnchor="middle" fill={LAB.text} fontSize="24" fontWeight="600">kaç dakika?</text>
          <circle cx="210" cy="170" r="14" fill={LAB.yellow} />
          <text x="210" y="212" textAnchor="middle" fill={LAB.muted} fontSize="16">Tek nokta</text>
        </g>
      )}

      {/* Sağ: Değişen cevaplar */}
      {stage >= 2 && (
        <g transform="translate(690, 215)">
          <rect x="0" y="0" width="420" height="235" rx="22" fill={LAB.panel} stroke={LAB.teal} strokeWidth="2.5" />
          <text x="210" y="62" textAnchor="middle" fill={LAB.text} fontSize="22" fontWeight="600">
            {stage >= 3 ? 'Yürüyenler ve servistekiler' : '7. sınıfların süreleri'}
          </text>
          <text x="210" y="94" textAnchor="middle" fill={LAB.teal} fontSize="22" fontWeight="700">
            {stage >= 3 ? 'nasıl farklılaşıyor?' : 'nasıl değişiyor?'}
          </text>
          {stage < 3
            ? [110, 155, 195, 225, 260, 305].map((cx, i) => (
                <circle key={i} cx={cx} cy={168 - (i % 2) * 18} r="10" fill={LAB.teal} />
              ))
            : (
                <g>
                  {[95, 130, 165].map((cx, i) => <circle key={`a${i}`} cx={cx} cy={168} r="10" fill={LAB.teal} />)}
                  {[255, 290, 325].map((cx, i) => <circle key={`b${i}`} cx={cx} cy={168} r="10" fill={LAB.yellow} />)}
                </g>
              )}
          <text x="210" y="212" textAnchor="middle" fill={LAB.muted} fontSize="16">Araştırma sorusu</text>
        </g>
      )}
    </DataLabBg>
  );
}
