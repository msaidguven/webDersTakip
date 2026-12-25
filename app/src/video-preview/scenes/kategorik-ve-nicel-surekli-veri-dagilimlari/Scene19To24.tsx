'use client';

import React from 'react';
import { clamp01, cueStage, easeInOutCubic, hasReachedCue, lerp } from '../../timeline';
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

/** Sahne 19: Sorumuza cevap verdik mi? */
export function Scene19SorumuzaCevapVerdikMi(props: PreviewSceneProps) {
  const showQuestion = hasReachedCue(props, 'Bu, o sabahki', 0.28);
  const showPlan = hasReachedCue(props, 'Hayır. Yağmur', 0.62);
  const pause = getPauseWindowState(props, { nextCue: 'Hayır. Yağmur', pauseSec: 4 });

  return (
    <DataLabBg idPrefix="s19" ariaLabel="Sorumuza cevap verdik mi?">
      <SceneTitle
        text={showQuestion ? 'Tek gün yeterli mi?' : 'Ortalama 17 dk · OMS 4 dk'}
        y={96}
        size={42}
        color={showPlan ? LAB.teal : LAB.text}
      />

      {/* Sonuç kartı */}
      <g transform="translate(170, 215)">
        <rect x="0" y="0" width="380" height="240" rx="22" fill={LAB.panel} stroke={LAB.teal} strokeWidth="3" />
        <text x="190" y="88" textAnchor="middle" fill={LAB.muted} fontSize="22">O sabahki süreler</text>
        <text x="190" y="142" textAnchor="middle" fill={LAB.text} fontSize="34" fontWeight="700">10 – 26 dk</text>
        <text x="190" y="192" textAnchor="middle" fill={LAB.teal} fontSize="24" fontWeight="700">Ort. 17 · OMS 4</text>
      </g>

      {/* Takvim */}
      <g transform="translate(650, 195)">
        <rect x="0" y="0" width="460" height="280" rx="22" fill={LAB.panelAlt} stroke={showPlan ? LAB.teal : LAB.yellow} strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5, 6].map((d) => {
          const active = d === 0 || showPlan;
          return (
            <g key={d} transform={`translate(${44 + (d % 4) * 100}, ${62 + Math.floor(d / 4) * 108})`}>
              <rect
                x="-34"
                y="-34"
                width="68"
                height="68"
                rx="14"
                fill={active ? (showPlan ? LAB.tealSoft : LAB.yellowSoft) : LAB.panel}
                stroke={active ? (showPlan ? LAB.teal : LAB.yellow) : LAB.border}
                strokeWidth="2.5"
              />
              <text x="0" y="8" textAnchor="middle" fill={active ? LAB.text : LAB.dim} fontSize="22" fontWeight="700">
                {d + 1}
              </text>
            </g>
          );
        })}
        {showPlan && (
          <text x="230" y="254" textAnchor="middle" fill={LAB.teal} fontSize="20" fontWeight="700">
            Farklı günler + daha geniş örneklem
          </text>
        )}
      </g>

      <ThinkTimer x={640} y={568} state={pause} />
    </DataLabBg>
  );
}

/** Sahne 20: Reklam doğru mu? */
export function Scene20ReklamDogruMu(props: PreviewSceneProps) {
  const showMean = hasReachedCue(props, 'Beş denemenin', 0.42);
  const showBelow = hasReachedCue(props, 'Üç deneme de', 0.60);
  const pause = getPauseWindowState(props, { nextCue: 'Beş denemenin', pauseSec: 4 });

  const trials = [11, 10, 13, 12, 14];
  const xOf = (km: number) => 240 + (km / 16) * 820;

  return (
    <DataLabBg idPrefix="s20" ariaLabel="Reklam doğru mu?">
      <SceneTitle
        text={showMean ? '60 ÷ 5 = 12 km' : 'İddia: en az 13 km'}
        y={96}
        size={44}
        color={showBelow ? LAB.coral : LAB.text}
      />
      <SampleDataTag x={1125} y={92} />

      {/* Hedef çizgisi 13 km */}
      <line x1={round2(xOf(13))} y1="160" x2={round2(xOf(13))} y2="485" stroke={LAB.yellow} strokeWidth="3.5" strokeDasharray="8 6" />
      <text x={round2(xOf(13))} y="148" textAnchor="middle" fill={LAB.yellow} fontSize="18" fontWeight="700">13 km</text>

      {/* Ortalama 12 km çizgisi */}
      {showMean && (
        <g>
          <line x1={round2(xOf(12))} y1="160" x2={round2(xOf(12))} y2="485" stroke={LAB.coral} strokeWidth="4" />
          <text x={round2(xOf(12)) - 42} y="148" textAnchor="middle" fill={LAB.coral} fontSize="18" fontWeight="700">Ort. 12</text>
        </g>
      )}

      {/* 5 deneme yolu */}
      {trials.map((km, i) => {
        const y = 205 + i * 62;
        const under = showBelow && km < 13;
        return (
          <g key={i}>
            <line x1="240" y1={y} x2="1060" y2={y} stroke={LAB.border} strokeWidth="3" />
            <line x1="240" y1={y} x2={round2(xOf(km))} y2={y} stroke={under ? LAB.coral : LAB.teal} strokeWidth="8" strokeLinecap="round" />
            <circle cx={round2(xOf(km))} cy={y} r="10" fill={under ? LAB.coral : LAB.teal} />
            <rect x={round2(xOf(km)) + 13} y={y - 14} width="64" height="28" rx="6" fill={LAB.panel} opacity="0.92" />
            <text x={round2(xOf(km)) + 20} y={y + 6} fill={LAB.text} fontSize="20" fontWeight="700">{km} km</text>
          </g>
        );
      })}

      <text x="640" y="534" textAnchor="middle" fill={LAB.muted} fontSize="20">1 litre benzinle gidilen mesafe (km)</text>
      <ThinkTimer x={640} y={598} state={pause} />
    </DataLabBg>
  );
}

