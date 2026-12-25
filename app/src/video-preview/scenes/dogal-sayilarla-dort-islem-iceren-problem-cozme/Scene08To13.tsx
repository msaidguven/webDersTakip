'use client';

import React from 'react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { MathCard, NotebookBg, PALETTE, PillBadge, SceneHeader } from './shared';

/** S8. Kâğıt kaç ağaç kurtarır? */
export function Scene08KagitVeAgac(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showMultiple = thumbnail || hasReachedCue(props, 'yedi katı', 0.62);
  const showAnswer = thumbnail || hasReachedCue(props, 'yüz on dokuz', 0.93);

  return (
    <NotebookBg idPrefix="s8" ariaLabel="1000 kg kâğıt ve 17 ağaç">
      <SceneHeader title="Kâğıt kaç ağaç kurtarır?" tag="problemde verilen" />

      {/* Given unit ratio */}
      <MathCard x={120} y={180} w={1040} h={102} tone="given">
        <text x="520" y="63" textAnchor="middle" fill={PALETTE.givenText} fontSize="34" fontWeight="900">
          1000 kg → 17 ağaç  (problemde verilen)
        </text>
      </MathCard>

      {/* 7 groups of "17" */}
      <g transform="translate(120, 325)">
        {Array.from({ length: 7 }).map((_, i) => {
          const visible = i === 0 || showMultiple;
          return (
            <g key={i} transform={`translate(${i * 150}, 0)`} opacity={visible ? 1 : 0.16}>
              <rect width="132" height="132" rx="20" fill={visible ? PALETTE.verifiedBg : PALETTE.paper} stroke={PALETTE.verified} strokeWidth="3" />
              <text x="66" y="42" textAnchor="middle" fill={PALETTE.muted} fontSize="16" fontWeight="800">
                1000 kg
              </text>
              <text x="66" y="92" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="42" fontWeight="900">
                17
              </text>
              <text x="66" y="118" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="14" fontWeight="800">
                ağaç
              </text>
            </g>
          );
        })}
      </g>

      {/* Answer */}
      {showAnswer ? (
        <MathCard x={330} y={505} w={620} h={104} tone="verified">
          <text x="310" y="66" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="44" fontWeight="900">
            7 × 17 = 119 ağaç
          </text>
        </MathCard>
      ) : (
        <MathCard x={330} y={505} w={620} h={104} tone="asked">
          <text x="310" y="66" textAnchor="middle" fill={PALETTE.askedText} fontSize="38" fontWeight="900">
            7000 kg → ? ağaç
          </text>
        </MathCard>
      )}
    </NotebookBg>
  );
}

/** S9. Verilmeyen toplanan */
export function Scene09VerilmeyenToplanan(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pullT = thumbnail ? 1 : easeOutCubic(cueProgress(props, 'Toplamdan', 0.62, 0.84, 1.4));
  const showAnswer = thumbnail || hasReachedCue(props, 'iki yüz yetmiş beş', 0.90);

  const knownX = lerp(550, 620, pullT);

  return (
    <NotebookBg idPrefix="s9" ariaLabel="Verilmeyen toplanan">
      <SceneHeader title="Verilmeyen toplanan" tag="Ters İşlem" />

      {/* Equation */}
      <MathCard x={330} y={168} w={620} h={84} tone="paper">
        <text x="310" y="56" textAnchor="middle" fill={PALETTE.navy} fontSize="40" fontWeight="900">
          □ + 125 = 400
        </text>
      </MathCard>

      {/* Bar model */}
      <g transform="translate(180, 315)">
        <path d="M 0 -10 L 0 -30 L 920 -30 L 920 -10" fill="none" stroke={PALETTE.navy} strokeWidth="3.5" />
        <text x="460" y="-42" textAnchor="middle" fill={PALETTE.navy} fontSize="28" fontWeight="900">
          Toplam: 400
        </text>
        {/* Unknown part */}
        <rect x="0" y="0" width="540" height="110" rx="18" fill={showAnswer ? PALETTE.verifiedBg : PALETTE.askedBg} stroke={showAnswer ? PALETTE.verified : PALETTE.asked} strokeWidth="4" />
        <text x="270" y="70" textAnchor="middle" fill={showAnswer ? PALETTE.verifiedText : PALETTE.asked} fontSize="50" fontWeight="900">
          {showAnswer ? '275' : '□'}
        </text>
      </g>

      {/* Pulled known part */}
      <g transform={`translate(${180 + knownX}, 315)`}>
        <rect width="300" height="110" rx="18" fill={PALETTE.given} stroke={PALETTE.navy} strokeWidth="3" />
        <text x="150" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="900">
          125
        </text>
      </g>

      {showAnswer && (
        <MathCard x={300} y={495} w={680} h={104} tone="verified">
          <text x="340" y="66" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="44" fontWeight="900">
            400 − 125 = 275
          </text>
        </MathCard>
      )}
    </NotebookBg>
  );
}

