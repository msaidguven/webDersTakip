'use client';

import React from 'react';
import { cueStage, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  FONT_FAMILY,
  InfoPill,
  PALETTE,
  SceneBackdrop,
  SceneHeader,
} from './shared';

/** SCENE 16 — Teknolojiyle geçmişi korumak */
export function Scene16TeknolojiyleGecmisiKorumak(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Notre Dame', fallbackProgress: 0.36 },
    { phrase: 'beş ahşap direkli cami', fallbackProgress: 0.72 },
  ]);
  const scanX = 36 + ((sceneTime * 110) % 280);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Teknolojiyle Geçmişi Korumak">
      <SceneBackdrop id="s16" accent={PALETTE.violet} secondary={PALETTE.blue} />
      <SceneHeader eyebrow="Restorasyon & Dijital Belgeleme" title="Teknolojiyle Geçmişi Korumak" accent={PALETTE.violetDark} />

      {/* Card 1: Cacabey Medresesi */}
      <g transform="translate(80, 162)">
        <rect width="352" height="388" rx="24" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth={stage === 0 ? 3 : 2.5} />
        <InfoPill x={22} y={20} w={218} h={36} text="Cacabey Medresesi" fill={PALETTE.amberDark} fontSize={14} />
        <g transform="translate(56, 98)">
          <rect x="0" y="70" width="240" height="106" rx="4" fill="#fde68a" stroke="#78350f" strokeWidth="2.5" />
          <path d="M56,70 C56,16 184,16 184,70" fill="#b45309" />
          <rect x="92" y="96" width="56" height="80" rx="28" fill="#78350f" />
        </g>
        <text x="176" y="320" textAnchor="middle" fill={PALETTE.amberText} fontSize="16" fontWeight="900" fontFamily={FONT_FAMILY}>
          Kırşehir • Restorasyon
        </text>
        <text x="176" y="348" textAnchor="middle" fill={PALETTE.body} fontSize="14" fontWeight="600" fontFamily={FONT_FAMILY}>
          Aslına uygun onarım ile korunur.
        </text>
      </g>

      {/* Card 2: Notre Dame Digital Scan */}
      <g transform="translate(464, 162)">
        <rect width="352" height="388" rx="24" fill={PALETTE.violetSoft} stroke={PALETTE.violet} strokeWidth={stage === 1 ? 3 : 2.5} />
        <InfoPill x={22} y={20} w={236} h={36} text="Notre Dame • 3B Model" fill={PALETTE.violetDark} fontSize={14} />
        <g transform="translate(26, 92)">
          {/* Digital wireframe cathedral */}
          <rect x="34" y="42" width="44" height="136" fill="none" stroke={PALETTE.violet} strokeWidth="2.5" strokeDasharray="6 4" />
          <rect x="222" y="42" width="44" height="136" fill="none" stroke={PALETTE.violet} strokeWidth="2.5" strokeDasharray="6 4" />
          <rect x="78" y="86" width="144" height="92" fill="#ede9fe" stroke={PALETTE.violetDark} strokeWidth="2.5" />
          <circle cx="150" cy="120" r="24" fill="none" stroke={PALETTE.violetDark} strokeWidth="2.5" />
          <line x1="150" y1="18" x2="150" y2="86" stroke={PALETTE.violetDark} strokeWidth="3" />
          {/* Active scanning beam */}
          <line x1={scanX} y1="16" x2={scanX} y2="188" stroke="#06b6d4" strokeWidth="4" />
        </g>
        <text x="176" y="320" textAnchor="middle" fill={PALETTE.violetDark} fontSize="16" fontWeight="900" fontFamily={FONT_FAMILY}>
          Önce dijital belgele
        </text>
        <text x="176" y="348" textAnchor="middle" fill={PALETTE.body} fontSize="14" fontWeight="600" fontFamily={FONT_FAMILY}>
          Sonra bu bilgilerden yararlanarak onar.
        </text>
      </g>

      {/* Card 3: Five Wooden Hypostyle Mosques */}
      <g transform="translate(848, 162)">
        <rect width="352" height="388" rx="24" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={stage === 2 ? 3 : 2.5} />
        <InfoPill x={22} y={20} w={254} h={36} text="Beş Ahşap Direkli Cami" fill={PALETTE.emeraldDark} fontSize={14} />
        <g transform="translate(46, 102)">
          {/* Timber ceiling */}
          <rect x="0" y="10" width="260" height="28" rx="4" fill="#78350f" />
          {/* Five wooden columns */}
          {[24, 76, 128, 180, 232].map((cx) => (
            <g key={cx}>
              <rect x={cx - 8} y="38" width="16" height="128" fill="#b45309" stroke="#451a03" strokeWidth="2" />
              <rect x={cx - 14} y="38" width="28" height="12" rx="3" fill="#92400e" />
            </g>
          ))}
          <rect x="-8" y="166" width="276" height="14" rx="4" fill="#44403c" />
        </g>
        <text x="176" y="320" textAnchor="middle" fill={PALETTE.emeraldText} fontSize="16" fontWeight="900" fontFamily={FONT_FAMILY}>
          Selçuklu & Osmanlı Mirası
        </text>
        <text x="176" y="348" textAnchor="middle" fill={PALETTE.body} fontSize="14" fontWeight="600" fontFamily={FONT_FAMILY}>
          UNESCO Dünya Mirası Listesi’nde.
        </text>
      </g>

      {/* Principle strip */}
      <g transform="translate(80, 580)">
        <rect width="1120" height="78" rx="22" fill={PALETTE.navy} />
        <text x="560" y="48" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
          Önce dijital olarak belgele, sonra gerektiğinde bu bilgilerden yararlanarak onar.
        </text>
      </g>
    </svg>
  );
}

