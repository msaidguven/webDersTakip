'use client';

import React from 'react';
import { cueProgress, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CableCarCabin,
  MathCard,
  NotebookBg,
  PALETTE,
  PillBadge,
  SceneHeader,
  StudentFigure,
} from './shared';

/** S14. Bütçeye hangisi uyar? */
export function Scene14ButceyeHangisiUyar(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fillA = thumbnail ? 1 : easeOutCubic(cueProgress(props, 'A dört yüz on', 0.62, 0.78, 1.2));
  const fillB = thumbnail ? 1 : easeOutCubic(cueProgress(props, 'B bütçeyi', 0.78, 0.94, 1.2));
  const showResults = thumbnail || hasReachedCue(props, 'A dört yüz on', 0.62);

  // 500 TL = 700px -> 1 TL = 1.4px
  const limitX = 700;
  const wA = 410 * 1.4 * fillA; // 574px
  const wB = 550 * 1.4 * fillB; // 770px (overflows limit by 70px)

  return (
    <NotebookBg idPrefix="s14" ariaLabel="500 TL bütçe karşılaştırması">
      <SceneHeader title="Bütçeye hangisi uyar?" tag="Bütçe: 500 TL" />

      <g transform="translate(170, 210)">
        {/* Limit line */}
        <line x1={limitX} y1="-26" x2={limitX} y2="335" stroke={PALETTE.navy} strokeWidth="4" strokeDasharray="10 8" />
        <PillBadge x={limitX - 88} y={-76} label="500 TL sınır" tone="navy" fontSize={18} width={176} />

        {/* Option A */}
        <text x="0" y="34" fill={PALETTE.navy} fontSize="26" fontWeight="900">
          A seti: 220 + 190
        </text>
        <rect x="0" y="48" width={limitX} height="74" rx="16" fill="#E8EDF4" stroke={PALETTE.border} strokeWidth="2" />
        <rect x="0" y="48" width={wA} height="74" rx="16" fill={PALETTE.verified} stroke={PALETTE.navy} strokeWidth="3" />
        {showResults && (
          <text x="24" y="95" fill="#FFFFFF" fontSize="28" fontWeight="900">
            A: 410 TL, 90 TL kalır ✓
          </text>
        )}

        {/* Option B */}
        <g transform="translate(0, 175)">
          <text x="0" y="34" fill={PALETTE.navy} fontSize="26" fontWeight="900">
            B seti: 310 + 240
          </text>
          <rect x="0" y="48" width={limitX} height="74" rx="16" fill="#E8EDF4" stroke={PALETTE.border} strokeWidth="2" />
          <rect x="0" y="48" width={wB} height="74" rx="16" fill={PALETTE.danger} stroke={PALETTE.navy} strokeWidth="3" />
          {fillB > 0.3 && (
            <text x="24" y="95" fill="#FFFFFF" fontSize="28" fontWeight="900">
              B: 550 TL, 50 TL aşar ✕
            </text>
          )}
        </g>
      </g>

      {showResults && (
        <PillBadge x={380} y={585} label="Uygun seçim: A seti" tone="verified" fontSize={26} width={520} />
      )}
    </NotebookBg>
  );
}

/** S15. Teleferik sorusunun cevabı */
export function Scene15TeleferikCevabi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showDiv = thumbnail || hasReachedCue(props, 'yirmi iki çıkar', 0.22);
  const showNotEnough = thumbnail || hasReachedCue(props, 'Yetmez', 0.56);
  const liftT = thumbnail ? 1 : easeOutCubic(cueProgress(props, 'bir sefer daha', 0.68, 0.94, 1.8));
  const showFinal = thumbnail || hasReachedCue(props, 'yirmi üç', 0.80);

  const cabinX = lerp(240, 1020, liftT);
  const cabinY = lerp(395, 220, liftT);

  return (
    <NotebookBg idPrefix="s15" ariaLabel="Teleferik sorusunun cevabı 23 sefer">
      <SceneHeader title="Teleferik sorusunun cevabı" tag="Kalanı Yorumla" tagColor={PALETTE.verified} tagBg={PALETTE.verifiedBg} tagText={PALETTE.verifiedText} />

      {/* Cable line */}
      <line x1="120" y1="365" x2="1160" y2="128" stroke={PALETTE.navy} strokeWidth="4" />

      {/* 23rd cabin */}
      {showNotEnough && (
        <CableCarCabin x={cabinX} y={cabinY} label="23. sefer" highlight />
      )}

      {/* Waiting 8 students */}
      <g transform="translate(80, 490)" opacity={liftT > 0.35 ? 0.28 : 1}>
        {Array.from({ length: 8 }).map((_, i) => (
          <StudentFigure key={i} x={i * 46} y={0} scale={0.85} shirt={showNotEnough ? PALETTE.asked : PALETTE.given} />
        ))}
      </g>

      {/* Division card */}
      {showDiv && (
        <MathCard x={500} y={405} w={680} h={96} tone="paper">
          <text x="340" y="61" textAnchor="middle" fill={PALETTE.navy} fontSize="36" fontWeight="900">
            250 ÷ 11 = 22, kalan 8
          </text>
          {showNotEnough && (
            <line x1="360" y1="48" x2="430" y2="48" stroke={PALETTE.danger} strokeWidth="6" />
          )}
        </MathCard>
      )}

      {/* Final answer */}
      {showFinal && (
        <MathCard x={500} y={530} w={680} h={104} tone="verified">
          <text x="340" y="66" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="42" fontWeight="900">
            22 + 1 = 23 sefer ✓
          </text>
        </MathCard>
      )}
    </NotebookBg>
  );
}

