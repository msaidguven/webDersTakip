'use client';

import React from 'react';
import { cueStage, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  KAFIRUN_COLORS,
  KafirunBackground,
  KafirunHeader,
  TevhitStarEmblem,
  round2,
} from './shared';

/** SAHNE 7 — GÜNLÜK HAYATLA İLİŞKİ: SEN OLSAN NE YAPARDIN? */
export function Scene07DailyLife(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const showResolution = hasReachedCue(props, 'Doğru bildiğimiz temel', 0.52);
  const showMotto = hasReachedCue(props, 'Kararlı ol', 0.84);
  const calmShift = round2(easeOutCubic(Math.min(1, progress * 1.4)));
  const groupSlide = round2(showResolution ? -18 : Math.sin(progress * Math.PI * 2) * 8);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sen Olsan Ne Yapardın?">
      <KafirunBackground idSuffix="s7" />
      <KafirunHeader
        title="Sen Olsan Ne Yapardın?"
        subtitle="Günlük hayatımızda kararlı ve saygılı duruş"
        thumbnail={thumbnail}
      />

      {/* School courtyard frame */}
      <g transform="translate(640, 344)">
        <rect x="-540" y="-204" width="1080" height="408" rx="28" fill="#EEF4FB" stroke={KAFIRUN_COLORS.border} strokeWidth="3" />
        {/* School building facade */}
        <rect x="-500" y="-168" width="1000" height="218" rx="12" fill="#DCE6F3" stroke="#B0C4DE" strokeWidth="2" />
        {/* Windows */}
        {[-430, -310, -190, 90, 210, 330].map((wx) => (
          <rect key={wx} x={wx} y="-132" width="84" height="58" rx="6" fill="#F8FBFF" stroke="#94A3B8" strokeWidth="2" />
        ))}
        {/* Entrance */}
        <rect x="-56" y="-76" width="112" height="126" rx="8" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
        <text y="-98" textAnchor="middle" fill={KAFIRUN_COLORS.navy} fontSize="16" fontWeight="800">
          OKUL BAHÇESİ
        </text>
        {/* Ground */}
        <rect x="-538" y="50" width="1076" height="152" rx="0" fill="#DFECE2" />
        <line x1="-538" y1="50" x2="538" y2="50" stroke="#9EB9A4" strokeWidth="3" />

        {/* Left: Group of two classmates */}
        <g transform={`translate(${round2(-170 + groupSlide)}, 92)`}>
          {/* Student A */}
          <g transform="translate(-44, 0)">
            <circle cx="0" cy="-76" r="18" fill="#E3BC9E" />
            <path d="M-20 -54 Q0 -62 20 -54 L22 10 L-22 10 Z" fill="#64748B" />
            <rect x="-15" y="10" width="11" height="44" rx="5" fill="#334155" />
            <rect x="4" y="10" width="11" height="44" rx="5" fill="#334155" />
          </g>
          {/* Student B */}
          <g transform="translate(30, 0)">
            <circle cx="0" cy="-76" r="18" fill="#D9AE8E" />
            <path d="M-20 -54 Q0 -62 20 -54 L22 10 L-22 10 Z" fill="#475569" />
            <rect x="-15" y="10" width="11" height="44" rx="5" fill="#1E293B" />
            <rect x="4" y="10" width="11" height="44" rx="5" fill="#1E293B" />
          </g>
          {/* Speech bubble */}
          <g transform="translate(-8, -148)">
            <rect x="-152" y="-34" width="304" height="62" rx="18" fill={KAFIRUN_COLORS.surface} stroke={KAFIRUN_COLORS.goldBorder} strokeWidth="2.5" />
            <text y="-7" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="15" fontWeight="700">
              “Grubumuza katılmak istiyorsan
            </text>
            <text y="15" textAnchor="middle" fill={KAFIRUN_COLORS.gold} fontSize="15" fontWeight="800">
              bize uyum sağlamalısın.”
            </text>
          </g>
        </g>

        {/* Right: Main student standing calmly and politely */}
        <g transform={`translate(${round2(190 + (showResolution ? 12 : 0))}, 92)`}>
          <circle cx="0" cy="-76" r="18" fill="#E3BC9E" />
          <path d="M-20 -54 Q0 -62 20 -54 L22 10 L-22 10 Z" fill={KAFIRUN_COLORS.teal} />
          <rect x="-15" y="10" width="11" height="44" rx="5" fill="#1E3A5F" />
          <rect x="4" y="10" width="11" height="44" rx="5" fill="#1E3A5F" />
          {/* Gentle response bubble after pause */}
          {showResolution && (
            <g transform="translate(0, -148)">
              <rect x="-165" y="-34" width="330" height="62" rx="18" fill={KAFIRUN_COLORS.greenSoft} stroke={KAFIRUN_COLORS.greenBorder} strokeWidth="2.5" />
              <text y="-7" textAnchor="middle" fill={KAFIRUN_COLORS.green} fontSize="15" fontWeight="800">
                “Değerlerimden vazgeçemem,
              </text>
              <text y="15" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="15" fontWeight="700">
                ama size saygılıyım.”
              </text>
            </g>
          )}
        </g>

        {/* Subtle divider arc illustrating calm personal boundary */}
        <line
          x1="28"
          y1={round2(-40 + calmShift * 8)}
          x2="28"
          y2="146"
          stroke={showResolution ? KAFIRUN_COLORS.teal : KAFIRUN_COLORS.border}
          strokeWidth="3"
          strokeDasharray="8 8"
        />
      </g>

      {/* Bottom question / takeaway banner */}
      {!showResolution ? (
        <g transform="translate(640, 616)">
          <rect x="-460" y="-44" width="920" height="88" rx="22" fill={KAFIRUN_COLORS.goldSoft} stroke={KAFIRUN_COLORS.goldBorder} strokeWidth="3" />
          <text y="-8" textAnchor="middle" fill={KAFIRUN_COLORS.gold} fontSize="16" fontWeight="800">
            DÜŞÜNME ZAMANI
          </text>
          <text y="24" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="24" fontWeight="900">
            Doğru bildiğin ilkelerinden vazgeçer miydin?
          </text>
        </g>
      ) : (
        <g transform="translate(640, 616)">
          <rect x="-490" y="-44" width="980" height="88" rx="22" fill={KAFIRUN_COLORS.teal} stroke={KAFIRUN_COLORS.navy} strokeWidth="2.5" />
          <text y={showMotto ? 8 : 6} textAnchor="middle" fill="#FFFFFF" fontSize={showMotto ? 25 : 22} fontWeight="900">
            {showMotto
              ? 'Kararlı ol. Saygılı ol. Baskıya boyun eğme, başkasına baskı yapma.'
              : 'İlkelerimizi korurken başkalarının inançlarına da saygılı olmalıyız.'}
          </text>
        </g>
      )}
    </svg>
  );
}