/** S10. Verilmeyen eksilen */
export function Scene10VerilmeyenEksilen(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rewindT = thumbnail ? 1 : easeOutCubic(cueProgress(props, 'toplarız', 0.62, 0.85, 1.4));
  const showAnswer = thumbnail || hasReachedCue(props, 'dört yüz', 0.94);
  const marbleX = lerp(820, 480, rewindT);

  return (
    <NotebookBg idPrefix="s10" ariaLabel="Verilmeyen eksilen">
      <SceneHeader title="Verilmeyen eksilen" tag="Ters İşlem" />

      <MathCard x={330} y={165} w={620} h={84} tone="paper">
        <text x="310" y="56" textAnchor="middle" fill={PALETTE.navy} fontSize="40" fontWeight="900">
          □ − 140 = 260
        </text>
      </MathCard>

      {/* Jar */}
      <g transform="translate(300, 290)">
        <rect x="65" y="0" width="170" height="28" rx="10" fill={PALETTE.navySoft} />
        <rect x="20" y="28" width="260" height="175" rx="36" fill={PALETTE.givenBg} stroke={PALETTE.given} strokeWidth="4" />
        <text x="150" y="102" textAnchor="middle" fill={PALETTE.givenText} fontSize="22" fontWeight="800">
          {showAnswer ? 'Başta' : 'Kalan'}
        </text>
        <text x="150" y="156" textAnchor="middle" fill={PALETTE.navy} fontSize="54" fontWeight="900">
          {showAnswer ? '400' : '260'}
        </text>
      </g>

      {/* Returning 140 group */}
      <g transform={`translate(${marbleX}, 345)`} opacity={showAnswer ? 0.35 : 1}>
        <rect width="180" height="100" rx="20" fill={PALETTE.askedBg} stroke={PALETTE.asked} strokeWidth="3.5" />
        <text x="90" y="42" textAnchor="middle" fill={PALETTE.askedText} fontSize="18" fontWeight="800">
          {rewindT > 0.2 ? '← geri döner' : 'çıkan'}
        </text>
        <text x="90" y="82" textAnchor="middle" fill={PALETTE.asked} fontSize="36" fontWeight="900">
          140
        </text>
      </g>

      {showAnswer && (
        <MathCard x={300} y={530} w={680} h={98} tone="verified">
          <text x="340" y="62" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="42" fontWeight="900">
            260 + 140 = 400
          </text>
        </MathCard>
      )}
    </NotebookBg>
  );
}

/** S11. Verilmeyen çıkan */
export function Scene11VerilmeyenCikan(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = thumbnail || hasReachedCue(props, 'yüz seksen', 0.91);

  return (
    <NotebookBg idPrefix="s11" ariaLabel="Verilmeyen çıkan">
      <SceneHeader title="Verilmeyen çıkan" tag="Ters İşlem" />

      <MathCard x={330} y={165} w={620} h={84} tone="paper">
        <text x="310" y="56" textAnchor="middle" fill={PALETTE.navy} fontSize="40" fontWeight="900">
          500 − □ = 320
        </text>
      </MathCard>

      {/* Initial 500 */}
      <MathCard x={120} y={300} w={280} h={160} tone="given">
        <text x="140" y="52" textAnchor="middle" fill={PALETTE.givenText} fontSize="22" fontWeight="800">Baştaki</text>
        <text x="140" y="114" textAnchor="middle" fill={PALETTE.navy} fontSize="48" fontWeight="900">500 TL</text>
      </MathCard>

      <text x="445" y="395" textAnchor="middle" fill={PALETTE.navy} fontSize="50" fontWeight="900">−</text>

      {/* Closed / opened envelope */}
      <MathCard x={490} y={300} w={300} h={160} tone={showAnswer ? 'verified' : 'asked'}>
        <path d="M 10 20 L 150 92 L 290 20" fill="none" stroke={showAnswer ? PALETTE.verified : PALETTE.asked} strokeWidth="3" />
        <text x="150" y="128" textAnchor="middle" fill={showAnswer ? PALETTE.verifiedText : PALETTE.asked} fontSize="46" fontWeight="900">
          {showAnswer ? '180 TL' : '? TL'}
        </text>
      </MathCard>

      <text x="835" y="395" textAnchor="middle" fill={PALETTE.navy} fontSize="50" fontWeight="900">=</text>

      {/* Remaining 320 */}
      <MathCard x={880} y={300} w={280} h={160} tone="paper">
        <text x="140" y="52" textAnchor="middle" fill={PALETTE.muted} fontSize="22" fontWeight="800">Kalan</text>
        <text x="140" y="114" textAnchor="middle" fill={PALETTE.navy} fontSize="48" fontWeight="900">320 TL</text>
      </MathCard>

      {showAnswer && (
        <MathCard x={300} y={520} w={680} h={98} tone="verified">
          <text x="340" y="62" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="42" fontWeight="900">
            500 − 320 = 180
          </text>
        </MathCard>
      )}
    </NotebookBg>
  );
}

