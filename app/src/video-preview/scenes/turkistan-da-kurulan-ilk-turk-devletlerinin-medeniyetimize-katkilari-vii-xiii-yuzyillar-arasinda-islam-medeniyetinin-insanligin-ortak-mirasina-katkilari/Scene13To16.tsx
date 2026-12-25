'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  drawDash,
  FONT_FAMILY,
  InfoPill,
  PALETTE,
  round2,
  SceneBackdrop,
  SceneCaption,
  SceneHeader,
  ThinkTimer,
  useCueSfx,
} from './shared';

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 13 – HÜSN-Ü HAT, TEZHİP VE MİMARİ (spatial-transformation)
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene13HatTezhipMimari(props: PreviewSceneProps) {
  const hatP = easeInOutCubic(cueProgress(props, 'Hüsn-ü hat', 0.06, 0.30, 1.1));
  const tezhipP = easeInOutCubic(cueProgress(props, 'Tezhip ise', 0.28, 0.54, 1.2));
  const samarraP = easeInOutCubic(cueProgress(props, 'Samerra Ulu Camii', 0.54, 0.78, 1.2));
  const cordobaP = easeOutCubic(cueProgress(props, 'Kurtuba Ulu Camii', 0.74, 0.96, 1.1));

  useCueSfx(samarraP > 0.6, props.isPlaying, 'pop', 's13-samarra', 0.14, 1.05);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s13" accent={PALETTE.gold} secondary={PALETTE.petrol} variant="arch" />
      <SceneHeader eyebrow="13 · Sanat ve Mimari" title="Hüsn-ü Hat, Tezhip ve Mimari" accent={PALETTE.gold} />

      {/* Left: Illuminated manuscript page (Hat + Tezhip) */}
      <g transform="translate(88, 152)">
        <rect x="0" y="0" width="460" height="340" rx="22" fill={PALETTE.parchment} stroke={PALETTE.parchmentBorder} strokeWidth="2.5" />
        {/* Tezhip gold geometric border */}
        <rect
          x="28"
          y="28"
          width="404"
          height="284"
          rx="14"
          fill="none"
          stroke={PALETTE.goldBright}
          strokeWidth="4"
          strokeDasharray="10 6"
          opacity={round2(Math.max(0.2, tezhipP))}
        />
        {/* Corner stars for tezhip */}
        {[[46, 46], [414, 46], [46, 294], [414, 294]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="10" fill={PALETTE.goldBright} opacity={round2(tezhipP)} />
        ))}
        {/* Calligraphic stroke lines (Hüsn-ü hat) */}
        <path
          d="M 92 170 Q 150 96 226 168 T 366 154"
          fill="none"
          stroke={PALETTE.ink}
          strokeWidth="7"
          strokeLinecap="round"
          {...drawDash(320, hatP)}
        />
        <text x="230" y="232" textAnchor="middle" fill={PALETTE.ink} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          Hüsn-ü Hat
        </text>
        <text x="230" y="264" textAnchor="middle" fill={PALETTE.gold} fontSize="19" fontWeight="800" fontFamily={FONT_FAMILY} opacity={round2(Math.max(0.25, tezhipP))}>
          Tezhip (Altın Süsleme)
        </text>
      </g>

      {/* Right: Samerra spiral minaret (Abbâsî) vs Kurtuba arches (Endülüs) */}
      <g transform="translate(580, 152)">
        <rect x="0" y="0" width="292" height="340" rx="22" fill={PALETTE.surface} stroke={PALETTE.petrol} strokeWidth="2.5" />
        {/* Samerra spiral tiers rising */}
        {[
          { y: 218, w: 170 },
          { y: 178, w: 136 },
          { y: 138, w: 102 },
          { y: 98, w: 68 },
          { y: 58, w: 38 },
        ].map((tier, idx) => {
          const p = easeOutCubic(Math.max(0, Math.min(1, samarraP * 1.6 - idx * 0.18)));
          return (
            <rect
              key={idx}
              x={round2(146 - tier.w / 2)}
              y={tier.y}
              width={tier.w}
              height="34"
              rx="8"
              fill={idx % 2 === 0 ? PALETTE.petrolSoft : '#FFFFFF'}
              stroke={PALETTE.petrol}
              strokeWidth="2.5"
              opacity={round2(Math.max(0.15, p))}
            />
          );
        })}
        <text x="146" y="286" textAnchor="middle" fill={PALETTE.ink} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
          Samerra Ulu Camii
        </text>
        <text x="146" y="314" textAnchor="middle" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
          Abbâsî · Sarmal Minare
        </text>
      </g>

      <g transform="translate(900, 152)" opacity={round2(Math.max(0.25, cordobaP))}>
        <rect x="0" y="0" width="292" height="340" rx="22" fill={PALETTE.surface} stroke={PALETTE.errorDark} strokeWidth="2.5" />
        {[46, 118, 190].map((ax, i) => (
          <g key={i}>
            <path d={`M ${ax} 224 L ${ax} 122 Q ${ax + 26} 76 ${ax + 52} 122 L ${ax + 52} 224`} fill="none" stroke={PALETTE.errorDark} strokeWidth="5" />
            <line x1={ax} y1="168" x2={ax + 52} y2="168" stroke={PALETTE.goldBright} strokeWidth="4" />
          </g>
        ))}
        <text x="146" y="286" textAnchor="middle" fill={PALETTE.ink} fontSize="20" fontWeight="900" fontFamily={FONT_FAMILY}>
          Kurtuba Ulu Camii
        </text>
        <text x="146" y="314" textAnchor="middle" fill={PALETTE.muted} fontSize="18" fontWeight="600" fontFamily={FONT_FAMILY}>
          Endülüs · Kemerli Mimari
        </text>
      </g>

      <SceneCaption text="Kitap sanatları ve mimari, farklı coğrafyalarda özgün biçimler kazandı" />
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 14 – BİLGİYİ SORGULA: TARİHÎ ÇIKARIMLAR (knowledge-challenge)
 * 3 thinking questions with strict cue-synced delayed answer reveals.
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene14BilgiyiSorgula(props: PreviewSceneProps) {
  const q2 = hasReachedCue(props, 'İkinci soru', 0.36);
  const q3 = hasReachedCue(props, 'Üçüncü soru', 0.68);
  const activeQ = q3 ? 2 : q2 ? 1 : 0;

  // Strict answer reveals computed from narrationSegments + pauseAfterSec weights
  const reveal1 = hasReachedCue(props, 'Kalıcı evler, mabetler', 0.28);
  const reveal2 = hasReachedCue(props, 'Çünkü töre, adalet', 0.60);
  const reveal3 = hasReachedCue(props, 'Bilginin korunmasını', 0.89);

  const isRevealed = activeQ === 0 ? reveal1 : activeQ === 1 ? reveal2 : reveal3;
  useCueSfx(isRevealed, props.isPlaying, 'victory', `s14-ans-${activeQ}`, 0.16, 1.0);

  const questions = [
    'Uygurların yerleşik hayata geçmesi mimari ve sanatı nasıl destekledi?',
    'Kut yetki verirken töre neden hükümdarın yetkilerini sınırlandırdı?',
    'Farklı eserlerin çevrilip geliştirilmesi ortak mirasa nasıl katkı sağlar?',
  ];

  const answers = [
    'Kalıcı evler, mabetler, tarım, duvar resmi ve minyatür sanatı gelişti.',
    'Töre; adalet, eşitlik ve toplum düzenini koruyan ortak hukuktur.',
    'Bilgi korunur, farklı toplumlara aktarılır ve yeni buluşlarla gelişir.',
  ];

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s14" accent={PALETTE.petrol} secondary={PALETTE.info} variant="grid" />
      <SceneHeader eyebrow="14 · Sorgulama" title="Bilgiyi Sorgula: Tarihî Çıkarımlar" accent={PALETTE.petrol} rightTag={`Soru ${activeQ + 1} / 3`} />

      {/* Question Card */}
      <g transform="translate(88, 154)">
        <rect x="0" y="0" width="1104" height="106" rx="20" fill={PALETTE.surface} stroke={PALETTE.petrol} strokeWidth="2.5" />
        <text x="552" y="62" textAnchor="middle" fill={PALETTE.ink} fontSize="26" fontWeight="900" fontFamily={FONT_FAMILY}>
          {questions[activeQ]}
        </text>
      </g>

      {/* Visual transformation area */}
      <g transform="translate(88, 282)">
        <rect x="0" y="0" width="1104" height="202" rx="22" fill={PALETTE.surfaceSoft} stroke={PALETTE.border} strokeWidth="2" />

        {activeQ === 0 && (
          <g>
            <InfoPill x={130} y={76} w={250} h={50} text="Konargöçer Çadır" fill={PALETTE.surface} textColor={PALETTE.ink} stroke={PALETTE.borderStrong} fontSize={20} />
            <line x1="410" y1="101" x2="660" y2="101" stroke={isRevealed ? PALETTE.resultDark : PALETTE.borderStrong} strokeWidth="4" strokeDasharray="8 6" />
            <InfoPill
              x={690}
              y={76}
              w={290}
              h={50}
              text={isRevealed ? 'Mabet · Tarım · Minyatür' : '?'}
              fill={isRevealed ? PALETTE.resultDark : PALETTE.surface}
              textColor={isRevealed ? '#FFFFFF' : PALETTE.muted}
              stroke={isRevealed ? PALETTE.resultDark : PALETTE.borderStrong}
              fontSize={20}
            />
          </g>
        )}

        {activeQ === 1 && (
          <g>
            <InfoPill x={110} y={76} w={250} h={50} text="Kut (Yetki İnancı)" fill={PALETTE.warnSoft} textColor={PALETTE.warnDark} stroke={PALETTE.warnBorder} fontSize={20} />
            <line x1="390" y1="101" x2="670" y2="101" stroke={PALETTE.ink} strokeWidth="4" />
            <InfoPill
              x={690}
              y={76}
              w={300}
              h={50}
              text={isRevealed ? 'Töre (Hukuk Sınırı)' : '?'}
              fill={isRevealed ? PALETTE.resultDark : PALETTE.surface}
              textColor={isRevealed ? '#FFFFFF' : PALETTE.muted}
              stroke={isRevealed ? PALETTE.resultDark : PALETTE.borderStrong}
              fontSize={20}
            />
          </g>
        )}

        {activeQ === 2 && (
          <g>
            <InfoPill x={100} y={76} w={280} h={50} text="Yunan · Hint · İran" fill={PALETTE.infoSoft} textColor={PALETTE.infoDark} stroke={PALETTE.info} fontSize={20} />
            <line x1="410" y1="101" x2="660" y2="101" stroke={isRevealed ? PALETTE.petrol : PALETTE.borderStrong} strokeWidth="4" />
            <InfoPill
              x={690}
              y={76}
              w={310}
              h={50}
              text={isRevealed ? 'Ortak Bilgi Ağı' : '?'}
              fill={isRevealed ? PALETTE.petrol : PALETTE.surface}
              textColor={isRevealed ? '#FFFFFF' : PALETTE.muted}
              stroke={isRevealed ? PALETTE.petrol : PALETTE.borderStrong}
              fontSize={20}
            />
          </g>
        )}
      </g>

      {/* Answer caption OR ThinkTimer with >= 48px separation */}
      {isRevealed ? (
        <text x="640" y="528" textAnchor="middle" fill={PALETTE.resultDark} fontSize="24" fontWeight="800" fontFamily={FONT_FAMILY}>
          {answers[activeQ]}
        </text>
      ) : (
        <>
          <text x="640" y="520" textAnchor="middle" fill={PALETTE.muted} fontSize="22" fontWeight="700" fontFamily={FONT_FAMILY}>
            Kısa bir süre düşün ve çıkarımını oluştur
          </text>
          <ThinkTimer y={584} label="Düşün" accent={PALETTE.petrol} active />
        </>
      )}
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 15 – GEÇMİŞTEN GÜNÜMÜZE ORTAK MİRAS (process-flow)
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene15OrtakMirasAgi(props: PreviewSceneProps) {
  const turkP = easeOutCubic(cueProgress(props, 'yönetim, hukuk, askerlik', 0.08, 0.34, 1.1));
  const instP = easeOutCubic(cueProgress(props, 'eğitim kurumları, hukuk düzenlemeleri', 0.32, 0.56, 1.0));
  const artP = easeOutCubic(cueProgress(props, 'bilimsel eserler, sanat ve mimari', 0.54, 0.78, 1.0));
  const mergeP = easeInOutCubic(cueProgress(props, 'korunması, paylaşılması ve geliştirilmesi', 0.74, 0.96, 1.1));

  const hubs = [
    { x: 250, y: 235, label: 'Türkistan', sub: 'Yönetim · Hukuk · Ordu', p: turkP, color: PALETTE.petrol },
    { x: 250, y: 405, label: 'Medine', sub: 'Eğitim · Hukuk', p: instP, color: PALETTE.turq },
    { x: 1030, y: 235, label: 'Bağdat', sub: 'Bilim · Tercüme', p: artP, color: PALETTE.info },
    { x: 1030, y: 405, label: 'Endülüs', sub: 'Sanat · Mimari', p: artP, color: PALETTE.gold },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s15" accent={PALETTE.petrol} secondary={PALETTE.result} variant="map" />
      <SceneHeader eyebrow="15 · Bütünleştirme" title="Geçmişten Günümüze Ortak Miras" accent={PALETTE.petrol} />

      {/* Connecting arcs to central shared heritage hub */}
      {hubs.map((h) => (
        <line
          key={`l-${h.label}`}
          x1={h.x}
          y1={h.y}
          x2={round2(lerp(h.x, 640, mergeP))}
          y2={round2(lerp(h.y, 320, mergeP))}
          stroke={h.color}
          strokeWidth="4"
          strokeDasharray="9 6"
          opacity={round2(Math.max(0.25, h.p))}
        />
      ))}

      {/* Four historical hubs */}
      {hubs.map((h) => (
        <g key={h.label} transform={`translate(${h.x - 140}, ${h.y - 44})`} opacity={round2(Math.max(0.25, h.p))}>
          <rect x="0" y="0" width="280" height="88" rx="18" fill={PALETTE.surface} stroke={h.color} strokeWidth="3" />
          <text x="140" y="36" textAnchor="middle" fill={h.color} fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
            {h.label}
          </text>
          <text x="140" y="66" textAnchor="middle" fill={PALETTE.muted} fontSize="18" fontWeight="700" fontFamily={FONT_FAMILY}>
            {h.sub}
          </text>
        </g>
      ))}

      {/* Center shared heritage circle */}
      <g transform="translate(640, 320)">
        <circle cx="0" cy="0" r={round2(lerp(66, 86, mergeP))} fill={PALETTE.petrol} />
        <text x="0" y="-6" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          ORTAK
        </text>
        <text x="0" y="24" textAnchor="middle" fill="#CCFBF1" fontSize="22" fontWeight="900" fontFamily={FONT_FAMILY}>
          MİRAS
        </text>
      </g>

      <SceneCaption text="Bilgi, kültür, hukuk ve bilim paylaşıldıkça insanlığın ortak temeli olur" />
    </svg>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
 * SCENE 16 – KISA ÖZET VE KAZANIM KONTROLÜ (knowledge-challenge)
 * Sequential 12-concept recap -> 5 cue-synced MCQs -> closing message.
 * ─────────────────────────────────────────────────────────────────────────── */
export function Scene16OzetVeKontrol(props: PreviewSceneProps) {
  const concepts = [
    { key: 'Asya Hun', def: 'İlk Türk devleti.' },
    { key: 'Göktürkler', def: 'Türk adını devlet adı olarak kullanan ilk devlet.' },
    { key: 'Uygurlar', def: 'Yerleşik yaşam ve minyatür.' },
    { key: 'Kut', def: 'Yönetme yetkisine ilişkin inanç.' },
    { key: 'Kurultay', def: 'Devlet meclisi (Toy).' },
    { key: 'Töre', def: 'Yazısız hukuk kuralları.' },
    { key: 'Suffe', def: 'İlk İslam eğitim kurumlarından biri.' },
    { key: 'Medine Vesikası', def: 'Toplumsal ilişkileri düzenleyen yazılı belge.' },
    { key: 'Beytülhikme', def: 'Bilgi ve tercüme merkezi.' },
    { key: 'İbn-i Sina', def: 'Tıp alanında önemli bilim insanı.' },
    { key: 'Hüsn-ü hat', def: 'Güzel yazı sanatı.' },
    { key: 'Tezhip', def: 'Altınlama ve süsleme sanatı.' },
  ];

  const q1Start = hasReachedCue(props, 'Birinci soru', 0.25);
  const q2Start = hasReachedCue(props, 'İkinci soru', 0.42);
  const q3Start = hasReachedCue(props, 'Üçüncü soru', 0.56);
  const q4Start = hasReachedCue(props, 'Dördüncü soru', 0.72);
  const q5Start = hasReachedCue(props, 'Beşinci soru', 0.84);
  const closingStart = hasReachedCue(props, 'Geçmişten gelen bilgi', 0.96);

  const ans1 = hasReachedCue(props, 'Doğru cevap B, Göktürk', 0.36);
  const ans2 = hasReachedCue(props, 'Doğru cevap B, Töre', 0.50);
  const ans3 = hasReachedCue(props, 'Doğru cevap B, Beytülhikme', 0.64);
  const ans4 = hasReachedCue(props, 'Doğru cevap A', 0.82);
  const ans5 = hasReachedCue(props, 'Doğru cevap B', 0.93, 4);

  // Determine active concept during recap phase using cue hits
  let activeConceptIdx = 0;
  for (let i = 0; i < concepts.length; i++) {
    if (hasReachedCue(props, concepts[i].key, i * 0.02)) {
      activeConceptIdx = i;
    }
  }

  const mcqs = [
    {
      q: 'Türk adını resmî devlet adı olarak kullanan ilk Türk devleti hangisidir?',
      opts: ['A) Asya Hun', 'B) Göktürk', 'C) Uygur'],
      correct: 1,
      exp: 'Göktürkler, Türk adını devlet adı olarak kullanan ilk Türk devletidir.',
      revealed: ans1,
    },
    {
      q: 'Hükümdarın yetkilerini de sınırlandıran yazısız hukuk kuralları hangisidir?',
      opts: ['A) Kut', 'B) Töre', 'C) Kurultay'],
      correct: 1,
      exp: 'Töre, Türk toplumunun hukuk düzenini oluşturan kurallardır.',
      revealed: ans2,
    },
    {
      q: "Abbâsîler döneminde Bağdat'ta kurulan önemli bilim ve tercüme merkezi hangisidir?",
      opts: ['A) Suffe', 'B) Beytülhikme', 'C) Küttâb'],
      correct: 1,
      exp: 'Beytülhikme farklı medeniyetlerden gelen eserlerin çevrildiği merkezdir.',
      revealed: ans3,
    },
    {
      q: 'Aşağıdaki sanat eşleştirmelerinden hangisi doğrudur?',
      opts: ['A) Hat: Güzel yazı / Tezhip: Süsleme', 'B) Hat: Mimari / Tezhip: Ordu', 'C) Hat: Tarım / Tezhip: Hukuk'],
      correct: 0,
      exp: 'Hüsn-ü hat güzel yazı sanatıdır; tezhip altınlama ve süslemedir.',
      revealed: ans4,
    },
    {
      q: 'Bilimsel eserlerin çevrilmesi ve geliştirilmesi neden önemlidir?',
      opts: ['A) Tek toplumun bilgisini korumak için', 'B) Bilginin aktarılması ve gelişmesi için', 'C) Eski eserleri engellemek için'],
      correct: 1,
      exp: 'Bilgi farklı toplumların katkılarıyla korunur, paylaşılır ve gelişir.',
      revealed: ans5,
    },
  ];

  const activeQIdx = q5Start ? 4 : q4Start ? 3 : q3Start ? 2 : q2Start ? 1 : q1Start ? 0 : -1;
  const activeMcq = activeQIdx >= 0 ? mcqs[activeQIdx] : null;
  useCueSfx(Boolean(activeMcq?.revealed), props.isPlaying, 'victory', `s16-q-${activeQIdx}`, 0.16, 1.0);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full">
      <SceneBackdrop id="s16" accent={PALETTE.petrol} secondary={PALETTE.result} variant="grid" />
      <SceneHeader
        eyebrow={closingStart ? 'Kapanış' : activeQIdx >= 0 ? `16 · Soru ${activeQIdx + 1} / 5` : '16 · Kısa Özet'}
        title={closingStart ? 'Ortak Mirasımız' : activeQIdx >= 0 ? 'Kazanım Kontrolü' : 'Temel Kavramlar'}
        accent={PALETTE.petrol}
      />

      {/* PHASE 1: Sequential single-concept recap */}
      {!q1Start && !closingStart && (
        <g transform="translate(180, 210)">
          <rect x="0" y="0" width="920" height="236" rx="28" fill={PALETTE.surface} stroke={PALETTE.petrol} strokeWidth="3.5" />
          <InfoPill x={380} y={32} w={160} h={34} text={`${activeConceptIdx + 1} / 12`} fill={PALETTE.petrolSoft} textColor={PALETTE.petrolDark} fontSize={18} />
          <text x="460" y="128" textAnchor="middle" fill={PALETTE.ink} fontSize="42" fontWeight="900" fontFamily={FONT_FAMILY}>
            {concepts[activeConceptIdx].key}
          </text>
          <text x="460" y="182" textAnchor="middle" fill={PALETTE.muted} fontSize="26" fontWeight="700" fontFamily={FONT_FAMILY}>
            {concepts[activeConceptIdx].def}
          </text>
        </g>
      )}

      {/* PHASE 2: 5 Multiple-Choice Questions */}
      {activeMcq && !closingStart && (
        <g>
          <g transform="translate(88, 152)">
            <rect x="0" y="0" width="1104" height="98" rx="20" fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth="2" />
            <text x="552" y="58" textAnchor="middle" fill={PALETTE.ink} fontSize="25" fontWeight="900" fontFamily={FONT_FAMILY}>
              {activeMcq.q}
            </text>
          </g>
          <g transform="translate(88, 272)">
            {activeMcq.opts.map((opt, idx) => {
              const isOk = activeMcq.revealed && idx === activeMcq.correct;
              return (
                <g key={opt} transform={`translate(0, ${idx * 72})`}>
                  <rect
                    x="0"
                    y="0"
                    width="1104"
                    height="58"
                    rx="14"
                    fill={isOk ? PALETTE.resultSoft : PALETTE.surface}
                    stroke={isOk ? PALETTE.resultDark : PALETTE.borderStrong}
                    strokeWidth={isOk ? 3.5 : 2}
                  />
                  <text x="28" y="36" fill={isOk ? PALETTE.resultDark : PALETTE.ink} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
                    {isOk ? `${opt}  ✓` : opt}
                  </text>
                </g>
              );
            })}
          </g>
          {activeMcq.revealed ? (
            <text x="640" y="528" textAnchor="middle" fill={PALETTE.resultDark} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
              {activeMcq.exp}
            </text>
          ) : (
            <>
              <text x="640" y="518" textAnchor="middle" fill={PALETTE.muted} fontSize="21" fontWeight="700" fontFamily={FONT_FAMILY}>
                Doğru seçeneği belirle
              </text>
              <ThinkTimer y={584} label="Düşün" accent={PALETTE.petrol} active />
            </>
          )}
        </g>
      )}

      {/* PHASE 3: Closing message */}
      {closingStart && (
        <g transform="translate(120, 226)">
          <rect x="0" y="0" width="1040" height="220" rx="28" fill={PALETTE.petrol} />
          <text x="520" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900" fontFamily={FONT_FAMILY}>
            Geçmişten gelen bilgi, paylaşıldıkça
          </text>
          <text x="520" y="148" textAnchor="middle" fill="#CCFBF1" fontSize="34" fontWeight="900" fontFamily={FONT_FAMILY}>
            insanlığın ortak mirasına dönüşür.
          </text>
        </g>
      )}
    </svg>
  );
}
