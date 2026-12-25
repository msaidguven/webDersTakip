'use client';

import React from 'react';
import { cueProgress, cueStage, easeInOutCubic, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ARABIC_FONT_STACK,
  KAFIRUN_COLORS,
  KafirunBackground,
  KafirunHeader,
  LATIN_FONT_STACK,
  TevhitStarEmblem,
  round2,
} from './shared';

interface AyahItem {
  num: number;
  arabic: string;
  reading: string;
  meaning: string;
}

const KAFIRUN_AYAHS: AyahItem[] = [
  {
    num: 1,
    arabic: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ',
    reading: 'Kul yâ eyyühel kâfirûn.',
    meaning: 'De ki: Ey kâfirler!',
  },
  {
    num: 2,
    arabic: 'لَا أَعْبُدُ مَا تَعْبُدُونَ',
    reading: 'Lâ a’büdü mâ ta’büdûn.',
    meaning: 'Ben sizin kulluk ettiklerinize kulluk etmem.',
  },
  {
    num: 3,
    arabic: 'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ',
    reading: 'Velâ entüm âbidûne mâ a’büd.',
    meaning: 'Siz de benim kulluk ettiğime kulluk edecek değilsiniz.',
  },
  {
    num: 4,
    arabic: 'وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ',
    reading: 'Velâ ene âbidümmâ abettüm.',
    meaning: 'Ben sizin kulluk ettiklerinize kulluk edecek değilim.',
  },
  {
    num: 5,
    arabic: 'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ',
    reading: 'Velâ entüm âbidûne mâ a’büd.',
    meaning: 'Siz de benim kulluk ettiğime kulluk edecek değilsiniz.',
  },
  {
    num: 6,
    arabic: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
    reading: 'Leküm dînüküm veliye dîn.',
    meaning: 'Sizin dininiz size, benim dinim de banadır.',
  },
];

