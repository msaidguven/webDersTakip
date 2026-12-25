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
} from './shared';

/** S20. Sıfırları sona sakla */
export function Scene20SifirlariSonaSakla(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showFirst = thumbnail || hasReachedCue(props, 'iki bin dört yüz', 0.42);
  const showSecond = thumbnail || hasReachedCue(props, 'altmış çarpı otuz', 0.62);
  const showSecondAns = thumbnail || hasReachedCue(props, 'Bin sekiz yüz', 0.94);
  const zeroLift = thumbnail ? 0 : easeOutCubic(cueProgress(props, 'iki sıfırı', 0.25, 0.45, 1.0));
  const shelfY = lerp(240, 200, zeroLift);

  return (
    <NotebookBg idPrefix="s20" ariaLabel="Kısa yoldan çarpma">
      <SceneHeader title="Sıfırları sona sakla" tag="Kısa Yoldan Çarpma" />

      {!showSecond ? (
        <g>
          <MathCard x={180} y={210} w={920} h={200} tone="given">
            <text x="460" y="90" textAnchor="middle" fill={PALETTE.navy} fontSize="56" fontWeight="900">
              40 × 60 = {showFirst ? '2400 TL' : '24 __'}
            </text>
            <text x="460" y="154" textAnchor="middle" fill={PALETTE.givenText} fontSize="28" fontWeight="800">
              6 × 4 = 24 → 2 sıfırı sona ekle
            </text>
          </MathCard>
          <g transform={`translate(930, ${shelfY})`}>
            <rect width="120" height="58" rx="14" fill={PALETTE.askedBg} stroke={PALETTE.asked} strokeWidth="3" />
            <text x="60" y="39" textAnchor="middle" fill={PALETTE.asked} fontSize="30" fontWeight="900">
              0 0
            </text>
          </g>
        </g>
      ) : (
        <MathCard x={180} y={230} w={920} h={220} tone={showSecondAns ? 'verified' : 'asked'}>
          <text x="460" y="80" textAnchor="middle" fill={PALETTE.muted} fontSize="26" fontWeight="800">
            Sıra sende!
          </text>
          <text x="460" y="158" textAnchor="middle" fill={showSecondAns ? PALETTE.verifiedText : PALETTE.navy} fontSize="62" fontWeight="900">
            60 × 30 = {showSecondAns ? '1800' : '?'}
          </text>
        </MathCard>
      )}
    </NotebookBg>
  );
}

/** S21. Sıfırları eşit sil */
export function Scene21SifirlariEsitSil(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const cut = thumbnail || hasReachedCue(props, 'ikişer sıfır', 0.22);
  const show12 = thumbnail || hasReachedCue(props, 'on iki', 0.36);
  const showSecond = thumbnail || hasReachedCue(props, 'üç bin', 0.64);
  const show15 = thumbnail || hasReachedCue(props, 'On beş', 0.84);

  return (
    <NotebookBg idPrefix="s21" ariaLabel="Kısa yoldan bölme eşit sıfır silme">
      <SceneHeader title="Sıfırları eşit sil" tag="Eşit Sayıda Sıfır Sil" tagColor={PALETTE.asked} tagBg={PALETTE.askedBg} tagText={PALETTE.askedText} />

      {!showSecond ? (
        <g>
          <MathCard x={160} y={210} w={960} h={230} tone="given">
            <text x="480" y="96" textAnchor="middle" fill={PALETTE.navy} fontSize="54" fontWeight="900">
              {cut ? '2400 ÷ 200  →  24 ÷ 2' : '2400 ÷ 200'}
            </text>
            <text x="480" y="176" textAnchor="middle" fill={show12 ? PALETTE.verifiedText : PALETTE.muted} fontSize="54" fontWeight="900">
              {show12 ? '= 12 çanta' : '?'}
            </text>
          </MathCard>
          <PillBadge x={330} y={495} label="Yalnız bölenden silmek yanlıştır" tone="danger" fontSize={22} width={620} />
        </g>
      ) : (
        <MathCard x={160} y={230} w={960} h={230} tone={show15 ? 'verified' : 'asked'}>
          <text x="480" y="90" textAnchor="middle" fill={PALETTE.navy} fontSize="54" fontWeight="900">
            3000 ÷ 200 → 30 ÷ 2
          </text>
          <text x="480" y="176" textAnchor="middle" fill={show15 ? PALETTE.verifiedText : PALETTE.asked} fontSize="58" fontWeight="900">
            {show15 ? '= 15' : '= ?'}
          </text>
        </MathCard>
      )}
    </NotebookBg>
  );
}