/** SCENE 17 — Sen de mirasın koruyucususun */
export function Scene17SenDeMirasinKoruyucususun(props: PreviewSceneProps) {
  const showCards = hasReachedCue(props, 'Kendi şehrindeki', 0.55);

  const cards = [
    {
      num: '1',
      title: 'Şehrimdeki tarihî mekân',
      hint: 'İnsanların geçmişte yaşadığı ve iz bıraktığı bir alan düşün.',
      color: PALETTE.emeraldDark,
      soft: PALETTE.emeraldSoft,
      border: PALETTE.emerald,
    },
    {
      num: '2',
      title: 'Şehrimdeki tarihî nesne veya eser',
      hint: 'Korunan bir yapı ya da müzedeki taşınabilir bir eşya seç.',
      color: PALETTE.blueDark,
      soft: PALETTE.blueSoft,
      border: PALETTE.blue,
    },
    {
      num: '3',
      title: 'Şehrimde yaşatılan gelenek',
      hint: 'Yemek, halk oyunu, el sanatı veya bayram geleneği düşün.',
      color: PALETTE.amberDark,
      soft: PALETTE.amberSoft,
      border: PALETTE.amber,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sen de Mirasın Koruyucususun">
      <SceneBackdrop id="s17" accent={PALETTE.amberDark} secondary={PALETTE.navy} />
      <SceneHeader eyebrow="Sıra Sende" title="Sen de Mirasın Koruyucususun" accent={PALETTE.amberDark} />

      {/* Top prompt */}
      <g transform="translate(80, 154)">
        <rect width="1120" height="92" rx="22" fill={PALETTE.navy} />
        <text x="560" y="54" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
          Yaşadığın şehirde hangi yapılar, eşyalar veya gelenekler gelecekte de yaşatılmalı?
        </text>
      </g>

      {/* Three city discovery cards (all opacity: 1) */}
      <g transform="translate(80, 286)">
        {cards.map((c, idx) => (
          <g key={c.num} transform={`translate(${idx * 380}, 0)`} opacity={1}>
            <rect width="360" height="278" rx="26" fill={c.soft} stroke={c.border} strokeWidth={showCards ? 3 : 2.5} />
            <circle cx="48" cy="52" r="22" fill={c.color} />
            <text x="48" y="60" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
              {c.num}
            </text>
            <foreignObject x="28" y="96" width="304" height="78">
              <div style={{ color: c.color, fontSize: '21px', fontWeight: 900, lineHeight: 1.25, fontFamily: FONT_FAMILY }}>
                {c.title}
              </div>
            </foreignObject>
            <foreignObject x="28" y="176" width="304" height="82">
              <div style={{ color: PALETTE.body, fontSize: '16px', fontWeight: 600, lineHeight: 1.4, fontFamily: FONT_FAMILY }}>
                {c.hint}
              </div>
            </foreignObject>
          </g>
        ))}
      </g>

      <g transform="translate(80, 594)">
        <rect width="1120" height="66" rx="18" fill={PALETTE.card} stroke={PALETTE.border} strokeWidth="2" />
        <text x="560" y="40" textAnchor="middle" fill={PALETTE.ink} fontSize="18" fontWeight="800" fontFamily={FONT_FAMILY}>
          Her şehrin kendine özgü, korunmayı bekleyen değerli bir ortak mirası vardır.
        </text>
      </g>
    </svg>
  );
}

/** SCENE 18 — Öğrendiklerimizi paylaşalım: 3 bölümlü mini poster */
export function Scene18OgrendiklerimiziPaylasalim(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'neden önemli', fallbackProgress: 0.48 },
    { phrase: 'paylaşılırsa geleceğe', fallbackProgress: 0.72 },
  ]);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Öğrendiklerimizi Paylaşalım">
      <SceneBackdrop id="s18" accent={PALETTE.emeraldDark} secondary={PALETTE.amber} />
      <SceneHeader eyebrow="Ürün ve Paylaşım" title="Öğrendiklerimizi Paylaşalım" accent={PALETTE.emeraldDark} />

      {/* Mini poster board */}
      <g transform="translate(80, 158)">
        <rect width="740" height="492" rx="28" fill="#ffffff" stroke={PALETTE.emeraldDark} strokeWidth="3.5" />
        <rect x="0" y="0" width="740" height="66" rx="24" fill={PALETTE.emeraldDark} />
        <text x="370" y="42" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          ORTAK MİRAS MİNİ POSTERİ
        </text>

        {/* Section 1 */}
        <g transform="translate(36, 94)">
          <rect width="668" height="106" rx="18" fill={PALETTE.blueSoft} stroke={PALETTE.blue} strokeWidth="2.5" />
          <InfoPill x={20} y={18} w={278} h={34} text="1. Şehrimdeki ortak miras" fill={PALETTE.blueDark} fontSize={14} />
          <text x="20" y="80" fill={PALETTE.ink} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
            Bir tarihî yapı, nesne veya yaşayan geleneğin adını ve görselini ekle.
          </text>
        </g>

        {/* Section 2 */}
        <g transform="translate(36, 224)">
          <rect width="668" height="106" rx="18" fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth="2.5" />
          <InfoPill x={20} y={18} w={218} h={34} text="2. Neden önemli?" fill={PALETTE.amberDark} fontSize={14} />
          <text x="20" y="80" fill={PALETTE.ink} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
            Geçmişten ne anlattığını ve toplum için değerini kısaca yaz.
          </text>
        </g>

        {/* Section 3 */}
        <g transform="translate(36, 354)">
          <rect width="668" height="106" rx="18" fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth="2.5" />
          <InfoPill x={20} y={18} w={248} h={34} text="3. Nasıl koruyabiliriz?" fill={PALETTE.emeraldDark} fontSize={14} />
          <text x="20" y="80" fill={PALETTE.ink} fontSize="16" fontWeight="700" fontFamily={FONT_FAMILY}>
            Çevreyi temiz tutmak, zarar vermemek ve arkadaşlara anlatmak.
          </text>
        </g>
      </g>

      {/* Right side: Sharing with classmates */}
      <g transform="translate(860, 158)">
        <rect
          width="340"
          height="492"
          rx="28"
          fill={stage >= 2 ? PALETTE.blueSoft : PALETTE.card}
          stroke={PALETTE.navy}
          strokeWidth="2.5"
        />
        <InfoPill x={28} y={24} w={196} h={38} text="SINIFTA PAYLAŞ" fill={PALETTE.navy} fontSize={15} />
        {/* Stylized student presenting */}
        <g transform="translate(170, 180)">
          <circle cx="0" cy="-42" r="24" fill={PALETTE.navy} />
          <rect x="-24" y="-12" width="48" height="72" rx="16" fill={PALETTE.blue} />
          {/* Two classmates listening */}
          <circle cx="-86" cy="54" r="18" fill={PALETTE.amberDark} />
          <circle cx="86" cy="54" r="18" fill={PALETTE.emeraldDark} />
        </g>
        <foreignObject x="28" y="308" width="284" height="148">
          <div style={{ color: PALETTE.ink, fontSize: '18px', fontWeight: 800, lineHeight: 1.45, textAlign: 'center', fontFamily: FONT_FAMILY }}>
            Ortak miras ancak tanınır, korunur ve paylaşılırsa geleceğe taşınabilir.
          </div>
        </foreignObject>
      </g>
    </svg>
  );
}