/** S12. Verilmeyen çarpan */
export function Scene12VerilmeyenCarpan(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fillT = thumbnail ? 1 : easeOutCubic(cueProgress(props, 'doksan altı', 0.12, 0.72, 2.8));
  const showAnswer = thumbnail || hasReachedCue(props, 'on iki', 0.95);
  const colsFilled = Math.max(0, Math.round(fillT * 12));

  return (
    <NotebookBg idPrefix="s12" ariaLabel="8 sıraya 96 fidan">
      <SceneHeader title="Verilmeyen çarpan" tag="Ters İşlem" />

      <MathCard x={330} y={160} w={620} h={78} tone="paper">
        <text x="310" y="53" textAnchor="middle" fill={PALETTE.navy} fontSize="40" fontWeight="900">
          8 × □ = 96
        </text>
      </MathCard>

      {/* Top-down 8 rows */}
      <g transform="translate(280, 266)">
        {Array.from({ length: 8 }).map((_, r) => (
          <g key={r} transform={`translate(0, ${r * 30})`}>
            <text x="-24" y="14" textAnchor="end" fill={PALETTE.muted} fontSize="14" fontWeight="800">
              {r + 1}. sıra
            </text>
            {Array.from({ length: 12 }).map((__, c) => (
              <circle
                key={c}
                cx={c * 60 + 20}
                cy={8}
                r={9}
                fill={c < colsFilled ? PALETTE.verified : '#E2E8F0'}
                stroke={PALETTE.navy}
                strokeWidth="1.5"
              />
            ))}
          </g>
        ))}
      </g>

      {showAnswer ? (
        <MathCard x={330} y={530} w={620} h={94} tone="verified">
          <text x="310" y="60" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="42" fontWeight="900">
            96 ÷ 8 = 12 fidan
          </text>
        </MathCard>
      ) : (
        <PillBadge x={430} y={546} label="Bir sırada kaç fidan?" tone="asked" fontSize={24} width={420} />
      )}
    </NotebookBg>
  );
}

/** S13. Verilmeyen bölünen */
export function Scene13VerilmeyenBolunen(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showRem = thumbnail || hasReachedCue(props, 'beş boncuk', 0.35);
  const showAnswer = thumbnail || hasReachedCue(props, 'yüz otuz bir', 0.93);

  return (
    <NotebookBg idPrefix="s13" ariaLabel="14 kutu 9 boncuk ve 5 artan">
      <SceneHeader title="Verilmeyen bölünen" tag="Ters İşlem" />

      <MathCard x={260} y={160} w={760} h={78} tone="paper">
        <text x="380" y="53" textAnchor="middle" fill={PALETTE.navy} fontSize="36" fontWeight="900">
          □ ÷ 9 = 14, kalan 5
        </text>
      </MathCard>

      {/* 14 boxes of 9 */}
      <g transform="translate(130, 275)">
        {Array.from({ length: 14 }).map((_, i) => {
          const row = Math.floor(i / 7);
          const col = i % 7;
          return (
            <g key={i} transform={`translate(${col * 102}, ${row * 102})`}>
              <rect width="88" height="88" rx="16" fill={PALETTE.givenBg} stroke={PALETTE.given} strokeWidth="3" />
              <text x="44" y="56" textAnchor="middle" fill={PALETTE.givenText} fontSize="34" fontWeight="900">
                9
              </text>
            </g>
          );
        })}
      </g>

      {/* 5 remainder beads */}
      {showRem && (
        <MathCard x={900} y={275} w={250} h={190} tone="asked">
          <text x="125" y="48" textAnchor="middle" fill={PALETTE.askedText} fontSize="22" fontWeight="800">
            Artan
          </text>
          <text x="125" y="122" textAnchor="middle" fill={PALETTE.asked} fontSize="64" fontWeight="900">
            +5
          </text>
          <text x="125" y="162" textAnchor="middle" fill={PALETTE.askedText} fontSize="18" fontWeight="700">
            boncuk
          </text>
        </MathCard>
      )}

      {showAnswer && (
        <MathCard x={260} y={518} w={760} h={98} tone="verified">
          <text x="380" y="62" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="42" fontWeight="900">
            9 × 14 + 5 = 131
          </text>
        </MathCard>
      )}
    </NotebookBg>
  );
}