/** S22. Kural her zaman çalışır mı? */
export function Scene22KuralHerZamanCalisirMi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const ex2 = hasReachedCue(props, 'Kırk', 0.28);
  const ex3 = thumbnail || hasReachedCue(props, 'İki bin beş yüz', 0.56);
  const showCheck = thumbnail || hasReachedCue(props, 'Kontrol', 0.80);

  return (
    <NotebookBg idPrefix="s22" ariaLabel="Genelleme ve örnekle sınama">
      <SceneHeader title="Kural her zaman çalışır mı?" tag="Genelle ve Sına" />

      {!ex2 && !ex3 && (
        <MathCard x={180} y={230} w={920} h={240} tone="given">
          <text x="460" y="90" textAnchor="middle" fill={PALETTE.navy} fontSize="52" fontWeight="900">
            70 × 500 = 35 000
          </text>
          <text x="460" y="168" textAnchor="middle" fill={PALETTE.givenText} fontSize="28" fontWeight="800">
            7 × 5 = 35 + 3 sıfır
          </text>
        </MathCard>
      )}

      {ex2 && !ex3 && (
        <MathCard x={180} y={230} w={920} h={240} tone="asked">
          <text x="460" y="90" textAnchor="middle" fill={PALETTE.navy} fontSize="52" fontWeight="900">
            40 × 50 = 2000
          </text>
          <text x="460" y="168" textAnchor="middle" fill={PALETTE.askedText} fontSize="26" fontWeight="800">
            4 × 5 = 20 (kendi sıfırı + 2 sıfır)
          </text>
        </MathCard>
      )}

      {ex3 && (
        <g>
          <MathCard x={140} y={210} w={1000} h={250} tone="danger">
            <text x="500" y="88" textAnchor="middle" fill={PALETTE.navy} fontSize="50" fontWeight="900">
              2500 ÷ 400 → 25 ÷ 4 = 6, kalan 1
            </text>
            <text x="500" y="176" textAnchor="middle" fill={PALETTE.danger} fontSize="42" fontWeight="900">
              Gerçek kalan: 100 (sıfırlar geri eklenir)
            </text>
          </MathCard>
          {showCheck && (
            <PillBadge x={300} y={515} label="Kontrol: 400 × 6 + 100 = 2500 ✓" tone="verified" fontSize={24} width={680} />
          )}
        </g>
      )}
    </NotebookBg>
  );
}

/** S23. Özet */
export function Scene23Ozet(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = thumbnail || hasReachedCue(props, 'planla', 0.14);
  const s2 = thumbnail || hasReachedCue(props, 'çöz', 0.42);
  const s3 = thumbnail || hasReachedCue(props, 'kontrol', 0.68);

  const stops = [
    { x: 240, title: 'Anla ve planla', active: s1, color: PALETTE.given },
    { x: 640, title: 'Tahmin et, çöz', active: s2, color: PALETTE.asked },
    { x: 1040, title: 'Kontrol et, genelle', active: s3, color: PALETTE.verified },
  ];

  const cabinX = s3 ? 1040 : s2 ? 640 : 240;

  return (
    <NotebookBg idPrefix="s23" ariaLabel="Özet teleferik hattı">
      <SceneHeader title="Özet" tag="3 Adım" tagColor={PALETTE.verified} tagBg={PALETTE.verifiedBg} tagText={PALETTE.verifiedText} />

      <line x1="160" y1="290" x2="1120" y2="290" stroke={PALETTE.navy} strokeWidth="5" />
      <CableCarCabin x={cabinX} y={325} highlight={s3} scale={0.9} />

      {stops.map((st, i) => (
        <g key={st.title} transform={`translate(${st.x}, 470)`}>
          <circle cx="0" cy="-180" r="18" fill={st.active ? st.color : PALETTE.paper} stroke={PALETTE.navy} strokeWidth="3.5" />
          <rect
            x="-165"
            y="-40"
            width="330"
            height="100"
            rx="22"
            fill={st.active ? PALETTE.paper : '#F1EDE4'}
            stroke={st.active ? st.color : PALETTE.border}
            strokeWidth="3.5"
          />
          <text x="0" y="0" textAnchor="middle" fill={PALETTE.muted} fontSize="18" fontWeight="800">
            {i + 1}. Durak
          </text>
          <text x="0" y="38" textAnchor="middle" fill={PALETTE.navy} fontSize="26" fontWeight="900">
            {st.title}
          </text>
        </g>
      ))}
    </NotebookBg>
  );
}

