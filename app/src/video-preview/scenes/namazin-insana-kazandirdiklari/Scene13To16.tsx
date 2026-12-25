'use client';

import React from 'react';
import { cueProgress, cueStage, easeInOutCubic, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { DKAB_COLORS, DkabBackground, DkabHeader } from './shared';

/** SAHNE 13 — Öğrendiklerimizi günlük hayatla ilişkilendirelim */
export function Scene13DailyLifeReflection(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const socialReached = hasReachedCue(props, 'ihtiyaç sahiplerine', 0.6);

  const personal = [
    { label: 'Temizliğe dikkat etmek', color: DKAB_COLORS.sky },
    { label: 'Zamanı planlamak', color: DKAB_COLORS.gold },
    { label: 'Arkadaşlara dürüst davranmak', color: DKAB_COLORS.emerald },
  ];
  const social = [
    { label: 'İhtiyaç sahiplerine yardım etmek', color: DKAB_COLORS.emerald },
    { label: 'Aynı safta birlik olmak', color: DKAB_COLORS.navy },
    { label: 'Birlikte öğrenmek', color: DKAB_COLORS.gold },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Öğrendiklerimizi hayatımıza yansıtalım">
      <DkabBackground accent={DKAB_COLORS.emerald} />
      <DkabHeader
        title="Öğrendiklerimizi hayatımıza yansıtalım."
        subtitle="Bireysel ve toplumsal davranış örnekleri"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.emerald}
      />

      {/* Left column: Bireysel */}
      <g transform="translate(92, 150)">
        <rect width="516" height="444" rx="28" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.emerald} strokeWidth="3" />
        <rect x="28" y="24" width="224" height="44" rx="16" fill={DKAB_COLORS.emerald} />
        <text x="140" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
          Bireysel Hayat
        </text>
        {personal.map((item, idx) => (
          <g key={item.label} transform={`translate(28, ${102 + idx * 106})`}>
            <rect width="460" height="84" rx="20" fill="#FFFFFF" stroke={item.color} strokeWidth="2.5" />
            <circle cx="40" cy="42" r="16" fill={item.color} />
            <text x="40" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
              ✓
            </text>
            <text x="76" y="49" fill={DKAB_COLORS.ink} fontSize="22" fontWeight="800">
              {item.label}
            </text>
          </g>
        ))}
      </g>

      {/* Right column: Toplumsal */}
      <g transform="translate(672, 150)">
        <rect
          width="516"
          height="444"
          rx="28"
          fill={DKAB_COLORS.cream}
          stroke={socialReached ? DKAB_COLORS.navy : DKAB_COLORS.creamBorder}
          strokeWidth="3"
        />
        <rect x="28" y="24" width="244" height="44" rx="16" fill={DKAB_COLORS.navy} />
        <text x="150" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
          Toplumsal Hayat
        </text>
        {social.map((item, idx) => (
          <g key={item.label} transform={`translate(28, ${102 + idx * 106})`}>
            <rect width="460" height="84" rx="20" fill="#FFFFFF" stroke={item.color} strokeWidth="2.5" />
            <circle cx="40" cy="42" r="16" fill={item.color} />
            <text x="40" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
              ✓
            </text>
            <text x="76" y="49" fill={DKAB_COLORS.ink} fontSize="22" fontWeight="800">
              {item.label}
            </text>
          </g>
        ))}
      </g>

      <text x="640" y="618" textAnchor="middle" fill={DKAB_COLORS.navy} fontSize="20" fontWeight="800">
        Güzel değerler günlük davranışlara yansıdığında anlam kazanır.
      </text>
    </svg>
  );
}