/** SAHNE 4 — KÂFİRUN SURESİ'NİN OKUNUŞU VE ANLAMI (6 Ayet tek tek) */
export function Scene04KafirunRecitation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Birinci ayet', fallbackProgress: 0.12 },
    { phrase: 'İkinci ayet', fallbackProgress: 0.24 },
    { phrase: 'Üçüncü ayet', fallbackProgress: 0.37 },
    { phrase: 'Dördüncü ayet', fallbackProgress: 0.50 },
    { phrase: 'Beşinci ayet', fallbackProgress: 0.63 },
    { phrase: 'Altıncı ayet', fallbackProgress: 0.76 },
    { phrase: 'Böylece Kâfirun', fallbackProgress: 0.89 },
  ]);

  const showCompleteMandala = stage >= 7;
  const activeAyahIdx = thumbnail ? 0 : Math.min(5, Math.max(0, stage - 1));
  const currentAyah = KAFIRUN_AYAHS[activeAyahIdx];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kâfirun Suresi Okunuşu">
      <KafirunBackground idSuffix="s4" warm />
      <KafirunHeader
        title="Kâfirun Suresi’nin Okunuşu"
        subtitle="Arapça metin, Latin harfli okunuş ve Türkçe meal"
        thumbnail={thumbnail}
      />

      {!showCompleteMandala ? (
        <g>
          {/* Main calm single-ayah card — NO spinning/breaking/decorative distortions on Arabic */}
          <g transform="translate(640, 362)">
            <rect
              x="-520"
              y="-198"
              width="1040"
              height="396"
              rx="30"
              fill={KAFIRUN_COLORS.surface}
              fillOpacity="0.98"
              stroke={KAFIRUN_COLORS.teal}
              strokeWidth="3.5"
            />
            {/* Subtle top corner framing */}
            <rect x="-496" y="-174" width="992" height="348" rx="22" fill="none" stroke={KAFIRUN_COLORS.creamBorder} strokeWidth="1.5" />

            {/* Ayah number pill */}
            <rect x="-92" y="-160" width="184" height="40" rx="20" fill={KAFIRUN_COLORS.teal} />
            <text y="-134" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">
              {stage === 0 && !thumbnail ? 'HAZIRLIK' : `${currentAyah.num}. AYET`}
            </text>

            {/* Arabic RTL text inside foreignObject for rock-solid ligatures and harakat */}
            <foreignObject x="-470" y="-100" width="940" height="128">
              <div
                dir="rtl"
                lang="ar"
                style={{
                  fontFamily: ARABIC_FONT_STACK,
                  fontSize: '58px',
                  fontWeight: 700,
                  color: KAFIRUN_COLORS.ink,
                  textAlign: 'center',
                  lineHeight: '1.6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                }}
              >
                {stage === 0 && !thumbnail ? 'سُورَةُ الْكَافِرُونَ' : currentAyah.arabic}
              </div>
            </foreignObject>

            {/* Soft divider */}
            <line x1="-220" y1="32" x2="220" y2="32" stroke={KAFIRUN_COLORS.creamBorder} strokeWidth="2" />

            {/* Latin transliteration */}
            <text y="76" textAnchor="middle" fill={KAFIRUN_COLORS.sky} fontSize="14" fontWeight="800" letterSpacing="1">
              OKUNUŞ
            </text>
            <text y="108" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="28" fontWeight="800">
              {stage === 0 && !thumbnail ? 'Kâfirun Suresi (6 Ayet)' : currentAyah.reading}
            </text>

            {/* Turkish meal */}
            <foreignObject x="-450" y="122" width="900" height="58">
              <div
                style={{
                  fontFamily: LATIN_FONT_STACK,
                  fontSize: '21px',
                  fontWeight: 700,
                  color: KAFIRUN_COLORS.teal,
                  textAlign: 'center',
                  lineHeight: '1.35',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                }}
              >
                {stage === 0 && !thumbnail
                  ? 'Altı ayeti sırasıyla ve anlamlarıyla birlikte takip edelim.'
                  : `Anlamı: ${currentAyah.meaning}`}
              </div>
            </foreignObject>
          </g>

          {/* Bottom 6-ayah progress bar */}
          <g transform="translate(640, 622)">
            {KAFIRUN_AYAHS.map((a, i) => {
              const x = (i - 2.5) * 148;
              const isCurrent = stage > 0 && i === activeAyahIdx;
              const isDone = stage > 0 && i < activeAyahIdx;
              return (
                <g key={a.num} transform={`translate(${x}, 0)`}>
                  <rect
                    x="-62"
                    y="-22"
                    width="124"
                    height="44"
                    rx="14"
                    fill={isCurrent ? KAFIRUN_COLORS.teal : isDone ? KAFIRUN_COLORS.tealSoft : KAFIRUN_COLORS.surface}
                    stroke={isCurrent || isDone ? KAFIRUN_COLORS.teal : KAFIRUN_COLORS.border}
                    strokeWidth="2.5"
                  />
                  <text
                    y="6"
                    textAnchor="middle"
                    fill={isCurrent ? '#FFFFFF' : isDone ? KAFIRUN_COLORS.teal : KAFIRUN_COLORS.muted}
                    fontSize="16"
                    fontWeight="800"
                  >
                    {a.num}. Ayet
                  </text>
                </g>
              );
            })}
          </g>
        </g>
      ) : (
        /* Complete 6-part Surah composition after all 6 ayahs are recited */
        <g transform="translate(640, 392)">
          <circle r="214" fill={KAFIRUN_COLORS.surface} stroke={KAFIRUN_COLORS.teal} strokeWidth="3.5" />
          <TevhitStarEmblem cx={0} cy={0} radius={62} color={KAFIRUN_COLORS.teal} accent={KAFIRUN_COLORS.goldAccent} />
          <text y="-2" textAnchor="middle" fill={KAFIRUN_COLORS.ink} fontSize="20" fontWeight="900">
            6
          </text>
          <text y="18" textAnchor="middle" fill={KAFIRUN_COLORS.teal} fontSize="13" fontWeight="800">
            AYET
          </text>
          {KAFIRUN_AYAHS.map((a, idx) => {
            const angle = ((idx * 60 - 90) * Math.PI) / 180;
            const bx = round2(Math.cos(angle) * 148);
            const by = round2(Math.sin(angle) * 148);
            return (
              <g key={a.num} transform={`translate(${bx}, ${by})`}>
                <circle r="34" fill={KAFIRUN_COLORS.tealSoft} stroke={KAFIRUN_COLORS.teal} strokeWidth="2.5" />
                <text y="7" textAnchor="middle" fill={KAFIRUN_COLORS.teal} fontSize="22" fontWeight="900">
                  {a.num}
                </text>
              </g>
            );
          })}
          <g transform="translate(0, 250)">
            <rect x="-320" y="-26" width="640" height="52" rx="18" fill={KAFIRUN_COLORS.teal} />
            <text y="7" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
              Kâfirun Suresi • 6 Ayet Tamamlandı
            </text>
          </g>
        </g>
      )}
    </svg>
  );
}