/** Sahne 21: Manşete inanma, kontrol et */
export function Scene21ManseteInanmaKontrolEt(props: PreviewSceneProps) {
  const showExplain = hasReachedCue(props, 'Fuar ziyaretçileri', 0.56);
  const pause = getPauseWindowState(props, { nextCue: 'Fuar ziyaretçileri', pauseSec: 4 });

  return (
    <DataLabBg idPrefix="s21" ariaLabel="Manşete inanma, kontrol et">
      <SceneTitle text="Kime soruldu?" y={96} size={44} color={showExplain ? LAB.coral : LAB.text} />

      {/* Kurgu gazete manşeti */}
      <g transform="translate(260, 150)">
        <rect x="0" y="0" width="760" height="140" rx="20" fill={LAB.panel} stroke={LAB.border} strokeWidth="2.5" />
        <text x="380" y="82" textAnchor="middle" fill={LAB.text} fontSize="34" fontWeight="800">
          Tüm Türkiye en çok polisiye okuyor!
        </text>
      </g>

      {/* Kitap fuarı ve dışarıdaki kalabalık */}
      <g transform="translate(640, 425)">
        <rect x="-410" y="-95" width="820" height="175" rx="24" fill={LAB.bgDeep} stroke={LAB.border} strokeWidth="2" opacity="0.7" />
        <rect x="-155" y="-75" width="310" height="135" rx="18" fill={LAB.yellowSoft} stroke={LAB.yellow} strokeWidth="3" />
        <text x="0" y="4" textAnchor="middle" fill={LAB.yellow} fontSize="24" fontWeight="700">Kitap fuarı</text>
        <text x="-285" y="4" textAnchor="middle" fill={LAB.dim} fontSize="18">Dışarıdaki</text>
        <text x="285" y="4" textAnchor="middle" fill={LAB.dim} fontSize="18">toplum</text>
      </g>

      {showExplain && (
        <g transform="translate(640, 290) rotate(-6)">
          <rect x="-155" y="-32" width="310" height="64" rx="12" fill={LAB.coralSoft} stroke={LAB.coral} strokeWidth="4" />
          <text x="0" y="10" textAnchor="middle" fill={LAB.coral} fontSize="30" fontWeight="800">Kanıt yetersiz</text>
        </g>
      )}

      <ThinkTimer x={640} y={592} state={pause} />
    </DataLabBg>
  );
}

/** Sahne 22: Bir gölden diğerine */
export function Scene22BirGoldenDigerine(props: PreviewSceneProps) {
  const showReject = hasReachedCue(props, 'Hayır. B gölünden', 0.45);
  const showAccept = hasReachedCue(props, 'A gölünde ölçülen', 0.65);
  const pause = getPauseWindowState(props, { nextCue: 'Hayır. B gölünden', pauseSec: 4 });

  return (
    <DataLabBg idPrefix="s22" ariaLabel="Bir gölden diğerine">
      <SceneTitle text="A’nın verisi, B’yi anlatmaz" y={96} size={42} color={showReject ? LAB.coral : LAB.text} />

      {/* A Gölü */}
      <g transform="translate(185, 200)">
        <rect x="0" y="0" width="390" height="295" rx="22" fill={LAB.panel} stroke={showAccept ? LAB.teal : LAB.border} strokeWidth="3.5" />
        <text x="195" y="54" textAnchor="middle" fill={LAB.teal} fontSize="30" fontWeight="700">A Gölü</text>
        <polyline points="60,120 155,155 250,195 330,225" fill="none" stroke={LAB.teal} strokeWidth="6" strokeLinecap="round" />
        {showAccept && <text x="342" y="56" textAnchor="middle" fill={LAB.teal} fontSize="34" fontWeight="800">✓</text>}
      </g>

      {/* B Gölü */}
      <g transform="translate(705, 200)">
        <rect x="0" y="0" width="390" height="295" rx="22" fill={LAB.panel} stroke={showReject ? LAB.coral : LAB.border} strokeWidth="3.5" />
        <text x="195" y="54" textAnchor="middle" fill={LAB.muted} fontSize="30" fontWeight="700">B Gölü</text>
        <text x="195" y="175" textAnchor="middle" fill={showReject ? LAB.coral : LAB.dim} fontSize="82" fontWeight="800">
          {showReject ? '✕' : '?'}
        </text>
      </g>

      <ThinkTimer x={640} y={592} state={pause} />
    </DataLabBg>
  );
}