/** SAHNE 14 — Düşünme Etkinliği (5 sn düşünme süresi + örnek cevap) */
export function Scene14ThinkingActivity(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = hasReachedCue(props, 'Namaz vakitlerini takip etmek', 0.58);
  const timerT = cueProgress(props, 'nasıl katkı sağlar', 0.25, 0.56, 4.5);
  const ringCircumference = 2 * Math.PI * 38;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Düşün ve yorumla!">
      <DkabBackground accent={DKAB_COLORS.gold} />
      <DkabHeader
        title="Düşün ve yorumla!"
        subtitle="Kendi günlük yaşamından çıkarım yap"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.gold}
      />

      {/* Question Card */}
      <g transform="translate(120, 146)">
        <rect width="1040" height="196" rx="30" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.gold} strokeWidth="3.5" />
        <rect x="34" y="28" width="144" height="36" rx="14" fill={DKAB_COLORS.gold} />
        <text x="106" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
          SORU
        </text>
        <foreignObject x="36" y="76" width="840" height="104">
          <div
            style={{
              color: DKAB_COLORS.ink,
              fontSize: '25px',
              lineHeight: '1.38',
              fontWeight: 800,
              fontFamily: 'system-ui, -apple-system, sans-serif',
            }}
          >
            Günde beş vakit namaz için abdest almak ve namaz vakitlerini takip etmek,
            günlük hayatımızdaki temizlik ve planlama alışkanlıklarımıza nasıl katkı sağlar?
          </div>
        </foreignObject>

        {/* Thinking timer ring */}
        <g transform="translate(956, 98)">
          <circle r="38" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="8" />
          <circle
            r="38"
            fill="none"
            stroke={showAnswer ? DKAB_COLORS.emerald : DKAB_COLORS.gold}
            strokeWidth="8"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringCircumference * (1 - (showAnswer ? 1 : timerT))}
            transform="rotate(-90)"
            strokeLinecap="round"
          />
          <text y="8" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="22" fontWeight="900">
            {showAnswer ? '✓' : '5s'}
          </text>
        </g>
      </g>

      {/* Answer Card — ONLY revealed after thinking cue (pedagogical rule) */}
      {showAnswer ? (
        <g transform="translate(120, 386)">
          <rect width="1040" height="226" rx="30" fill={DKAB_COLORS.emeraldSoft} stroke={DKAB_COLORS.emerald} strokeWidth="3.5" />
          <rect x="34" y="26" width="210" height="38" rx="14" fill={DKAB_COLORS.emerald} />
          <text x="139" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
            ÖRNEK ÇIKARIM
          </text>
          <text x="38" y="112" fill={DKAB_COLORS.ink} fontSize="24" fontWeight="800">
            • Namaz vakitlerini takip etmek günlük işlerimizi planlamamıza yardımcı olabilir.
          </text>
          <text x="38" y="160" fill={DKAB_COLORS.ink} fontSize="24" fontWeight="800">
            • Abdest almak kişisel temizliğimize düzenli olarak özen göstermemizi sağlar.
          </text>
        </g>
      ) : (
        <g transform="translate(290, 434)">
          <rect width="700" height="106" rx="26" fill="#FFFFFF" stroke={DKAB_COLORS.creamBorder} strokeWidth="2.5" strokeDasharray="10 8" />
          <text x="350" y="62" textAnchor="middle" fill={DKAB_COLORS.subdued} fontSize="24" fontWeight="800">
            Düşünmek için birkaç saniye…
          </text>
        </g>
      )}
    </svg>
  );
}