/** SAHNE 8 — ÖĞRENDİKLERİMİZİ ÖZETLEYELİM (6 görsel metafor) */
export function Scene08Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'adını ilk ayetindeki', fallbackProgress: 0.14 },
    { phrase: 'Müşriklerin ibadette', fallbackProgress: 0.28 },
    { phrase: 'Tevhit inancında', fallbackProgress: 0.44 },
    { phrase: 'İbadetin yalnızca', fallbackProgress: 0.56 },
    { phrase: 'Son ayeti ise', fallbackProgress: 0.69 },
    { phrase: 'Özetle:', fallbackProgress: 0.84 },
  ]);

  const items = [
    { title: '6 ayetten oluşur', desc: 'Altı bölümlü sure yapısı', color: KAFIRUN_COLORS.teal, bg: KAFIRUN_COLORS.tealSoft },
    { title: 'Kâfirun adı', desc: 'İlk ayetindeki kelimeden gelir', color: KAFIRUN_COLORS.sky, bg: KAFIRUN_COLORS.skySoft },
    { title: 'Nüzul sebebi', desc: 'İbadette ortaklık teklifi', color: KAFIRUN_COLORS.gold, bg: KAFIRUN_COLORS.goldSoft },
    { title: 'Tevhit inancı', desc: 'Allah’ın birliğinde kararlılık', color: KAFIRUN_COLORS.teal, bg: KAFIRUN_COLORS.tealSoft },
    { title: 'Yalnızca Allah’a', desc: 'İbadette ortaklık reddedilir', color: KAFIRUN_COLORS.navy, bg: KAFIRUN_COLORS.surface },
    { title: 'Son ayet', desc: 'Herkes kendi inancından sorumludur', color: KAFIRUN_COLORS.green, bg: KAFIRUN_COLORS.greenSoft },
  ];

  const revealedCount = thumbnail ? 6 : Math.min(6, stage + 1);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Öğrendiklerimizi Özetleyelim">
      <KafirunBackground idSuffix="s8" />
      <KafirunHeader
        title="Öğrendiklerimizi Özetleyelim"
        subtitle="Altı temel bilgi, altı görsel metafor"
        thumbnail={thumbnail}
      />

      {/* 3x2 visual metaphor grid revealed sequentially in sync with narration */}
      <g transform="translate(106, 134)">
        {items.map((item, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const x = col * 366;
          const y = row * 198;
          const visible = idx < revealedCount;
          if (!visible) return null;

          return (
            <g key={item.title} transform={`translate(${x}, ${y})`}>
              <rect width="336" height="172" rx="22" fill={item.bg} stroke={item.color} strokeWidth="3" />
              {/* Dedicated visual metaphor icon per card */}
              <g transform="translate(64, 86)">
                {idx === 0 && (
                  <g>
                    {[-22, -7, 8, 23].slice(0, 3).map((bx, i) => (
                      <rect key={i} x={bx - 6} y="-20" width="12" height="18" rx="3" fill={item.color} />
                    ))}
                    {[-22, -7, 8, 23].slice(0, 3).map((bx, i) => (
                      <rect key={`b-${i}`} x={bx - 6} y="4" width="12" height="18" rx="3" fill={item.color} fillOpacity="0.65" />
                    ))}
                  </g>
                )}
                {idx === 1 && (
                  <g>
                    <circle r="30" fill="#FFFFFF" stroke={item.color} strokeWidth="2.5" />
                    <text y="8" textAnchor="middle" fill={item.color} fontSize="22" fontWeight="900">
                      K
                    </text>
                  </g>
                )}
                {idx === 2 && (
                  <g>
                    <rect x="-26" y="-22" width="52" height="46" rx="8" fill="#FFFFFF" stroke={item.color} strokeWidth="2.5" />
                    <rect x="-26" y="-22" width="52" height="15" rx="6" fill={item.color} />
                    <text y="14" textAnchor="middle" fill={item.color} fontSize="14" fontWeight="900">
                      1-2
                    </text>
                  </g>
                )}
                {idx === 3 && <TevhitStarEmblem cx={0} cy={0} radius={26} color={item.color} accent={KAFIRUN_COLORS.goldAccent} />}
                {idx === 4 && (
                  <g>
                    <path d="M-24 24 L-24 -6 Q0 -34 24 -6 L24 24 Z" fill="#FFFFFF" stroke={item.color} strokeWidth="2.5" />
                    <circle cx="0" cy="4" r="6" fill={item.color} />
                  </g>
                )}
                {idx === 5 && (
                  <g>
                    <path d="M-22 22 L-6 -20" stroke={item.color} strokeWidth="5" strokeLinecap="round" />
                    <path d="M6 -20 L22 22" stroke={KAFIRUN_COLORS.sky} strokeWidth="5" strokeLinecap="round" />
                    <line x1="0" y1="-22" x2="0" y2="24" stroke={KAFIRUN_COLORS.border} strokeWidth="2" strokeDasharray="4 4" />
                  </g>
                )}
              </g>
              <text x="122" y="76" fill={item.color} fontSize="21" fontWeight="900">
                {item.title}
              </text>
              <foreignObject x="122" y="90" width="196" height="58">
                <div style={{ color: KAFIRUN_COLORS.muted, fontSize: '15px', fontWeight: 600, lineHeight: '1.35' }}>
                  {item.desc}
                </div>
              </foreignObject>
            </g>
          );
        })}
      </g>

      {/* Bottom holistic summary bar */}
      <g transform="translate(640, 616)">
        <rect x="-534" y="-48" width="1068" height="96" rx="24" fill={KAFIRUN_COLORS.teal} />
        <foreignObject x="-500" y="-34" width="1000" height="68">
          <div
            style={{
              color: '#FFFFFF',
              fontSize: '20px',
              fontWeight: 800,
              textAlign: 'center',
              lineHeight: '1.35',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
            }}
          >
            Allah’ın birliğine inanmak, ibadeti yalnızca Allah’a sunmak, inançta kararlı olmak ve farklı inançlara saygı içinde yaşamaktır.
          </div>
        </foreignObject>
      </g>
    </svg>
  );
}