/** S24. Kendini sına */
export function Scene24KendiniSina(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const q2 = hasReachedCue(props, 'İkinci soru', 0.36);
  const q3 = thumbnail || hasReachedCue(props, 'Üçüncü soru', 0.68);
  const a1 = hasReachedCue(props, 'Üç yüz', 0.33);
  const a2 = hasReachedCue(props, 'Yedi', 0.67);
  const a3 = thumbnail || hasReachedCue(props, 'Üç saat yirmi', 0.96);

  const active = q3
    ? { num: '3 / 3', q: '200 dk = ?', a: '3 sa 20 dk', revealed: a3 }
    : q2
      ? { num: '2 / 3', q: '100 öğrenci, 15 kişilik araç: en az kaç sefer?', a: '6, kalan 10 → 7 sefer', revealed: a2 }
      : { num: '1 / 3', q: '□ − 75 = 225', a: '300', revealed: a1 };

  return (
    <NotebookBg idPrefix="s24" ariaLabel="Kendini sına üç soru">
      <SceneHeader title="Kendini sına" tag={`Soru ${active.num}`} />

      <MathCard x={160} y={220} w={960} h={310} tone={active.revealed ? 'verified' : 'asked'}>
        <text x="480" y="110" textAnchor="middle" fill={PALETTE.navy} fontSize={active.q.length > 26 ? 34 : 52} fontWeight="900">
          {active.q}
        </text>
        <line x1="180" y1="162" x2="780" y2="162" stroke={PALETTE.border} strokeWidth="2.5" />
        <text x="480" y="242" textAnchor="middle" fill={active.revealed ? PALETTE.verifiedText : PALETTE.asked} fontSize="48" fontWeight="900">
          {active.revealed ? active.a : 'Düşün…'}
        </text>
      </MathCard>
    </NotebookBg>
  );
}

/** S25. Düşün ve yorumla */
export function Scene25DusunVeYorumla(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const show1 = thumbnail || hasReachedCue(props, 'alışveriş', 0.14);
  const show2 = thumbnail || hasReachedCue(props, 'gezi', 0.28);
  const show3 = thumbnail || hasReachedCue(props, 'tahmin', 0.42);

  return (
    <NotebookBg idPrefix="s25" ariaLabel="Düşün ve yorumla gezi planı">
      <SceneHeader title="Düşün ve yorumla" tag="Günlük Yaşam" tagColor={PALETTE.verified} tagBg={PALETTE.verifiedBg} tagText={PALETTE.verifiedText} />

      {/* Three simple icons: yol, bilet, bütçe kesesi */}
      <g transform="translate(180, 215)">
        <g opacity={show1 ? 1 : 0.25}>
          <rect width="260" height="170" rx="26" fill={PALETTE.givenBg} stroke={PALETTE.given} strokeWidth="3.5" />
          <path d="M 60 110 Q 130 40 200 110" fill="none" stroke={PALETTE.given} strokeWidth="6" strokeDasharray="10 6" />
          <text x="130" y="148" textAnchor="middle" fill={PALETTE.givenText} fontSize="24" fontWeight="900">Yol</text>
        </g>

        <g transform="translate(330, 0)" opacity={show2 ? 1 : 0.25}>
          <rect width="260" height="170" rx="26" fill={PALETTE.askedBg} stroke={PALETTE.asked} strokeWidth="3.5" />
          <rect x="65" y="45" width="130" height="62" rx="10" fill={PALETTE.asked} />
          <text x="130" y="148" textAnchor="middle" fill={PALETTE.askedText} fontSize="24" fontWeight="900">Bilet</text>
        </g>

        <g transform="translate(660, 0)" opacity={show3 ? 1 : 0.25}>
          <rect width="260" height="170" rx="26" fill={PALETTE.verifiedBg} stroke={PALETTE.verified} strokeWidth="3.5" />
          <circle cx="130" cy="76" r="34" fill={PALETTE.verified} />
          <text x="130" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">₺</text>
          <text x="130" y="148" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="24" fontWeight="900">Bütçe</text>
        </g>
      </g>

      <MathCard x={160} y={445} w={960} h={132} tone="paper">
        <text x="480" y="80" textAnchor="middle" fill={PALETTE.navy} fontSize="34" fontWeight="900">
          Önceden tahmin etmek kararını nasıl etkiler?
        </text>
      </MathCard>
    </NotebookBg>
  );
}