/** SAHNE 15 — Kısa Özet (Zihin Haritası) */
export function Scene15SummaryMindMap(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const leftDraw = easeInOutCubic(cueProgress(props, 'kulluk bilinci', 0.16, 0.55, 1.2));
  const rightDraw = easeInOutCubic(cueProgress(props, 'Cemaatle namaz', 0.5, 0.88, 1.2));

  const individual = [
    'Kulluk bilinci',
    'Güzel ahlak',
    'Temizlik',
    'Zaman disiplini',
    'Sabır ve manevi arınma',
  ];
  const social = [
    'Birlik ve beraberlik',
    'Eşitlik ve kardeşlik',
    'Yardımlaşma',
    'Eğitim ve bilgilenme',
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kısa Özet">
      <DkabBackground accent={DKAB_COLORS.emerald} />
      <DkabHeader
        title="Kısa Özet"
        subtitle="Öğrendiklerimizi zihin haritasında birleştirelim"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.emerald}
      />

      {/* Curved branches */}
      <path
        d="M540 368 Q430 368 410 368"
        fill="none"
        stroke={DKAB_COLORS.emerald}
        strokeWidth="6"
        strokeDasharray="140"
        strokeDashoffset={140 * (1 - leftDraw)}
      />
      <path
        d="M740 368 Q850 368 870 368"
        fill="none"
        stroke={DKAB_COLORS.navy}
        strokeWidth="6"
        strokeDasharray="140"
        strokeDashoffset={140 * (1 - rightDraw)}
      />

      {/* Center node */}
      <g transform="translate(640, 368)">
        <circle r="92" fill={DKAB_COLORS.goldSoft} stroke={DKAB_COLORS.gold} strokeWidth="5" />
        <text y="-4" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="34" fontWeight="900">
          NAMAZ
        </text>
        <text y="28" textAnchor="middle" fill={DKAB_COLORS.emerald} fontSize="16" fontWeight="800">
          Bireysel & Toplumsal
        </text>
      </g>

      {/* Left card: Bireysel kazanımlar */}
      <g transform="translate(76, 152)">
        <rect width="346" height="456" rx="28" fill={DKAB_COLORS.emeraldSoft} stroke={DKAB_COLORS.emerald} strokeWidth="3.5" />
        <text x="173" y="48" textAnchor="middle" fill={DKAB_COLORS.emerald} fontSize="24" fontWeight="900">
          Bireysel Kazanımlar
        </text>
        {individual.map((item, idx) => (
          <g key={item} transform={`translate(24, ${78 + idx * 72})`}>
            <rect width="298" height="56" rx="16" fill="#FFFFFF" stroke={DKAB_COLORS.emerald} strokeWidth="2" />
            <text x="149" y="35" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="19" fontWeight="800">
              {item}
            </text>
          </g>
        ))}
      </g>

      {/* Right card: Toplumsal kazanımlar */}
      <g transform="translate(858, 178)">
        <rect width="346" height="404" rx="28" fill={DKAB_COLORS.skySoft} stroke={DKAB_COLORS.navy} strokeWidth="3.5" />
        <text x="173" y="48" textAnchor="middle" fill={DKAB_COLORS.navy} fontSize="24" fontWeight="900">
          Toplumsal Kazanımlar
        </text>
        {social.map((item, idx) => (
          <g key={item} transform={`translate(24, ${82 + idx * 74})`}>
            <rect width="298" height="56" rx="16" fill="#FFFFFF" stroke={DKAB_COLORS.navy} strokeWidth="2" />
            <text x="149" y="35" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="19" fontWeight="800">
              {item}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** SAHNE 16 — Kontrol Soruları ve Kapanış */
export function Scene16QuizAndClosing(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Doğru cevap A şıkkı, çünkü', fallbackProgress: 0.19 },
    { phrase: 'İkinci soru', fallbackProgress: 0.30 },
    { phrase: 'Doğru cevap B şıkkı', fallbackProgress: 0.43 },
    { phrase: 'Üçüncü soru', fallbackProgress: 0.54 },
    { phrase: 'Doğru cevap A şıkkı, ihtiyaç', fallbackProgress: 0.67 },
    { phrase: 'Unutma, öğrendiğimiz', fallbackProgress: 0.78 },
  ]);

  const questions = [
    {
      num: 1,
      text: 'Namazın insana zaman disiplini kazandırmasının temel nedeni nedir?',
      options: [
        'A) Günün belirli vakitlerinde yerine getirilmesi',
        'B) Yalnızca hafta sonları kılınması',
        'C) İstediğimiz zaman yapılması',
      ],
      correctIndex: 0,
    },
    {
      num: 2,
      text: 'Cemaatle namazın toplumsal faydalarından biri hangisidir?',
      options: [
        'A) İnsanlar arasındaki ayrımları artırması',
        'B) Birlik ve beraberliği güçlendirmesi',
        'C) İnsanların birbirinden uzaklaşması',
      ],
      correctIndex: 1,
    },
    {
      num: 3,
      text: 'Camilerin toplumsal dayanışmaya katkısına hangisi örnektir?',
      options: [
        'A) İhtiyaç sahipleri için yardım toplanması',
        'B) İnsanların birbirini tanımaması',
        'C) Yardımlaşmanın engellenmesi',
      ],
      correctIndex: 0,
    },
  ];

  // Closing screen
  if (stage >= 6) {
    const closeT = easeOutCubic(cueProgress(props, 'Unutma', 0.78, 0.92, 0.9));
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Öğrendiklerini hayatına yansıt!">
        <DkabBackground accent={DKAB_COLORS.emerald} />
        <g transform={`translate(140, ${170 - closeT * 10})`}>
          <rect width="1000" height="380" rx="36" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.emerald} strokeWidth="4" />
          <circle cx="500" cy="96" r="46" fill={DKAB_COLORS.emerald} />
          <text x="500" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="900">
            ✓
          </text>
          <text x="500" y="196" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="42" fontWeight="900">
            Öğrendiklerini hayatına yansıt!
          </text>
          <text x="500" y="254" textAnchor="middle" fill={DKAB_COLORS.subdued} fontSize="22" fontWeight="700">
            Temizliğe dikkat et • Zamanını iyi kullan • Güzel davran • Yardımlaş
          </text>
          <rect x="330" y="294" width="340" height="50" rx="25" fill={DKAB_COLORS.navy} />
          <text x="500" y="326" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
            5. Sınıf • Din Kültürü ve Ahlak Bilgisi
          </text>
        </g>
      </svg>
    );
  }

  const qIdx = Math.min(2, Math.floor(stage / 2));
  const showCorrect = stage % 2 === 1;
  const activeQ = questions[qIdx];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label={`Kontrol Sorusu ${activeQ.num}`}>
      <DkabBackground accent={DKAB_COLORS.emerald} />
      <DkabHeader
        title="Kontrol Soruları"
        subtitle={`Soru ${activeQ.num} / 3`}
        thumbnail={thumbnail}
        accent={DKAB_COLORS.emerald}
      />

      <g transform="translate(120, 148)">
        <rect width="1040" height="476" rx="32" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.navy} strokeWidth="3.5" />
        <rect x="38" y="32" width="176" height="40" rx="16" fill={DKAB_COLORS.navy} />
        <text x="126" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
          SORU {activeQ.num} / 3
        </text>

        <text x="40" y="128" fill={DKAB_COLORS.ink} fontSize="28" fontWeight="900">
          {activeQ.text}
        </text>

        <g transform="translate(40, 174)">
          {activeQ.options.map((opt, idx) => {
            const isCorrect = showCorrect && idx === activeQ.correctIndex;
            return (
              <g key={opt} transform={`translate(0, ${idx * 90})`}>
                <rect
                  width="960"
                  height="72"
                  rx="20"
                  fill={isCorrect ? DKAB_COLORS.greenSoft : '#FFFFFF'}
                  stroke={isCorrect ? DKAB_COLORS.emeraldBright : DKAB_COLORS.creamBorder}
                  strokeWidth={isCorrect ? 4 : 2.5}
                />
                <text
                  x="32"
                  y="45"
                  fill={isCorrect ? '#065F46' : DKAB_COLORS.ink}
                  fontSize="24"
                  fontWeight="800"
                >
                  {opt}
                </text>
                {isCorrect && (
                  <text x="920" y="45" textAnchor="end" fill={DKAB_COLORS.emeraldBright} fontSize="28" fontWeight="900">
                    ✓
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
}