/** SCENE 19 — Büyük tekrar: 6 kavram kartı */
export function Scene19BuyukTekrar(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'tarihî eser', fallbackProgress: 0.2 },
    { phrase: 'tarihî nesne', fallbackProgress: 0.36 },
    { phrase: 'Somut miras', fallbackProgress: 0.54 },
    { phrase: 'somut olmayan miras', fallbackProgress: 0.72 },
    { phrase: 'korumak ve paylaşmak', fallbackProgress: 0.86 },
  ]);

  const cards = [
    { title: 'Tarihî Mekân', text: 'Geçmişte yaşanan alanlar', color: PALETTE.emeraldDark, soft: PALETTE.emeraldSoft, border: PALETTE.emerald },
    { title: 'Tarihî Eser', text: 'Taşınamayan tarihî yapılar', color: PALETTE.navy, soft: PALETTE.blueSoft, border: PALETTE.blue },
    { title: 'Tarihî Nesne', text: 'Taşınabilen tarihî eşyalar', color: PALETTE.amberDark, soft: PALETTE.amberSoft, border: PALETTE.amber },
    { title: 'Somut Miras', text: 'Dokunulan yapılar ve anıtlar', color: PALETTE.blueDark, soft: PALETTE.blueSoft, border: PALETTE.blue },
    { title: 'Somut Olmayan Miras', text: 'Gelenekler, oyunlar, kültür', color: PALETTE.violetDark, soft: PALETTE.violetSoft, border: PALETTE.violet },
    { title: 'Koruma & Paylaşım', text: 'Gelecek kuşaklara taşımak', color: PALETTE.emeraldDark, soft: PALETTE.emeraldSoft, border: PALETTE.emerald },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Büyük Tekrar">
      <SceneBackdrop id="s19" accent={PALETTE.navy} secondary={PALETTE.emerald} />
      <SceneHeader eyebrow="Özet" title="Büyük Tekrar" accent={PALETTE.navy} />

      <g transform="translate(80, 178)">
        {cards.map((card, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          return (
            <g key={card.title} transform={`translate(${col * 380}, ${row * 224})`} opacity={1}>
              <rect
                width="360"
                height="194"
                rx="24"
                fill={card.soft}
                stroke={card.border}
                strokeWidth={stage === i ? 3 : 2.5}
              />
              <circle cx="44" cy="48" r="20" fill={card.color} />
              <text x="44" y="55" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="900" fontFamily={FONT_FAMILY}>
                {i + 1}
              </text>
              <text x="28" y="114" fill={card.color} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
                {card.title}
              </text>
              <text x="28" y="150" fill={PALETTE.body} fontSize="17" fontWeight="700" fontFamily={FONT_FAMILY}>
                {card.text}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** SCENE 20 — Kendini dene: 3 kontrol sorusu */
export function Scene20KendiniDene(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'İkinci soru', fallbackProgress: 0.36 },
    { phrase: 'Üçüncü soru', fallbackProgress: 0.7 },
  ]);

  const reveal1 = hasReachedCue(props, 'Doğru cevap B', 0.22);
  const reveal2 = hasReachedCue(props, 'Doğru cevap A', 0.56);
  const reveal3 = hasReachedCue(props, 'Doğru cevap C', 0.86);

  const questions = [
    {
      num: 'SORU 1 / 3',
      text: 'Müzede sergilenen ve taşınabilen eski bir para hangi tarihî varlık türüdür?',
      options: ['A) Tarihî mekân', 'B) Tarihî nesne', 'C) Tarihî yapı'],
      correctIndex: 1,
      revealed: reveal1,
      explanation: 'Doğru cevap B: Taşınabilen tarihî eşyalar tarihî nesnedir.',
    },
    {
      num: 'SORU 2 / 3',
      text: 'Misafire çay ikram etme geleneği hangi miras türüne örnektir?',
      options: ['A) Somut olmayan kültürel miras', 'B) Tarihî nesne', 'C) Tarihî mekân'],
      correctIndex: 0,
      revealed: reveal2,
      explanation: 'Doğru cevap A: Misafirperverlik geleneği yaşayan (somut olmayan) mirastır.',
    },
    {
      num: 'SORU 3 / 3',
      text: 'Tarihî bir yapının dijital kopyasının oluşturulmasının temel amaçlarından biri nedir?',
      options: [
        'A) Yapıyı değiştirmek',
        'B) Yapıyı daha yeni göstermek',
        'C) Yapının özelliklerini belgeleyerek korunmasına yardımcı olmak',
      ],
      correctIndex: 2,
      revealed: reveal3,
      explanation: 'Doğru cevap C: Dijital modeller yapıyı belgeler ve restorasyona rehberlik eder.',
    },
  ];

  const q = questions[Math.min(stage, questions.length - 1)];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kendini Dene">
      <SceneBackdrop id="s20" accent={PALETTE.navy} secondary={PALETTE.emerald} />
      <SceneHeader eyebrow="Değerlendirme" title="Kendini Dene" accent={PALETTE.navy} />

      <g transform="translate(80, 160)">
        <rect width="1120" height="476" rx="28" fill={PALETTE.card} stroke={PALETTE.navy} strokeWidth="3" />
        <InfoPill x={34} y={28} w={164} h={38} text={q.num} fill={PALETTE.navy} fontSize={14} />

        <foreignObject x="34" y="84" width="1052" height="92">
          <div style={{ color: PALETTE.ink, fontSize: '26px', fontWeight: 900, lineHeight: 1.3, fontFamily: FONT_FAMILY }}>
            {q.text}
          </div>
        </foreignObject>

        {/* Options */}
        {q.options.map((opt, idx) => {
          const isCorrect = idx === q.correctIndex;
          const highlight = q.revealed && isCorrect;
          return (
            <g key={opt} transform={`translate(34, ${192 + idx * 72})`}>
              <rect
                width="1052"
                height="56"
                rx="16"
                fill={highlight ? PALETTE.emeraldSoft : '#f1f5f9'}
                stroke={highlight ? PALETTE.emeraldDark : PALETTE.borderSoft}
                strokeWidth={highlight ? 3.5 : 2}
              />
              <text
                x="24"
                y="36"
                fill={highlight ? PALETTE.emeraldText : PALETTE.ink}
                fontSize="19"
                fontWeight={highlight ? 900 : 700}
                fontFamily={FONT_FAMILY}
              >
                {highlight ? `✓  ${opt}` : opt}
              </text>
            </g>
          );
        })}

        {/* Answer explanation bar */}
        {q.revealed && (
          <g transform="translate(34, 412)">
            <rect width="1052" height="44" rx="14" fill={PALETTE.emeraldDark} />
            <text x="526" y="29" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800" fontFamily={FONT_FAMILY}>
              {q.explanation}
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}
