'use client';

import React from 'react';
import { cueProgress, cueStage, easeInOutCubic, easeOutBack, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ARABIC_FONT_STACK,
  AlternatingCalendarBadge,
  IdolMonolithsEmblem,
  KAFIRUN_COLORS,
  KafirunBackground,
  KafirunHeader,
  MakkahBackdrop,
  TevhitStarEmblem,
  round2,
} from './shared';

/** SAHNE 1 — AÇILIŞ: BİR TEKLİF, BİR KARAR */
export function Scene01OpeningOffer(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Bir yıl bizim inancımıza', fallbackProgress: 0.16 },
    { phrase: 'Peki, inanç konusunda', fallbackProgress: 0.56 },
    { phrase: 'Bir Sure Öğreniyorum', fallbackProgress: 0.86 },
  ]);

  const showTitleReveal = hasReachedCue(props, 'Bir Sure Öğreniyorum', 0.86);
  const showAlternating = stage >= 1;
  const zoom = round2(1 + progress * 0.06);
  const panX = round2(-18 + progress * 36);
  const calendarCycle = (progress * 3.2) % 2;
  const activeYearIsOne = calendarCycle < 1;
  const flipPhase = calendarCycle % 1;

  const titleAnim = easeOutBack(cueProgress(props, 'Bir Sure Öğreniyorum', 0.85, 0.96, 0.7));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bir Teklif, Bir Karar">
      <MakkahBackdrop idSuffix="s1" zoom={zoom} panX={panX} />

      {/* Left worship domain: Pure geometric light (Tevhit) */}
      <g transform="translate(278, 360)">
        <rect
          x="-190"
          y="-152"
          width="380"
          height="304"
          rx="26"
          fill={KAFIRUN_COLORS.surface}
          fillOpacity="0.95"
          stroke={KAFIRUN_COLORS.teal}
          strokeWidth="3"
        />
        <TevhitStarEmblem
          cx={0}
          cy={-26}
          radius={56}
          rotationDeg={round2(progress * 24)}
          color={KAFIRUN_COLORS.teal}
          accent={KAFIRUN_COLORS.goldAccent}
        />
        <text y="78" textAnchor="middle" fill={KAFIRUN_COLORS.teal} fontSize="22" fontWeight="800">
          TEK ALLAH’A İBADET
        </text>
        <text y="108" textAnchor="middle" fill={KAFIRUN_COLORS.muted} fontSize="16" fontWeight="600">
          Tevhit inancı anlayışı
        </text>
      </g>

      {/* Right worship domain: Respectful historical stone monoliths */}
      <g transform="translate(1002, 360)">
        <rect
          x="-190"
          y="-152"
          width="380"
          height="304"
          rx="26"
          fill={KAFIRUN_COLORS.cream}
          fillOpacity="0.95"
          stroke={KAFIRUN_COLORS.stoneDark}
          strokeWidth="3"
        />
        <IdolMonolithsEmblem cx={0} cy={-26} scale={0.95} />
        <text y="78" textAnchor="middle" fill={KAFIRUN_COLORS.stoneDark} fontSize="22" fontWeight="800">
          DÖNEMİN PUTPERESTLİĞİ
        </text>
        <text y="108" textAnchor="middle" fill={KAFIRUN_COLORS.muted} fontSize="16" fontWeight="600">
          Temsili taş put figürleri
        </text>
      </g>

      {/* Center alternating calendar */}
      <AlternatingCalendarBadge
        cx={640}
        cy={352}
        yearLabel={activeYearIsOne ? '1. YIL' : '2. YIL'}
        subLabel={activeYearIsOne ? 'Sizin inancınız' : 'Bizim inancımız'}
        accent={activeYearIsOne ? KAFIRUN_COLORS.teal : KAFIRUN_COLORS.gold}
        flipProgress={showAlternating ? flipPhase : 0}
      />

      {/* Subtle directional arrows when alternating offer is discussed */}
      {showAlternating && !showTitleReveal && (
        <g opacity={0.9}>
          <path
            d="M476 352 L538 352"
            stroke={KAFIRUN_COLORS.teal}
            strokeWidth="4"
            strokeDasharray="8 6"
          />
          <path
            d="M742 352 L804 352"
            stroke={KAFIRUN_COLORS.gold}
            strokeWidth="4"
            strokeDasharray="8 6"
          />
          <g transform="translate(640, 560)">
            <rect x="-330" y="-34" width="660" height="68" rx="18" fill={KAFIRUN_COLORS.surface} fillOpacity="0.96" stroke={KAFIRUN_COLORS.navy} strokeWidth="2.5" />
            <text y="8" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="22" fontWeight="800">
              İnanç konusunda böyle bir uzlaşma mümkün müdür?
            </text>
          </g>
        </g>
      )}

      {/* Powerful title transition at end of Scene 1 */}
      {(showTitleReveal || thumbnail) && (
        <g transform={`translate(640, 360) scale(${thumbnail ? 1 : round2(0.92 + titleAnim * 0.08)})`}>
          <rect x="-470" y="-128" width="940" height="256" rx="30" fill={KAFIRUN_COLORS.surface} fillOpacity="0.98" stroke={KAFIRUN_COLORS.teal} strokeWidth="4" />
          <rect x="-210" y="-92" width="420" height="38" rx="19" fill={KAFIRUN_COLORS.teal} />
          <text y="-67" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800" letterSpacing="0.8">
            7. SINIF • DİN KÜLTÜRÜ VE AHLAK BİLGİSİ
          </text>
          <text y="-4" textAnchor="middle" fill={KAFIRUN_COLORS.muted} fontSize="26" fontWeight="700">
            BİR SURE ÖĞRENİYORUM
          </text>
          <text y="62" textAnchor="middle" fill={KAFIRUN_COLORS.teal} fontSize="56" fontWeight="900" letterSpacing="-0.5">
            KÂFİRUN SURESİ
          </text>
        </g>
      )}
    </svg>
  );
}