/** SAHNE 5 — SURENİN TEMEL MESAJI: İNANÇTA KARARLILIK */
export function Scene05FirmnessInFaith(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const lineMove = easeInOutCubic(cueProgress(props, 'ortaklık kuramayacağını', 0.12, 0.56, 1.1));
  const showCalmNote = hasReachedCue(props, 'Bu kararlı duruş', 0.66);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="İnançta Kararlılık">
      <KafirunBackground idSuffix="s5" />
      <KafirunHeader
        title="İnançta Kararlılık"
        subtitle="Tevhit inancında taviz verilmez"
        thumbnail={thumbnail}
      />

      {/* Left Domain: Tevhit */}
      <g transform="translate(290, 355)">
        <rect x="-195" y="-145" width="390" height="290" rx="26" fill={KAFIRUN_COLORS.tealSoft} stroke={KAFIRUN_COLORS.teal} strokeWidth="3.5" />
        <TevhitStarEmblem cx={0} cy={-26} radius={58} rotationDeg={round2(progress * 20)} />
        <text y="74" textAnchor="middle" fill={KAFIRUN_COLORS.teal} fontSize="26" fontWeight="900">
          TEVHİT İNANCI
        </text>
        <text y="106" textAnchor="middle" fill={KAFIRUN_COLORS.muted} fontSize="16" fontWeight="600">
          İbadet yalnızca Allah’a yapılır
        </text>
      </g>

      {/* Right Domain: Different belief */}
      <g transform="translate(990, 355)">
        <rect x="-195" y="-145" width="390" height="290" rx="26" fill={KAFIRUN_COLORS.cream} stroke={KAFIRUN_COLORS.stoneDark} strokeWidth="3" />
        <g transform="translate(0, -24)">
          <circle r="54" fill="#EAE2D3" stroke={KAFIRUN_COLORS.stoneDark} strokeWidth="2.5" strokeDasharray="8 6" />
          <circle r="22" fill="#CFC1A9" />
          <path d="M-30 22 L30 -22" stroke={KAFIRUN_COLORS.stoneDark} strokeWidth="3" opacity="0.55" />
        </g>
        <text y="74" textAnchor="middle" fill={KAFIRUN_COLORS.stoneDark} fontSize="24" fontWeight="800">
          FARKLI İNANÇ ANLAYIŞI
        </text>
        <text y="106" textAnchor="middle" fill={KAFIRUN_COLORS.muted} fontSize="16" fontWeight="600">
          İbadette ortaklık kurulamaz
        </text>
      </g>

      {/* Gentle halted boundary line in the center */}
      <g transform="translate(640, 355)">
        <line x1="-130" y1="0" x2={round2(-130 + 102 * lineMove)} y2="0" stroke={KAFIRUN_COLORS.goldAccent} strokeWidth="6" strokeLinecap="round" />
        <line x1={round2(130 - 102 * lineMove)} y1="0" x2="130" y2="0" stroke={KAFIRUN_COLORS.goldAccent} strokeWidth="6" strokeLinecap="round" />
        {/* Calm vertical divider representing clear boundary without hostility */}
        <line x1="0" y1="-126" x2="0" y2="126" stroke={KAFIRUN_COLORS.teal} strokeWidth="4" strokeDasharray="10 8" />
        <circle r="24" fill={KAFIRUN_COLORS.surface} stroke={KAFIRUN_COLORS.teal} strokeWidth="3" />
        <rect x="-8" y="-10" width="5" height="20" rx="2" fill={KAFIRUN_COLORS.teal} />
        <rect x="3" y="-10" width="5" height="20" rx="2" fill={KAFIRUN_COLORS.teal} />
      </g>

      {/* Main message banner */}
      <g transform="translate(640, 578)">
        <rect
          x="-430"
          y="-46"
          width="860"
          height="92"
          rx="24"
          fill={showCalmNote ? KAFIRUN_COLORS.surface : KAFIRUN_COLORS.teal}
          stroke={KAFIRUN_COLORS.teal}
          strokeWidth="3"
        />
        <text
          y={showCalmNote ? -8 : 8}
          textAnchor="middle"
          fill={showCalmNote ? KAFIRUN_COLORS.teal : '#FFFFFF'}
          fontSize="26"
          fontWeight="900"
        >
          İbadet yalnızca Allah’a yapılır.
        </text>
        {showCalmNote && (
          <text y="24" textAnchor="middle" fill={KAFIRUN_COLORS.muted} fontSize="18" fontWeight="700">
            İnançta kararlılık, kavga ya da düşmanlık değil; kendi inancına sahip çıkmaktır.
          </text>
        )}
      </g>
    </svg>
  );
}