interface QuizQuestion {
  num: number;
  question: string;
  options: { key: 'A' | 'B' | 'C'; text: string }[];
  correctKey: 'A' | 'B' | 'C';
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    num: 1,
    question: 'Kâfirun suresi kaç ayetten oluşur?',
    options: [
      { key: 'A', text: '4' },
      { key: 'B', text: '5' },
      { key: 'C', text: '6' },
    ],
    correctKey: 'C',
    explanation: 'Kâfirun suresi altı ayetten oluşur.',
  },
  {
    num: 2,
    question: 'Kâfirun suresinin temel mesajlarından biri hangisidir?',
    options: [
      { key: 'A', text: 'İbadetin farklı ilahlar arasında paylaşılması.' },
      { key: 'B', text: 'İbadetin yalnızca Allah’a yapılması.' },
      { key: 'C', text: 'Herkesin aynı inancı benimsemesi.' },
    ],
    correctKey: 'B',
    explanation: 'Surenin temel mesajı ibadetin yalnızca Allah’a yapılmasıdır.',
  },
  {
    num: 3,
    question: '“Sizin dininiz size, benim dinim de banadır.” ayeti hangi mesajı vurgular?',
    options: [
      { key: 'A', text: 'İnançların zorla değiştirilmesini.' },
      { key: 'B', text: 'İnsanların inançlarından sorumlu olmasını ve inanç ayrılığını.' },
      { key: 'C', text: 'Farklı düşüncelere sahip insanların birbirinden uzak durmasını.' },
    ],
    correctKey: 'B',
    explanation: 'Bu ayet herkesin kendi inancından sorumlu olduğunu ve inançların karıştırılmamasını vurgular.',
  },
];