/** SAHNE 2 — KÂFİRUN SURESİ NEDEN İNDİRİLDİ? */
export function Scene02NuzulSebebi(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Bir yıl Allah', fallbackProgress: 0.16 },
    { phrase: 'bir yıl da kendi putlarına', fallbackProgress: 0.25 },
    { phrase: 'Kâfirun suresi, bu inançta ortaklık', fallbackProgress: 0.50 },
    { phrase: 'Şimdi düşün', fallbackProgress: 0.67 },
    { phrase: 'Hayır. Çünkü tevhit', fallbackProgress: 0.90 },
  ]);

  const showAnswer = hasReachedCue(props, 'Hayır. Çünkü tevhit', 0.90);
  const showQuestion = stage >= 3 && !showAnswer;
  const bridgeBroken = stage >= 2;
  const bridgeDraw = easeInOutCubic(cueProgress(props, 'dönüşümlü olarak', 0.30, 0.48, 0.8));
  const cutAnim = easeOutCubic(cueProgress(props, 'kesin bir cevap', 0.52, 0.64, 0.6));
  const zoom = round2(1 + Math.min(progress, 0.5) * 0.08);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kâfirun Suresi Neden İndirildi?">
      <MakkahBackdrop idSuffix="s2" zoom={zoom} panX={round2(-12 + progress * 24)} />
      <rect x="0" y="0" width="1280" height="128" fill="#E4ECF7" fillOpacity="0.88" />
      <KafirunHeader
        title="Kâfirun Suresi Neden İndirildi?"
        subtitle="Geleneksel nüzul sebebi rivayetine göre"
        thumbnail={thumbnail}
      />

      {/* Top concise tag */}
      <g transform="translate(640, 146)">
        <rect x="-150" y="-20" width="300" height="40" rx="20" fill={KAFIRUN_COLORS.goldSoft} stroke={KAFIRUN_COLORS.goldBorder} strokeWidth="2.5" />
        <text y="6" textAnchor="middle" fill={KAFIRUN_COLORS.gold} fontSize="18" fontWeight="800">
          Müşriklerin teklifi
        </text>
      </g>

      {/* Two side-by-side year areas — always opacity 1, scale 1 */}
      <g transform="translate(278, 360)">
        <rect
          x="-190"
          y="-144"
          width="380"
          height="288"
          rx="24"
          fill={KAFIRUN_COLORS.surface}
          fillOpacity="0.96"
          stroke={KAFIRUN_COLORS.teal}
          strokeWidth="3"
        />
        <rect x="-92" y="-118" width="184" height="36" rx="18" fill={KAFIRUN_COLORS.teal} />
        <text y="-94" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">
          1. YIL
        </text>
        <TevhitStarEmblem cx={0} cy={-8} radius={50} rotationDeg={round2(progress * 18)} />
        <text y="88" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="24" fontWeight="800">
          Bir yıl Allah’a
        </text>
        <text y="116" textAnchor="middle" fill={KAFIRUN_COLORS.teal} fontSize="16" fontWeight="700">
          Tevhit inancı
        </text>
      </g>

      <g transform="translate(1002, 360)">
        <rect
          x="-190"
          y="-144"
          width="380"
          height="288"
          rx="24"
          fill={KAFIRUN_COLORS.cream}
          fillOpacity="0.96"
          stroke={KAFIRUN_COLORS.stoneDark}
          strokeWidth="3"
        />
        <rect x="-92" y="-118" width="184" height="36" rx="18" fill={KAFIRUN_COLORS.stoneDark} />
        <text y="-94" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">
          2. YIL
        </text>
        <IdolMonolithsEmblem cx={0} cy={-4} scale={0.86} />
        <text y="88" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="24" fontWeight="800">
          Bir yıl putlara
        </text>
        <text y="116" textAnchor="middle" fill={KAFIRUN_COLORS.stoneDark} fontSize="16" fontWeight="700">
          Dönemin putperestliği
        </text>
      </g>

      {/* Center bridge that attempts to connect, then cuts cleanly apart */}
      <g transform="translate(640, 360)">
        {!bridgeBroken ? (
          <line
            x1={round2(-168)}
            y1="0"
            x2={round2(-168 + 336 * Math.max(0.2, bridgeDraw))}
            y2="0"
            stroke={KAFIRUN_COLORS.goldAccent}
            strokeWidth="6"
            strokeDasharray="12 8"
          />
        ) : (
          <g>
            <line x1="-168" y1="0" x2={round2(-44 - cutAnim * 32)} y2="0" stroke={KAFIRUN_COLORS.redBorder} strokeWidth="5" strokeDasharray="10 7" />
            <line x1={round2(44 + cutAnim * 32)} y1="0" x2="168" y2="0" stroke={KAFIRUN_COLORS.redBorder} strokeWidth="5" strokeDasharray="10 7" />
            {/* Clean red separation seal */}
            <circle r="38" fill={KAFIRUN_COLORS.redSoft} stroke={KAFIRUN_COLORS.redBorder} strokeWidth="3.5" />
            <path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke={KAFIRUN_COLORS.red} strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
      </g>

      {/* Bottom status / question / answer banner */}
      {!showQuestion && !showAnswer && (
        <g transform="translate(640, 588)">
          <rect
            x="-300"
            y="-36"
            width="600"
            height="72"
            rx="20"
            fill={bridgeBroken ? KAFIRUN_COLORS.redSoft : KAFIRUN_COLORS.surface}
            fillOpacity="0.97"
            stroke={bridgeBroken ? KAFIRUN_COLORS.redBorder : KAFIRUN_COLORS.navy}
            strokeWidth="3"
          />
          <text
            y="8"
            textAnchor="middle"
            fill={bridgeBroken ? KAFIRUN_COLORS.red : KAFIRUN_COLORS.ink}
            fontSize="24"
            fontWeight="800"
          >
            {bridgeBroken ? 'İnançta ortaklık reddedildi' : 'İki inancın dönüşümlü yaşanması teklifi'}
          </text>
        </g>
      )}

      {showQuestion && (
        <g transform="translate(640, 588)">
          <rect x="-440" y="-42" width="880" height="84" rx="22" fill={KAFIRUN_COLORS.goldSoft} fillOpacity="0.98" stroke={KAFIRUN_COLORS.goldBorder} strokeWidth="3" />
          <text y="-6" textAnchor="middle" fill={KAFIRUN_COLORS.gold} fontSize="16" fontWeight="800">
            DÜŞÜNME ZAMANI
          </text>
          <text y="24" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="22" fontWeight="800">
            İbadetin dönüşümlü yapılması, tevhit inancıyla bağdaşır mı?
          </text>
        </g>
      )}

      {showAnswer && (
        <g transform="translate(640, 588)">
          <rect x="-450" y="-42" width="900" height="84" rx="22" fill={KAFIRUN_COLORS.greenSoft} fillOpacity="0.98" stroke={KAFIRUN_COLORS.greenBorder} strokeWidth="3.5" />
          <text y="-6" textAnchor="middle" fill={KAFIRUN_COLORS.green} fontSize="16" fontWeight="800">
            ✓ CEVAP
          </text>
          <text y="24" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="22" fontWeight="800">
            Hayır. Çünkü tevhit inancında ibadet yalnızca Allah’a yapılır.
          </text>
        </g>
      )}
    </svg>
  );
}