/** S16. Her kalanda bir eklenir mi? */
export function Scene16HerKalandaBirEklenirMi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showQ1Ans = thumbnail || hasReachedCue(props, 'Altı', 0.42);
  const showQ2Ans = thumbnail || hasReachedCue(props, 'Yedi', 0.78);

  return (
    <NotebookBg idPrefix="s16" ariaLabel="50 kalem 8'li kutular">
      <SceneHeader title="Her kalanda bir eklenir mi?" tag="Dikkat" tagColor={PALETTE.asked} tagBg={PALETTE.askedBg} tagText={PALETTE.askedText} />

      {/* 6 full boxes + 2 extra pencils */}
      <g transform="translate(120, 195)">
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 138}, 0)`}>
            <rect width="118" height="128" rx="18" fill={PALETTE.givenBg} stroke={PALETTE.given} strokeWidth="3" />
            <text x="59" y="54" textAnchor="middle" fill={PALETTE.givenText} fontSize="18" fontWeight="800">
              {i + 1}. kutu
            </text>
            <text x="59" y="102" textAnchor="middle" fill={PALETTE.navy} fontSize="38" fontWeight="900">
              8
            </text>
          </g>
        ))}

        {/* 2 extra pencils */}
        <g transform="translate(860, 0)">
          <rect width="160" height="128" rx="18" fill={PALETTE.askedBg} stroke={PALETTE.asked} strokeWidth="3" strokeDasharray="8 6" />
          <text x="80" y="52" textAnchor="middle" fill={PALETTE.askedText} fontSize="18" fontWeight="800">
            Artan
          </text>
          <text x="80" y="102" textAnchor="middle" fill={PALETTE.asked} fontSize="42" fontWeight="900">
            +2
          </text>
        </g>
      </g>

      {/* Two different questions */}
      <MathCard x={120} y={385} w={500} h={170} tone="paper">
        <text x="250" y="54" textAnchor="middle" fill={PALETTE.navySoft} fontSize="24" fontWeight="800">
          Kaç kutu tam dolar?
        </text>
        <text x="250" y="128" textAnchor="middle" fill={showQ1Ans ? PALETTE.givenText : PALETTE.muted} fontSize="48" fontWeight="900">
          {showQ1Ans ? 'Tam dolan kutu: 6' : '?'}
        </text>
      </MathCard>

      <MathCard x={660} y={385} w={500} h={170} tone={showQ2Ans ? 'verified' : 'asked'}>
        <text x="250" y="54" textAnchor="middle" fill={PALETTE.askedText} fontSize="24" fontWeight="800">
          Bütün kalemler için?
        </text>
        <text x="250" y="128" textAnchor="middle" fill={showQ2Ans ? PALETTE.verifiedText : PALETTE.muted} fontSize="48" fontWeight="900">
          {showQ2Ans ? 'Gereken kutu: 7' : '?'}
        </text>
      </MathCard>

      <PillBadge x={360} y={592} label="50 ÷ 8 = 6, kalan 2" tone="navy" fontSize={22} width={560} />
    </NotebookBg>
  );
}

/** S17. 170 dakika kaç saat? */
export function Scene17DakikaSaat(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showTotal = thumbnail || hasReachedCue(props, 'yüz yetmiş', 0.34);
  const showBlocks = thumbnail || hasReachedCue(props, 'İki tane', 0.56);
  const showFinal = thumbnail || hasReachedCue(props, 'iki saat elli', 0.78);

  return (
    <NotebookBg idPrefix="s17" ariaLabel="170 dakikayı saat ve dakikaya çevirme">
      <SceneHeader title="170 dakika kaç saat?" tag="1 saat = 60 dk" />

      {/* Top combined strip */}
      <g transform="translate(140, 200)">
        <rect x="0" y="0" width="820" height="86" rx="16" fill={PALETTE.given} stroke={PALETTE.navy} strokeWidth="3" />
        <text x="410" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">
          140 dk ders
        </text>
        <rect x="826" y="0" width="174" height="86" rx="16" fill={PALETTE.asked} stroke={PALETTE.navy} strokeWidth="3" />
        <text x="913" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">
          30 dk
        </text>
      </g>

      {showTotal && (
        <PillBadge x={430} y={310} label="140 + 30 = 170 dk" tone="navy" fontSize={24} width={420} />
      )}

      {/* Split into 60 + 60 + 50 */}
      {showBlocks && (
        <g transform="translate(140, 390)">
          <rect x="0" y="0" width="350" height="96" rx="18" fill={PALETTE.verifiedBg} stroke={PALETTE.verified} strokeWidth="3.5" />
          <text x="175" y="60" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="34" fontWeight="900">
            60 dk (1 sa)
          </text>
          <rect x="362" y="0" width="350" height="96" rx="18" fill={PALETTE.verifiedBg} stroke={PALETTE.verified} strokeWidth="3.5" />
          <text x="537" y="60" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="34" fontWeight="900">
            60 dk (1 sa)
          </text>
          <rect x="724" y="0" width="276" height="96" rx="18" fill={PALETTE.amberBg} stroke={PALETTE.amber} strokeWidth="3.5" />
          <text x="862" y="60" textAnchor="middle" fill="#92400E" fontSize="34" fontWeight="900">
            50 dk
          </text>
        </g>
      )}

      {showFinal && (
        <MathCard x={390} y={530} w={500} h={98} tone="verified">
          <text x="250" y="62" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="44" fontWeight="900">
            2 sa 50 dk
          </text>
        </MathCard>
      )}
    </NotebookBg>
  );
}

/** S18. Çalışma kaçta biter? */
export function Scene18CalismaKactaBiter(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = thumbnail ? 1 : easeOutCubic(cueProgress(props, 'yirmi elli', 0.72, 0.94, 1.8));
  const showAnswer = thumbnail || hasReachedCue(props, 'yirmi elli', 0.92);

  // Analog clock angles from 18:00 to 20:50
  const hourDeg = lerp(180, 265, moveT);
  const minDeg = lerp(0, 300, moveT); // 50 minutes = 300 deg (2 full turns simplified visually)

  return (
    <NotebookBg idPrefix="s18" ariaLabel="18.00 başlangıç, 2 saat 50 dakika sonra 20.50">
      <SceneHeader title="Çalışma kaçta biter?" tag="Zaman Planı" />

      {/* Big analog clock */}
      <g transform="translate(360, 355)">
        <circle r="158" fill={PALETTE.paper} stroke={PALETTE.navy} strokeWidth="8" />
        {[12, 3, 6, 9].map((n, i) => {
          const a = (i * Math.PI) / 2 - Math.PI / 2;
          return (
            <text
              key={n}
              x={Number((Math.cos(a) * 124).toFixed(2))}
              y={Number((Math.sin(a) * 124 + 9).toFixed(2))}
              textAnchor="middle"
              fill={PALETTE.navy}
              fontSize="26"
              fontWeight="900"
            >
              {n}
            </text>
          );
        })}
        {/* Hour hand */}
        <line
          x1="0"
          y1="0"
          x2={Number((Math.sin((hourDeg * Math.PI) / 180) * 82).toFixed(2))}
          y2={Number((-Math.cos((hourDeg * Math.PI) / 180) * 82).toFixed(2))}
          stroke={PALETTE.navy}
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Minute hand */}
        <line
          x1="0"
          y1="0"
          x2={Number((Math.sin((minDeg * Math.PI) / 180) * 116).toFixed(2))}
          y2={Number((-Math.cos((minDeg * Math.PI) / 180) * 116).toFixed(2))}
          stroke={PALETTE.asked}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle r="9" fill={PALETTE.navy} />
      </g>

      {/* Digital readout */}
      <MathCard x={610} y={245} w={540} h={148} tone={showAnswer ? 'verified' : 'given'}>
        <text x="270" y="60" textAnchor="middle" fill={showAnswer ? PALETTE.verifiedText : PALETTE.givenText} fontSize="22" fontWeight="800">
          18.00 + 2 saat 50 dakika
        </text>
        <text x="270" y="118" textAnchor="middle" fill={PALETTE.navy} fontSize="56" fontWeight="900">
          {showAnswer ? '20.50' : '18.00'}
        </text>
      </MathCard>

      {/* Single grouped timeline bar */}
      <g transform="translate(610, 440)">
        <rect x="0" y="0" width="155" height="68" rx="12" fill={PALETTE.given} stroke={PALETTE.navy} strokeWidth="2.5" />
        <text x="77" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">Türkçe 50</text>
        <rect x="160" y="0" width="155" height="68" rx="12" fill="#0F766E" stroke={PALETTE.navy} strokeWidth="2.5" />
        <text x="237" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">Mat 50</text>
        <rect x="320" y="0" width="125" height="68" rx="12" fill={PALETTE.verified} stroke={PALETTE.navy} strokeWidth="2.5" />
        <text x="382" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">Fen 40</text>
        <rect x="450" y="0" width="90" height="68" rx="12" fill={PALETTE.asked} stroke={PALETTE.navy} strokeWidth="2.5" />
        <text x="495" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">30</text>
        <text x="495" y="92" textAnchor="middle" fill={PALETTE.askedText} fontSize="15" fontWeight="800">toplam mola</text>
      </g>
    </NotebookBg>
  );
}

/** S19. Gün yetmezse ay boz */
export function Scene19GunYetmezseAyBoz(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const borrowed = thumbnail || hasReachedCue(props, 'bozarız', 0.34);
  const showDays = thumbnail || hasReachedCue(props, 'on beş gün', 0.68);
  const showMonths = thumbnail || hasReachedCue(props, 'bir ay', 0.84);

  return (
    <NotebookBg idPrefix="s19" ariaLabel="Yıl ay gün çıkarma ve ay bozma">
      <SceneHeader title="Gün yetmezse ay boz" tag="Problemde 1 ay = 30 gün" tagColor={PALETTE.asked} tagBg={PALETTE.askedBg} tagText={PALETTE.askedText} />

      {/* Place value table */}
      <MathCard x={160} y={190} w={960} h={310} tone="paper">
        {/* Headers */}
        <text x="200" y="54" textAnchor="middle" fill={PALETTE.muted} fontSize="24" fontWeight="800">Yıl</text>
        <text x="480" y="54" textAnchor="middle" fill={PALETTE.givenText} fontSize="24" fontWeight="800">Ay</text>
        <text x="760" y="54" textAnchor="middle" fill={PALETTE.askedText} fontSize="24" fontWeight="800">Gün</text>
        <line x1="60" y1="74" x2="900" y2="74" stroke={PALETTE.border} strokeWidth="2.5" />

        {/* Row 1 (with borrow state) */}
        <text x="200" y="142" textAnchor="middle" fill={PALETTE.navy} fontSize="48" fontWeight="900">2026</text>
        <text x="480" y="142" textAnchor="middle" fill={borrowed ? PALETTE.asked : PALETTE.navy} fontSize="48" fontWeight="900">
          {borrowed ? '4' : '5'}
        </text>
        <text x="760" y="142" textAnchor="middle" fill={borrowed ? PALETTE.asked : PALETTE.navy} fontSize="48" fontWeight="900">
          {borrowed ? '35' : '5'}
        </text>

        {/* Row 2 */}
        <text x="76" y="216" textAnchor="middle" fill={PALETTE.asked} fontSize="44" fontWeight="900">−</text>
        <text x="200" y="216" textAnchor="middle" fill={PALETTE.navy} fontSize="48" fontWeight="900">2026</text>
        <text x="480" y="216" textAnchor="middle" fill={PALETTE.navy} fontSize="48" fontWeight="900">3</text>
        <text x="760" y="216" textAnchor="middle" fill={PALETTE.navy} fontSize="48" fontWeight="900">20</text>

        <line x1="60" y1="238" x2="900" y2="238" stroke={PALETTE.navy} strokeWidth="4" />

        {/* Result row */}
        <text x="200" y="290" textAnchor="middle" fill={showMonths ? PALETTE.verifiedText : PALETTE.muted} fontSize="42" fontWeight="900">
          {showMonths ? '0' : ''}
        </text>
        <text x="480" y="290" textAnchor="middle" fill={showMonths ? PALETTE.verifiedText : PALETTE.muted} fontSize="42" fontWeight="900">
          {showMonths ? '1 ay' : ''}
        </text>
        <text x="760" y="290" textAnchor="middle" fill={showDays ? PALETTE.verifiedText : PALETTE.muted} fontSize="42" fontWeight="900">
          {showDays ? '15 gün' : ''}
        </text>
      </MathCard>

      {borrowed && (
        <PillBadge x={410} y={530} label="1 ay = 30 gün (okul problemi kabulü)" tone="asked" fontSize={20} width={460} />
      )}
      {showMonths && (
        <PillBadge x={440} y={592} label="Sonuç: 1 ay 15 gün ✓" tone="verified" fontSize={24} width={400} />
      )}
    </NotebookBg>
  );
}