/** SAHNE 9 — KONTROL SORULARI VE KAPANIŞ */
export function Scene09QuizAndClosing(props: PreviewSceneProps) {
  const { thumbnail } = props;

  // Accurate cumulative cue stages aligned with narrationSegments + 3.5s thinking pauses
  const { stage } = cueStage(props, [
    { phrase: 'İkinci soru.', fallbackProgress: 0.24 },
    { phrase: 'Üçüncü soru.', fallbackProgress: 0.51 },
    { phrase: 'Kâfirun suresi bize inançta', fallbackProgress: 0.80 },
  ]);

  const ans1 = hasReachedCue(props, 'Doğru cevap C', 0.17);
  const ans2 = hasReachedCue(props, 'Doğru cevap B', 0.43, 1);
  const ans3 = hasReachedCue(props, 'Doğru cevap B', 0.72, 2);

  const isClosing = stage >= 3;
  const qIndex = thumbnail ? 0 : Math.min(2, stage);
  const q = QUIZ_QUESTIONS[qIndex];
  const isRevealed = qIndex === 0 ? ans1 : qIndex === 1 ? ans2 : ans3;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kontrol Soruları ve Kapanış">
      <KafirunBackground idSuffix="s9" />

      {!isClosing ? (
        <g>
          <KafirunHeader
            title={`Kontrol Sorusu ${q.num} / 3`}
            subtitle="Doğru seçeneği belirle, ardından cevabı kontrol et"
            thumbnail={thumbnail}
          />

          <g transform="translate(640, 384)">
            <rect x="-510" y="-232" width="1020" height="464" rx="28" fill={KAFIRUN_COLORS.surface} stroke={KAFIRUN_COLORS.teal} strokeWidth="3.5" />

            {/* Question text */}
            <foreignObject x="-456" y="-194" width="912" height="94">
              <div
                style={{
                  color: KAFIRUN_COLORS.ink,
                  fontSize: '27px',
                  fontWeight: 800,
                  lineHeight: '1.3',
                  display: 'flex',
                  alignItems: 'center',
                  height: '100%',
                }}
              >
                {q.question}
              </div>
            </foreignObject>

            {/* Three options — always opacity 1, fixed size */}
            {q.options.map((opt, idx) => {
              const oy = -76 + idx * 80;
              const isCorrectOpt = isRevealed && opt.key === q.correctKey;
              return (
                <g key={opt.key} transform={`translate(-456, ${oy})`}>
                  <rect
                    width="912"
                    height="64"
                    rx="16"
                    fill={isCorrectOpt ? KAFIRUN_COLORS.greenSoft : '#F8FAFC'}
                    stroke={isCorrectOpt ? KAFIRUN_COLORS.greenBorder : KAFIRUN_COLORS.border}
                    strokeWidth="2.5"
                  />
                  <circle cx="38" cy="32" r="20" fill={isCorrectOpt ? KAFIRUN_COLORS.green : KAFIRUN_COLORS.navy} />
                  <text x="38" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
                    {isCorrectOpt ? '✓' : opt.key}
                  </text>
                  <foreignObject x="76" y="4" width="810" height="56">
                    <div
                      style={{
                        color: isCorrectOpt ? KAFIRUN_COLORS.green : KAFIRUN_COLORS.ink,
                        fontSize: '20px',
                        fontWeight: isCorrectOpt ? 800 : 700,
                        display: 'flex',
                        alignItems: 'center',
                        height: '100%',
                      }}
                    >
                      {opt.text}
                    </div>
                  </foreignObject>
                </g>
              );
            })}

            {/* Answer explanation band appears ONLY after pauseAfterSec + cue */}
            {isRevealed ? (
              <g transform="translate(0, 184)">
                <rect x="-456" y="-28" width="912" height="56" rx="14" fill={KAFIRUN_COLORS.greenSoft} stroke={KAFIRUN_COLORS.greenBorder} strokeWidth="2.5" />
                <text y="7" textAnchor="middle" fill={KAFIRUN_COLORS.green} fontSize="19" fontWeight="800">
                  ✓ Doğru cevap {q.correctKey}: {q.explanation}
                </text>
              </g>
            ) : (
              <g transform="translate(0, 184)">
                <rect x="-240" y="-24" width="480" height="48" rx="14" fill={KAFIRUN_COLORS.goldSoft} stroke={KAFIRUN_COLORS.goldBorder} strokeWidth="2" />
                <text y="6" textAnchor="middle" fill={KAFIRUN_COLORS.gold} fontSize="17" fontWeight="800">
                  Düşünme süresi…
                </text>
              </g>
            )}
          </g>
        </g>
      ) : (
        /* Clean closing screen */
        <g transform="translate(640, 360)">
          <rect x="-480" y="-212" width="960" height="424" rx="34" fill={KAFIRUN_COLORS.surface} stroke={KAFIRUN_COLORS.teal} strokeWidth="4" />
          <TevhitStarEmblem cx={0} cy={-106} radius={44} color={KAFIRUN_COLORS.teal} accent={KAFIRUN_COLORS.goldAccent} />
          <text y="-22" textAnchor="middle" fill={KAFIRUN_COLORS.teal} fontSize="34" fontWeight="900">
            Kâfirun Suresi
          </text>
          <foreignObject x="-420" y="2" width="840" height="86">
            <div
              style={{
                color: KAFIRUN_COLORS.muted,
                fontSize: '21px',
                fontWeight: 700,
                textAlign: 'center',
                lineHeight: '1.45',
              }}
            >
              Kendi değerlerini korurken başkalarının değerlerine de saygı gösterebilirsin.
            </div>
          </foreignObject>
          <rect x="-320" y="108" width="640" height="58" rx="29" fill={KAFIRUN_COLORS.teal} />
          <text y="145" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">
            Ders Takip – Öğren, Anla, Hayatına Kat.
          </text>
        </g>
      )}
    </svg>
  );
}