/** Sahne 23: Kısa özet */
export function Scene23KisaOzet(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Açık bir soru', fallbackProgress: 0.34 },
    { phrase: 'Grafiği amaca göre', fallbackProgress: 0.64 },
  ]);

  const steps = ['Veriyi tanı', 'Adil topla', 'Merkez ve yayılıma bak'];

  return (
    <DataLabBg idPrefix="s23" ariaLabel="Kısa özet">
      <SceneTitle text="Kısa özet" y={96} size={44} />
      {steps.map((s, i) => {
        const active = i === stage;
        const y = 210 + i * 122;
        return (
          <g key={s} transform={`translate(640, ${y})`}>
            <rect
              x={active ? -340 : -260}
              y={active ? -44 : -34}
              width={active ? 680 : 520}
              height={active ? 88 : 68}
              rx="22"
              fill={active ? LAB.panelAlt : LAB.panel}
              stroke={active ? LAB.teal : LAB.border}
              strokeWidth={active ? 3.5 : 2}
              opacity={active ? 1 : 0.4}
            />
            <text
              x="0"
              y="10"
              textAnchor="middle"
              fill={active ? LAB.text : LAB.muted}
              fontSize={active ? 32 : 24}
              fontWeight="700"
            >
              {s}
            </text>
          </g>
        );
      })}
    </DataLabBg>
  );
}

/** Sahne 24: Kendini kontrol et */
export function Scene24KendiniKontrolEt(props: PreviewSceneProps) {
  const a1 = hasReachedCue(props, 'Sürekli nicel veri', 0.17);
  const q2 = hasReachedCue(props, 'Dört, altı, altı, sekiz', 0.21);
  const a2 = hasReachedCue(props, 'Ortalama altı', 0.38);
  const q3 = hasReachedCue(props, 'Okulun en sevilen', 0.42);
  const a3 = hasReachedCue(props, 'Hayır, bu yanlı', 0.62);
  const q4 = hasReachedCue(props, 'Son soru sana', 0.67);
  const a4 = hasReachedCue(props, 'Ortalama mutlak sapmaya', 0.87);

  const p1 = getPauseWindowState(props, { nextCue: 'Sürekli nicel veri', pauseSec: 4 });
  const p2 = getPauseWindowState(props, { nextCue: 'Ortalama altı', pauseSec: 4 });
  const p3 = getPauseWindowState(props, { nextCue: 'Hayır, bu yanlı', pauseSec: 4 });
  const p4 = getPauseWindowState(props, { nextCue: 'Ortalama mutlak sapmaya', pauseSec: 4 });

  let question = 'Bir karpuzun kütlesi hangi tür veridir?';
  let answer = 'Sürekli nicel veri.';
  let revealed = a1;
  let activePause = p1;

  if (q4) {
    question = 'Başarı için yalnızca ortalama yeterli mi?';
    answer = 'OMS ile yayılıma da bakmak gerekir.';
    revealed = a4;
    activePause = p4;
  } else if (q3) {
    question = 'En sevilen spor: yalnızca basketbol takımı?';
    answer = 'Hayır, yanlı örneklemdir.';
    revealed = a3;
    activePause = p3;
  } else if (q2) {
    question = '4, 6, 6, 8 — Ortalama ve açıklık?';
    answer = 'Ortalama 6, açıklık 4.';
    revealed = a2;
    activePause = p2;
  }

  return (
    <DataLabBg idPrefix="s24" ariaLabel="Kendini kontrol et">
      <SceneTitle text="Kendini kontrol et" y={96} size={44} />

      <g transform="translate(640, 345)">
        <rect
          x="-420"
          y="-135"
          width="840"
          height="270"
          rx="28"
          fill={revealed ? LAB.panelAlt : LAB.panel}
          stroke={revealed ? LAB.teal : LAB.yellow}
          strokeWidth="3.5"
        />
        <text x="0" y={revealed ? -28 : 10} textAnchor="middle" fill={LAB.text} fontSize="34" fontWeight="700">
          {question}
        </text>
        {revealed && (
          <text x="0" y="56" textAnchor="middle" fill={LAB.teal} fontSize="36" fontWeight="800">
            {answer}
          </text>
        )}
      </g>

      {/* Kapanışta hafif dağılım noktaları */}
      {a4 && (
        <g opacity={round2(easeInOutCubic(clamp01((props.progress - 0.88) * 8)))}>
          {[340, 420, 500, 580, 640, 700, 780, 860, 940].map((x, i) => (
            <circle key={i} cx={x} cy={round2(560 - Math.exp(-Math.pow((x - 640) / 180, 2)) * 38)} r="8" fill={i % 2 === 0 ? LAB.teal : LAB.yellow} />
          ))}
        </g>
      )}

      <ThinkTimer x={640} y={592} state={activePause} />
    </DataLabBg>
  );
}

// Re-export lerp guard so TS stays happy if optimized
export { lerp };