/** SAHNE 3 — KÂFİRUN ADI VE TEVHİT KAVRAMI */
export function Scene03KafirunAndTevhit(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Surenin en önemli', fallbackProgress: 0.42 },
    { phrase: 'Unutma, Kâfirun suresi', fallbackProgress: 0.78 },
  ]);

  const sixReveal = easeOutCubic(cueProgress(props, 'toplam altı ayetten', 0.78, 0.94, 0.8));
  const activeSegments = stage >= 1 ? 6 : Math.min(6, Math.max(1, Math.round(sixReveal * 5) + 1));
  const showSixBadge = stage >= 1 || sixReveal > 0.1;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kâfirun Adı ve Tevhit Kavramı">
      <KafirunBackground idSuffix="s3" />
      <KafirunHeader
        title="Kâfirun Adı ve Tevhit Kavramı"
        subtitle="Surenin adı, altı ayetlik yapısı ve birlik inancı"
        thumbnail={thumbnail}
      />

      {/* Top Left Card: Kâfirun definition (always opacity 1) */}
      <g transform="translate(340, 250)">
        <rect x="-240" y="-102" width="480" height="204" rx="24" fill={KAFIRUN_COLORS.surface} fillOpacity="0.97" stroke={KAFIRUN_COLORS.sky} strokeWidth="3" />
        <text y="-46" textAnchor="middle" fill={KAFIRUN_COLORS.sky} fontSize="16" fontWeight="800">
          SURENİN ADI
        </text>
        <foreignObject x="-210" y="-36" width="420" height="58">
          <div
            dir="rtl"
            lang="ar"
            style={{
              fontFamily: ARABIC_FONT_STACK,
              fontSize: '38px',
              fontWeight: 700,
              color: KAFIRUN_COLORS.ink,
              textAlign: 'center',
              lineHeight: '1.2',
            }}
          >
            الْكَافِرُونَ
          </div>
        </foreignObject>
        <text y="48" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="24" fontWeight="800">
          Kâfirun: İnkârcılar.
        </text>
        <text y="78" textAnchor="middle" fill={KAFIRUN_COLORS.muted} fontSize="15" fontWeight="600">
          Adını ilk ayette geçen bu kelimeden alır.
        </text>
      </g>

      {/* Top Right Card: Tevhit single-center geometric emblem (always opacity 1) */}
      <g transform="translate(940, 250)">
        <rect x="-240" y="-102" width="480" height="204" rx="24" fill={KAFIRUN_COLORS.tealSoft} fillOpacity="0.97" stroke={KAFIRUN_COLORS.teal} strokeWidth="3" />
        <text y="-48" textAnchor="middle" fill={KAFIRUN_COLORS.teal} fontSize="16" fontWeight="800">
          TEMEL İNANÇ
        </text>
        <TevhitStarEmblem
          cx={0}
          cy={2}
          radius={36}
          rotationDeg={round2(progress * 32)}
          color={KAFIRUN_COLORS.teal}
          accent={KAFIRUN_COLORS.goldAccent}
        />
        <text y="62" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="22" fontWeight="800">
          Tevhit: Allah’ın bir ve tek olması.
        </text>
        <text y="88" textAnchor="middle" fill={KAFIRUN_COLORS.muted} fontSize="15" fontWeight="600">
          Tek merkez, tek ilah, yalnız Allah’a ibadet.
        </text>
      </g>

      {/* Center Single-Axis 6-Ayah Surah Strip */}
      <g transform="translate(640, 492)">
        <rect x="-520" y="-88" width="1040" height="176" rx="26" fill={KAFIRUN_COLORS.surface} fillOpacity="0.97" stroke={KAFIRUN_COLORS.teal} strokeWidth="3" />
        <text y="-48" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="22" fontWeight="800">
          {showSixBadge ? 'Kâfirun Suresi Toplam 6 Ayetten Oluşur' : 'Altı Ayetlik Sure Yapısı'}
        </text>
        <g transform="translate(-450, -14)">
          {[1, 2, 3, 4, 5, 6].map((num, idx) => {
            const x = idx * 154;
            const lit = num <= activeSegments || stage >= 2;
            return (
              <g key={num} transform={`translate(${x}, 0)`}>
                <rect
                  width="130"
                  height="72"
                  rx="16"
                  fill={lit ? KAFIRUN_COLORS.tealSoft : '#F1F5F9'}
                  stroke={lit ? KAFIRUN_COLORS.teal : KAFIRUN_COLORS.border}
                  strokeWidth="2.5"
                />
                <text x="65" y="34" textAnchor="middle" fill={lit ? KAFIRUN_COLORS.teal : KAFIRUN_COLORS.subdued} fontSize="24" fontWeight="900">
                  {num}
                </text>
                <text x="65" y="57" textAnchor="middle" fill={KAFIRUN_COLORS.muted} fontSize="13" fontWeight="700">
                  . AYET
                </text>
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
}