/** SAHNE 6 — SON AYET: HERKES KENDİ İNANCINDAN SORUMLUDUR */
export function Scene06LastAyahAndRespect(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Herkes kendi inancından', fallbackProgress: 0.30 },
    { phrase: 'Karşılıklı saygı', fallbackProgress: 0.50 },
    { phrase: 'Baskı ve dayatmadan', fallbackProgress: 0.64 },
    { phrase: 'birlikte barış içinde', fallbackProgress: 0.88 },
  ]);

  const valueItems = [
    { label: 'İnançta sorumluluk', sub: 'Herkes kendi inancından sorumludur.', color: KAFIRUN_COLORS.teal, bg: KAFIRUN_COLORS.tealSoft },
    { label: 'Karşılıklı saygı', sub: 'Farklılık kötü davranma sebebi değildir.', color: KAFIRUN_COLORS.sky, bg: KAFIRUN_COLORS.skySoft },
    { label: 'Baskı ve dayatmadan uzak durmak', sub: 'Saygı, bütün inançları aynı görmek değildir.', color: KAFIRUN_COLORS.gold, bg: KAFIRUN_COLORS.goldSoft },
    { label: 'Birlikte barış içinde yaşamak', sub: 'Toplumsal huzur saygıyla korunur.', color: KAFIRUN_COLORS.green, bg: KAFIRUN_COLORS.greenSoft },
  ];

  const activeIdx = Math.min(3, Math.max(0, stage - 1));
  const showValues = stage >= 1 || Boolean(thumbnail);
  const currentValue = valueItems[thumbnail ? 0 : activeIdx];
  const walkOffset = round2(Math.sin(progress * Math.PI * 2) * 14);
  const fadeIn = easeOutCubic(cueProgress(props, 'Herkes kendi inancından', 0.28, 0.42, 0.6));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Son Ayet: Sorumluluk ve Saygı">
      <KafirunBackground idSuffix="s6" />
      <KafirunHeader
        title="Son Ayet: Sorumluluk ve Saygı"
        subtitle="İnançta kararlılık ile toplumsal saygı arasındaki denge"
        thumbnail={thumbnail}
      />

      {/* Ayah 6 hero card at top */}
      <g transform="translate(640, 186)">
        <rect x="-490" y="-76" width="980" height="152" rx="24" fill={KAFIRUN_COLORS.surface} stroke={KAFIRUN_COLORS.teal} strokeWidth="3" />
        <foreignObject x="-450" y="-62" width="900" height="72">
          <div
            dir="rtl"
            lang="ar"
            style={{
              fontFamily: ARABIC_FONT_STACK,
              fontSize: '42px',
              fontWeight: 700,
              color: KAFIRUN_COLORS.ink,
              textAlign: 'center',
              lineHeight: '1.4',
            }}
          >
            لَكُمْ دِينُكُمْ وَلِيَ دِينِ
          </div>
        </foreignObject>
        <text y="50" textAnchor="middle" fill={KAFIRUN_COLORS.teal} fontSize="22" fontWeight="800">
          “Sizin dininiz size, benim dinim de banadır.”
        </text>
      </g>

      {/* Modern peaceful neighborhood park scene (no stereotypical religious outfits) */}
      <g transform="translate(640, 444)">
        <rect x="-540" y="-128" width="1080" height="218" rx="26" fill="#E8F2F9" stroke={KAFIRUN_COLORS.border} strokeWidth="2.5" />
        {/* Distant clean buildings */}
        <g fill="#CBD9E9" stroke="#9BB0C9" strokeWidth="1.5">
          <rect x="-490" y="-92" width="74" height="114" rx="4" />
          <rect x="-406" y="-68" width="60" height="90" rx="4" />
          <rect x="330" y="-76" width="68" height="98" rx="4" />
          <rect x="408" y="-98" width="84" height="120" rx="4" />
        </g>
        {/* Park path and lawn */}
        <rect x="-538" y="22" width="1076" height="66" rx="0" fill="#CFE8D5" />
        <rect x="-538" y="42" width="1076" height="30" fill="#E9E2D4" />
        {/* Soft trees */}
        {[-290, -10, 260].map((tx, idx) => (
          <g key={tx} transform={`translate(${tx}, 22)`}>
            <rect x="-5" y="-34" width="10" height="34" fill="#8C6D46" />
            <circle cx="0" cy="-48" r={idx === 1 ? 30 : 25} fill="#6BB38E" />
          </g>
        ))}
        {/* Simplified respectful people standing / helping / walking */}
        {[
          { x: -185 + walkOffset * 0.6, shirt: '#3B82F6', label: 'Komşu' },
          { x: -135 + walkOffset * 0.6, shirt: '#0F766E', label: '' },
          { x: 115 - walkOffset * 0.5, shirt: '#D97706', label: 'Öğrenci' },
          { x: 165 - walkOffset * 0.5, shirt: '#6366F1', label: '' },
        ].map((p, i) => (
          <g key={i} transform={`translate(${round2(p.x)}, 42)`}>
            <circle cx="0" cy="-58" r="11" fill="#E2B89B" />
            <path d="M-12 -44 Q0 -48 12 -44 L14 -14 L-14 -14 Z" fill={p.shirt} />
            <rect x="-9" y="-14" width="6" height="22" rx="3" fill="#334155" />
            <rect x="3" y="-14" width="6" height="22" rx="3" fill="#334155" />
          </g>
        ))}
        {/* Subtle park bench */}
        <g transform="translate(10, 44)">
          <rect x="-32" y="-14" width="64" height="8" rx="3" fill="#9A7248" />
          <rect x="-32" y="-3" width="64" height="6" rx="2" fill="#825E3A" />
          <rect x="-26" y="3" width="5" height="10" fill="#475569" />
          <rect x="21" y="3" width="5" height="10" fill="#475569" />
        </g>
      </g>

      {/* Single sequential value card revealed one by one (NOT four simultaneous cards) */}
      <g transform="translate(640, 616)" opacity={showValues ? round2(Math.max(0.95, fadeIn)) : 1}>
        <rect
          x="-470"
          y="-48"
          width="940"
          height="96"
          rx="24"
          fill={showValues ? currentValue.bg : KAFIRUN_COLORS.surface}
          stroke={showValues ? currentValue.color : KAFIRUN_COLORS.border}
          strokeWidth="3.5"
        />
        <circle cx="-412" cy="0" r="24" fill={showValues ? currentValue.color : KAFIRUN_COLORS.teal} />
        <text x="-412" y="8" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">
          {showValues ? activeIdx + 1 : '•'}
        </text>
        <text x="-368" y="-8" textAnchor="start" fill={showValues ? currentValue.color : KAFIRUN_COLORS.ink} fontSize="24" fontWeight="900">
          {showValues ? currentValue.label : 'İnançların birbirine karıştırılmaması'}
        </text>
        <text x="-368" y="24" textAnchor="start" fill={KAFIRUN_COLORS.muted} fontSize="17" fontWeight="600">
          {showValues ? currentValue.sub : 'Kendi inancını korurken başkalarına saygı göstermek.'}
        </text>
        {/* 4 small progress dots on the right */}
        {valueItems.map((_, idx) => (
          <circle
            key={idx}
            cx={342 + idx * 24}
            cy={0}
            r={idx === activeIdx && showValues ? 7 : 5}
            fill={showValues && idx <= activeIdx ? currentValue.color : '#CBD5E1'}
          />
        ))}
      </g>
    </svg>
  );
}
