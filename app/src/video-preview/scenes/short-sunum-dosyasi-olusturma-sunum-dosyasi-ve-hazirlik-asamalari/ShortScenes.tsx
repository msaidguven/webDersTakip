'use client';

import React, { useEffect, useRef } from 'react';
import { playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { cueProgress, cueStage, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ANIME,
  AnimeFooterTag,
  AnimeHeader,
  AnimeMascot,
  AnimeStageBg,
  MangaCard,
  SAFE_W,
  SAFE_X,
  SHORT_VIEWBOX,
  StarburstBadge,
  impactShake,
  springPop,
} from './shared';

/** Fires a synthesized event SFX once per playback pass when a boolean cue activates. */
function useCueSfx(
  active: boolean,
  isPlaying: boolean,
  sceneTime: number,
  kind: ShortEventSfxKind,
  volume = 0.5,
  pitchMul = 1
) {
  const firedRef = useRef(false);
  useEffect(() => {
    if (sceneTime < 0.25) {
      firedRef.current = false;
    }
    if (active && isPlaying && !firedRef.current) {
      firedRef.current = true;
      playShortEventSfx(kind, volume, pitchMul);
    }
  }, [active, isPlaying, sceneTime, kind, volume, pitchMul]);
}

/** Fires an ascending pop SFX every time a multi-step stage advances (e.g. 1->2->3->4->5). */
function useStageSfx(
  stage: number,
  isPlaying: boolean,
  sceneTime: number,
  enabled: boolean,
  volume = 0.42
) {
  const lastStageRef = useRef(0);
  useEffect(() => {
    if (sceneTime < 0.25) {
      lastStageRef.current = 0;
    }
    if (!enabled || !isPlaying) return;
    if (stage > lastStageRef.current) {
      lastStageRef.current = stage;
      const pitchMul = 1 + Math.max(0, stage - 1) * 0.11;
      playShortEventSfx('pop', volume, pitchMul);
    }
  }, [stage, isPlaying, sceneTime, enabled, volume]);
}

/** Fires a countdown tick SFX every time the displayed integer (3, 2, 1) changes. */
function useCountdownTickSfx(
  active: boolean,
  countdownNumber: number,
  isPlaying: boolean,
  sceneTime: number,
  volume = 0.4
) {
  const lastNumRef = useRef<number | null>(null);
  useEffect(() => {
    if (sceneTime < 0.25 || !active) {
      lastNumRef.current = null;
      return;
    }
    if (!isPlaying) return;
    if (lastNumRef.current !== countdownNumber && countdownNumber >= 1) {
      lastNumRef.current = countdownNumber;
      const pitchMul = countdownNumber === 1 ? 1.28 : countdownNumber === 2 ? 1.12 : 1.0;
      playShortEventSfx('tick', volume, pitchMul);
    }
  }, [active, countdownNumber, isPlaying, sceneTime, volume]);
}

/**
 * Pure, scrub-safe elapsed seconds since a spoken cue phrase started (capped at `windowSec`).
 * Avoids ref mutation during render and stays accurate when seeking anywhere on the timeline.
 */
function cueAgeSec(
  props: PreviewSceneProps,
  phrase: string,
  fallbackProgress: number,
  windowSec = 2.5
): number {
  if (props.thumbnail) return windowSec;
  const dur = Math.max(1, props.durationSec);
  const p = cueProgress(
    props,
    phrase,
    fallbackProgress,
    Math.min(1, fallbackProgress + windowSec / dur),
    windowSec
  );
  return p * windowSec;
}

/**
 * Sahne 1 (v3 Enerjik Shorts): Uçuşan slayt kaosu + spring-slam "DUR!" damgası +
 * ekran sarsıntısı + flaş + slaytların dışa savrulması.
 */
export function ShortScene01Kanca(props: PreviewSceneProps) {
  const { thumbnail, sceneTime, isPlaying } = props;
  const hitDur = hasReachedCue(props, 'Dur', 0.22);
  const hitSunum = hasReachedCue(props, 'sunum denir', 0.52);
  const hitDosya = hasReachedCue(props, 'dosyasıdır', 0.78);

  useCueSfx(hitDur && !thumbnail, isPlaying, sceneTime, 'impact', 0.62);
  useCueSfx(hitSunum && !thumbnail, isPlaying, sceneTime, 'pop', 0.45, 1.0);
  useCueSfx(hitDosya && !thumbnail, isPlaying, sceneTime, 'pop', 0.48, 1.2);

  const durAge = cueAgeSec(props, 'Dur', 0.22, 0.5);
  const sunumAge = cueAgeSec(props, 'sunum denir', 0.52, 0.5);
  const dosyaAge = cueAgeSec(props, 'dosyasıdır', 0.78, 0.5);

  const shake = !thumbnail ? impactShake(durAge, 11, 0.24) : { x: 0, y: 0 };
  const flashOpacity = !thumbnail && durAge > 0 && durAge < 0.16 ? (1 - durAge / 0.16) * 0.45 : 0;

  const wobble = Number((Math.sin(sceneTime * 5.2) * 8).toFixed(2));
  const stampPop = hitDur ? springPop(durAge, 0.3) : 0;
  const stampScale = hitDur ? 0.65 + stampPop * 0.35 : 0.92;
  const scatter = hitDur ? Math.min(1, durAge / 0.35) : 0;

  const flyingSlides = [
    { x: 148, y: 424, dx: -38, dy: -22, r: -18, bg: '#FEF08A', accent: ANIME.coral },
    { x: 874, y: 410, dx: 40, dy: -26, r: 22, bg: '#BAE6FD', accent: ANIME.violet },
    { x: 120, y: 618, dx: -44, dy: 14, r: -10, bg: '#FECDD3', accent: ANIME.amber },
    { x: 924, y: 598, dx: 42, dy: 16, r: 14, bg: '#A7F3D0', accent: ANIME.sky },
  ];

  const sunumBadgeScale = hitSunum ? springPop(sunumAge, 0.28) : 0;
  const dosyaBadgeScale = hitDosya ? springPop(dosyaAge, 0.28) : 0;

  return (
    <svg viewBox={SHORT_VIEWBOX} className="h-full w-full" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <g transform={`translate(${shake.x}, ${shake.y})`}>
        <AnimeStageBg
          topColor={ANIME.yellowBg1}
          bottomColor={ANIME.pinkBg2}
          burstColor={ANIME.white}
          showSpeedLines
          centerX={540}
          centerY={540}
        />
        <AnimeHeader tag="BİLİŞİM • 5. SINIF" title="Sunumunu Böyle Yapma!" tagBg={ANIME.coral} thumbnail={thumbnail} />

        {/* Uçuşan kaotik slaytlar (DUR! anında dışa savrulur) */}
        {flyingSlides.map((sl, i) => (
          <g
            key={i}
            transform={`translate(${Number((sl.x + sl.dx * scatter).toFixed(1))}, ${Number((sl.y + sl.dy * scatter + (i % 2 === 0 ? wobble : -wobble)).toFixed(1))}) rotate(${Number((sl.r + (i % 2 === 0 ? -1 : 1) * scatter * 10).toFixed(1))})`}
          >
            <rect x="6" y="7" width="144" height="100" rx="14" fill={ANIME.ink} />
            <rect x="0" y="0" width="144" height="100" rx="14" fill={sl.bg} stroke={ANIME.ink} strokeWidth="5" />
            <rect x="16" y="18" width="66" height="14" rx="5" fill={sl.accent} />
            <rect x="16" y="42" width="110" height="10" rx="5" fill={ANIME.ink} opacity="0.28" />
            <rect x="16" y="60" width="84" height="10" rx="5" fill={ANIME.ink} opacity="0.2" />
          </g>
        ))}

        {/* Ortada panikleyen -> fikir bulan canlı chibi */}
        <AnimeMascot
          cx={540}
          cy={560}
          scale={1.3}
          mood={hitSunum ? 'idea' : 'panic'}
          timeSec={sceneTime}
          hoodieColor={ANIME.coral}
          speaking={isPlaying && !thumbnail}
        />

        {/* Kırmızı DUR! damgası (spring-slam girişi) */}
        <g transform={`translate(768, 412) scale(${Number(stampScale.toFixed(3))}) rotate(${hitDur ? 10 : 20})`}>
          <StarburstBadge cx={0} cy={0} label="DUR!" fill={ANIME.gold} outerR={98} innerR={70} rotate={0} fontSize={42} />
        </g>

        {/* İki fiziksel nesne karşılaştırması */}
        {/* Sol: Projektör & Sahne = SUNUM */}
        <g transform={`translate(${SAFE_X}, 836)`}>
          <rect x="8" y="10" width="454" height="580" rx="38" fill={ANIME.ink} />
          <rect x="0" y="0" width="454" height="580" rx="38" fill={ANIME.cyanBg1} stroke={ANIME.ink} strokeWidth="6" />
          <rect x="34" y="34" width="386" height="66" rx="33" fill={ANIME.sky} stroke={ANIME.ink} strokeWidth="5" />
          <text x="227" y="79" textAnchor="middle" fill={ANIME.white} fontSize="38" fontWeight="900">
            SUNUM
          </text>
          <polygon points="90,340 160,150 380,150 400,340" fill={ANIME.gold} opacity="0.28" />
          <g transform="translate(227, 250)">
            <rect x="-150" y="-92" width="300" height="178" rx="20" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="6" />
            <rect x="-124" y="-66" width="128" height="22" rx="8" fill={ANIME.sky} />
            <circle cx="88" cy="-34" r="32" fill={ANIME.gold} stroke={ANIME.ink} strokeWidth="4.5" />
            <rect x="-124" y="-28" width="160" height="14" rx="7" fill="#94A3B8" />
            <rect x="-124" y="-2" width="132" height="14" rx="7" fill="#CBD5E1" />
            <rect x="-124" y="24" width="96" height="14" rx="7" fill="#CBD5E1" />
            <line x1="0" y1="86" x2="0" y2="128" stroke={ANIME.ink} strokeWidth="8" strokeLinecap="round" />
            <line x1="-68" y1="128" x2="68" y2="128" stroke={ANIME.ink} strokeWidth="8" strokeLinecap="round" />
          </g>
          <text x="227" y="454" textAnchor="middle" fill={ANIME.skyDark} fontSize="36" fontWeight="900">
            Sahnede Anlatım
          </text>
          <text x="227" y="502" textAnchor="middle" fill={ANIME.ink} fontSize="29" fontWeight="800">
            Slayt + görsel bütünü
          </text>
          {hitSunum && (
            <g transform={`translate(227, 544) scale(${Number(sunumBadgeScale.toFixed(3))}) translate(-110, -22)`}>
              <rect width="220" height="44" rx="22" fill={ANIME.sky} stroke={ANIME.ink} strokeWidth="4" />
              <text x="110" y="30" textAnchor="middle" fill={ANIME.white} fontSize="22" fontWeight="900">
                ✓ ANLATIM
              </text>
            </g>
          )}
        </g>

        {/* Sağ: Parlayan Klasör & USB = SUNUM DOSYASI */}
        <g transform={`translate(${SAFE_X + 498}, 836)`}>
          <rect x="8" y="10" width="454" height="580" rx="38" fill={ANIME.ink} />
          <rect x="0" y="0" width="454" height="580" rx="38" fill={ANIME.lavenderBg1} stroke={ANIME.ink} strokeWidth="6" />
          <rect x="26" y="34" width="402" height="66" rx="33" fill={ANIME.violet} stroke={ANIME.ink} strokeWidth="5" />
          <text x="227" y="79" textAnchor="middle" fill={ANIME.white} fontSize="34" fontWeight="900">
            SUNUM DOSYASI
          </text>
          <g transform="translate(227, 266)">
            <circle r="118" fill={ANIME.gold} opacity="0.28" />
            <path
              d="M -92 -106 L 30 -106 L 92 -44 L 92 104 L -92 104 Z"
              fill={ANIME.white}
              stroke={ANIME.ink}
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path d="M 30 -106 L 30 -44 L 92 -44" fill={ANIME.violet} stroke={ANIME.ink} strokeWidth="6" strokeLinejoin="round" />
            <rect x="-64" y="-12" width="128" height="52" rx="12" fill={ANIME.violet} stroke={ANIME.ink} strokeWidth="4.5" />
            <text x="0" y="24" textAnchor="middle" fill={ANIME.white} fontSize="28" fontWeight="900">
              .PPTX
            </text>
            <g transform="translate(72, 74) rotate(-14)">
              <rect x="-26" y="-14" width="52" height="54" rx="10" fill={ANIME.gold} stroke={ANIME.ink} strokeWidth="4.5" />
              <rect x="-14" y="-32" width="28" height="20" rx="4" fill="#CBD5E1" stroke={ANIME.ink} strokeWidth="4" />
            </g>
          </g>
          <text x="227" y="454" textAnchor="middle" fill={ANIME.violetDark} fontSize="36" fontWeight="900">
            Kayıtlı Hâli
          </text>
          <text x="227" y="502" textAnchor="middle" fill={ANIME.ink} fontSize="29" fontWeight="800">
            Bilgisayarda saklanır
          </text>
          {hitDosya && (
            <g transform={`translate(227, 544) scale(${Number(dosyaBadgeScale.toFixed(3))}) translate(-110, -22)`}>
              <rect width="220" height="44" rx="22" fill={ANIME.violet} stroke={ANIME.ink} strokeWidth="4" />
              <text x="110" y="30" textAnchor="middle" fill={ANIME.white} fontSize="22" fontWeight="900">
                ✓ KAYIT
              </text>
            </g>
          )}
        </g>

        <AnimeFooterTag stepLabel="1 / 4" />
      </g>

      {/* DUR! anında kısa beyaz impact flaşı */}
      {flashOpacity > 0 && (
        <rect width="1080" height="1920" fill={ANIME.white} opacity={Number(flashOpacity.toFixed(3))} />
      )}
    </svg>
  );
}

/**
 * Sahne 2 (v3 Split-Screen Manga Paneli):
 * Her hedef kitle geçişinde artan tonda pop SFX + spring VS patlaması + canlı maskot.
 */
export function ShortScene02HedefKitle(props: PreviewSceneProps) {
  const { thumbnail, sceneTime, isPlaying } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Arkadaşına', fallbackProgress: 0.45 },
    { phrase: 'müdüre', fallbackProgress: 0.72 },
  ]);

  useStageSfx(stage, isPlaying, sceneTime, !thumbnail, 0.42);
  const vsAge = cueAgeSec(props, 'Arkadaşına', 0.45, 0.5);
  const vsScale = stage >= 1 ? 0.92 + springPop(vsAge, 0.3) * 0.14 : 1;

  const trio = [
    { label: 'KONU', bg: ANIME.sky },
    { label: 'AMAÇ', bg: ANIME.mint },
    { label: 'HEDEF KİTLE', bg: ANIME.violet },
  ];

  return (
    <svg viewBox={SHORT_VIEWBOX} className="h-full w-full" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <AnimeStageBg
        topColor={ANIME.cyanBg1}
        bottomColor={ANIME.mintBg2}
        burstColor={ANIME.white}
        showSpeedLines={false}
      />
      <AnimeHeader tag="ALTIN KURAL" title="Kime Anlatacaksın?" tagBg={ANIME.sky} thumbnail={thumbnail} />

      {/* 3 kısa hazırlık etiketi */}
      <g transform={`translate(${SAFE_X}, 346)`}>
        {trio.map((item, idx) => (
          <g key={item.label} transform={`translate(${idx * 326}, 0)`}>
            <rect x="6" y="7" width="300" height="76" rx="24" fill={ANIME.ink} />
            <rect x="0" y="0" width="300" height="76" rx="24" fill={item.bg} stroke={ANIME.ink} strokeWidth="5.5" />
            <text x="150" y="49" textAnchor="middle" fill={ANIME.white} fontSize="29" fontWeight="900">
              {idx + 1}. {item.label}
            </text>
          </g>
        ))}
      </g>

      {/* Split-Screen Panel 1 (Sol): 5. Sınıf Arkadaşlarına */}
      <g transform="translate(56, 470)">
        <rect x="8" y="10" width="466" height="848" rx="34" fill={ANIME.ink} />
        <rect x="0" y="0" width="466" height="848" rx="34" fill={ANIME.mintBg1} stroke={ANIME.ink} strokeWidth="6" />

        <rect x="28" y="28" width="410" height="66" rx="33" fill={ANIME.mint} stroke={ANIME.ink} strokeWidth="5" />
        <text x="233" y="72" textAnchor="middle" fill={ANIME.white} fontSize="31" fontWeight="900">
          ARKADAŞINA (5.S)
        </text>

        <g transform="translate(46, 134)">
          <rect x="6" y="7" width="374" height="270" rx="24" fill={ANIME.ink} />
          <rect x="0" y="0" width="374" height="270" rx="24" fill={ANIME.yellowBg1} stroke={ANIME.ink} strokeWidth="5" />
          <circle cx="116" cy="136" r="76" fill="#38BDF8" stroke={ANIME.ink} strokeWidth="5" />
          <path d="M 86 112 Q 112 88 148 118 Q 134 162 96 156 Z" fill={ANIME.mint} stroke={ANIME.ink} strokeWidth="4" />
          <text x="282" y="114" textAnchor="middle" fill={ANIME.coralDark} fontSize="38" fontWeight="900">
            DÜNYAYI
          </text>
          <text x="282" y="158" textAnchor="middle" fill={ANIME.mintDark} fontSize="38" fontWeight="900">
            KORU!
          </text>
          <StarburstBadge cx={332} cy={228} label="★" fill={ANIME.gold} outerR={36} innerR={24} rotate={-10} fontSize={32} />
          <text x="28" y="240" fill={ANIME.ink} fontSize="24" fontWeight="900">
            Kısa • Eğlenceli
          </text>
        </g>

        <AnimeMascot
          cx={233}
          cy={618}
          scale={1.18}
          mood="happy"
          timeSec={sceneTime}
          hoodieColor={ANIME.mint}
          speaking={isPlaying && !thumbnail && stage < 2}
        />

        <rect x="52" y="762" width="362" height="58" rx="29" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="4.5" />
        <text x="233" y="801" textAnchor="middle" fill={ANIME.mintDark} fontSize="28" fontWeight="900">
          Renkli &amp; Büyük Görsel
        </text>
      </g>

      {/* Split-Screen Panel 2 (Sağ): Müdüre / Yetişkinlere */}
      <g transform="translate(558, 470)">
        <rect x="8" y="10" width="466" height="848" rx="34" fill={ANIME.ink} />
        <rect x="0" y="0" width="466" height="848" rx="34" fill={ANIME.cyanBg1} stroke={ANIME.ink} strokeWidth="6" />

        <rect x="28" y="28" width="410" height="66" rx="33" fill={ANIME.skyDark} stroke={ANIME.ink} strokeWidth="5" />
        <text x="233" y="72" textAnchor="middle" fill={ANIME.white} fontSize="31" fontWeight="900">
          MÜDÜRE / YETİŞKİN
        </text>

        <g transform="translate(46, 134)">
          <rect x="6" y="7" width="374" height="270" rx="24" fill={ANIME.ink} />
          <rect x="0" y="0" width="374" height="270" rx="24" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="5" />
          <text x="28" y="52" fill={ANIME.skyDark} fontSize="26" fontWeight="900">
            Çevre Bilinci Raporu
          </text>
          <line x1="28" y1="68" x2="346" y2="68" stroke="#CBD5E1" strokeWidth="3" />
          <rect x="52" y="168" width="48" height="60" rx="6" fill={ANIME.sky} stroke={ANIME.ink} strokeWidth="3" />
          <rect x="128" y="128" width="48" height="100" rx="6" fill={ANIME.skyDark} stroke={ANIME.ink} strokeWidth="3" />
          <rect x="204" y="102" width="48" height="126" rx="6" fill={ANIME.mintDark} stroke={ANIME.ink} strokeWidth="3" />
          <line x1="36" y1="228" x2="274" y2="228" stroke={ANIME.ink} strokeWidth="4" />
          <rect x="286" y="112" width="64" height="10" rx="5" fill="#94A3B8" />
          <rect x="286" y="138" width="52" height="10" rx="5" fill="#CBD5E1" />
          <rect x="286" y="164" width="60" height="10" rx="5" fill="#CBD5E1" />
        </g>

        <g transform="translate(233, 618)">
          <path d="M -84 128 C -88 52 -52 24 0 24 C 52 24 88 52 84 128 Z" fill="#1E293B" stroke={ANIME.ink} strokeWidth="6" />
          <polygon points="-24,24 24,24 0,98" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="4" />
          <polygon points="-9,40 9,40 13,98 0,114 -13,98" fill={ANIME.coral} stroke={ANIME.ink} strokeWidth="3.5" />
          <ellipse cx="0" cy="-46" rx="70" ry="64" fill={ANIME.skin} stroke={ANIME.ink} strokeWidth="6" />
          <path d="M -68 -66 C -58 -124 58 -124 68 -66 C 42 -84 -42 -84 -68 -66 Z" fill="#475569" stroke={ANIME.ink} strokeWidth="5" />
          <rect x="-48" y="-62" width="40" height="30" rx="8" fill={ANIME.white} fillOpacity="0.65" stroke={ANIME.ink} strokeWidth="5" />
          <rect x="8" y="-62" width="40" height="30" rx="8" fill={ANIME.white} fillOpacity="0.65" stroke={ANIME.ink} strokeWidth="5" />
          <line x1="-8" y1="-48" x2="8" y2="-48" stroke={ANIME.ink} strokeWidth="5" />
          <circle cx="-28" cy="-47" r="6" fill={ANIME.ink} />
          <circle cx="28" cy="-47" r="6" fill={ANIME.ink} />
          <path d="M -16 -14 L 16 -14" stroke={ANIME.ink} strokeWidth="5" strokeLinecap="round" />
        </g>

        <rect x="52" y="762" width="362" height="58" rx="29" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="4.5" />
        <text x="233" y="801" textAnchor="middle" fill={ANIME.skyDark} fontSize="28" fontWeight="900">
          Sade &amp; Resmî Dil
        </text>
      </g>

      {/* Merkez VS Patlaması */}
      <g transform={`translate(540, 880) scale(${Number(vsScale.toFixed(3))})`}>
        <StarburstBadge cx={0} cy={0} label="VS" fill={ANIME.gold} outerR={64} innerR={44} rotate={-6} fontSize={36} />
      </g>

      <MangaCard x={SAFE_X} y={1366} w={SAFE_W} h={104} fill={ANIME.gold} shadowOffset={7}>
        <text x={SAFE_W / 2} y="64" textAnchor="middle" fill={ANIME.ink} fontSize="34" fontWeight="900">
          Hedef kitle değişince tasarım da değişir!
        </text>
      </MangaCard>

      <AnimeFooterTag stepLabel="2 / 4" />
    </svg>
  );
}

/**
 * Sahne 3 (v3 Oyun Merdiveni):
 * Her basamakta artan nota pop SFX + iki basamak arasında parabolik zıplama yayı + iniş toz pufu!
 */
export function ShortScene03BesBolum(props: PreviewSceneProps) {
  const { thumbnail, sceneTime, isPlaying } = props;
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Başlık', fallbackProgress: 0.25 },
    { phrase: 'giriş', fallbackProgress: 0.42 },
    { phrase: 'gelişme', fallbackProgress: 0.56 },
    { phrase: 'kısa özet', fallbackProgress: 0.72 },
    { phrase: 'kaynakça', fallbackProgress: 0.86 },
  ]);

  useStageSfx(stage, isPlaying, sceneTime, !thumbnail, 0.42);

  const steps = [
    { no: '1', label: 'Başlık', x: 74, y: 1252, w: 300, color: ANIME.coral },
    { no: '2', label: 'Giriş', x: 224, y: 1054, w: 300, color: ANIME.amber },
    { no: '3', label: 'Gelişme', x: 374, y: 856, w: 320, color: ANIME.sky },
    { no: '4', label: 'Özet', x: 534, y: 658, w: 300, color: ANIME.mint },
    { no: '5', label: 'Kaynakça', x: 676, y: 460, w: 340, color: ANIME.violet },
  ];

  const activeIdx = Math.max(0, Math.min(steps.length - 1, stage - 1));
  const prevIdx = Math.max(0, activeIdx - 1);
  const currentStep = steps[activeIdx];
  const prevStep = steps[prevIdx];

  // Parabolic jump arc during the first 38% of each stage (instant when thumbnail)
  const jumpT = thumbnail || stage <= 1 ? 1 : Math.min(1, stageProgress / 0.36);
  const easeJump = 1 - Math.pow(1 - jumpT, 2.2);
  const fromX = prevStep.x + prevStep.w / 2;
  const fromY = prevStep.y - 98;
  const toX = currentStep.x + currentStep.w / 2;
  const toY = currentStep.y - 98;
  const arcLift = Number((Math.sin(jumpT * Math.PI) * 115).toFixed(2));

  const mascotX = fromX + (toX - fromX) * easeJump;
  const mascotY = fromY + (toY - fromY) * easeJump - arcLift;
  const idleHop = jumpT >= 1 ? Number((Math.abs(Math.sin(sceneTime * 4.2)) * -7).toFixed(2)) : 0;

  // Small cartoon dust puff right after landing on a new step
  const puffActive = !thumbnail && stage >= 2 && jumpT >= 0.96 && stageProgress < 0.62;
  const puffT = puffActive ? (stageProgress - 0.35) / 0.27 : 0;
  const puffOpacity = puffActive ? Math.max(0, 1 - puffT) * 0.7 : 0;

  return (
    <svg viewBox={SHORT_VIEWBOX} className="h-full w-full" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <AnimeStageBg
        topColor={ANIME.lavenderBg1}
        bottomColor={ANIME.yellowBg1}
        burstColor={ANIME.white}
        centerX={820}
        centerY={460}
      />
      <AnimeHeader tag="SÜPER YOLCULUK" title="5 Altın Durak!" tagBg={ANIME.violet} thumbnail={thumbnail} />

      <g transform="translate(954, 344)">
        <line x1="0" y1="0" x2="0" y2="118" stroke={ANIME.ink} strokeWidth="7" strokeLinecap="round" />
        <polygon points="0,4 74,28 0,56" fill={ANIME.gold} stroke={ANIME.ink} strokeWidth="4.5" strokeLinejoin="round" />
      </g>

      <path
        d="M 224 1252 L 374 1054 L 534 856 L 684 658 L 846 460"
        fill="none"
        stroke={ANIME.ink}
        strokeWidth="8"
        strokeDasharray="16 14"
        opacity="0.32"
      />

      {steps.map((st, idx) => {
        const reached = stage >= idx + 1;
        return (
          <g key={st.no} transform={`translate(${st.x}, ${st.y})`}>
            <rect x="8" y="10" width={st.w} height="114" rx="28" fill={ANIME.ink} />
            <rect
              x="0"
              y="0"
              width={st.w}
              height="114"
              rx="28"
              fill={reached ? st.color : ANIME.white}
              stroke={ANIME.ink}
              strokeWidth="6"
            />
            <circle
              cx="56"
              cy="57"
              r="34"
              fill={reached ? ANIME.white : st.color}
              stroke={ANIME.ink}
              strokeWidth="4.5"
            />
            <text
              x="56"
              y="71"
              textAnchor="middle"
              fill={reached ? ANIME.ink : ANIME.white}
              fontSize="38"
              fontWeight="900"
            >
              {st.no}
            </text>
            <text
              x="108"
              y="71"
              fill={reached ? ANIME.white : ANIME.ink}
              fontSize={st.label.length > 7 ? 38 : 42}
              fontWeight="900"
            >
              {st.label}
            </text>
          </g>
        );
      })}

      {/* İniş toz pufu */}
      {puffOpacity > 0 && (
        <g transform={`translate(${toX}, ${currentStep.y + 6})`} opacity={Number(puffOpacity.toFixed(2))}>
          <circle cx={-34 - puffT * 28} cy={-8 - puffT * 10} r={10 + puffT * 8} fill={ANIME.white} stroke={ANIME.ink} strokeWidth="3" />
          <circle cx={34 + puffT * 28} cy={-8 - puffT * 10} r={10 + puffT * 8} fill={ANIME.white} stroke={ANIME.ink} strokeWidth="3" />
        </g>
      )}

      {/* Parabolik zıplayan canlı chibi */}
      <AnimeMascot
        cx={Number(mascotX.toFixed(1))}
        cy={Number((mascotY + idleHop).toFixed(1))}
        scale={0.78}
        mood={stage >= 5 ? 'cheer' : 'idea'}
        timeSec={sceneTime}
        hoodieColor={currentStep.color}
        speaking={isPlaying && !thumbnail}
      />

      <MangaCard x={SAFE_X} y={1402} w={SAFE_W} h={88} fill={ANIME.gold} shadowOffset={7}>
        <text x={SAFE_W / 2} y="56" textAnchor="middle" fill={ANIME.ink} fontSize="34" fontWeight="900">
          Unutma: Önce kâğıtta taslak, sonra slayt!
        </text>
      </MangaCard>

      <AnimeFooterTag stepLabel="3 / 4" />
    </svg>
  );
}

/**
 * Sahne 4 (v3 Senaryo Kapıları):
 * Gerçek 3-2-1 dairesel geri sayım + her saniye tick SFX + patlayıp süzülen konfeti + spring B! rozeti.
 */
export function ShortScene04SoruCta(props: PreviewSceneProps) {
  const { thumbnail, sceneTime, isPlaying } = props;
  const reachedPause = hasReachedCue(props, 'Parmağınla göster', 0.48);
  const showAnswer = hasReachedCue(props, 'Cevap B', 0.72);

  const pauseAge = cueAgeSec(props, 'Parmağınla göster', 0.48, 2.4);
  const answerAge = cueAgeSec(props, 'Cevap B', 0.72, 2.2);

  const countdownActive = reachedPause && !showAnswer && !thumbnail;
  const countdownWindowSec = 2.4;
  const remainingFraction = countdownActive ? Math.max(0, 1 - pauseAge / countdownWindowSec) : 0;
  const countdownNum = countdownActive ? Math.max(1, Math.min(3, Math.ceil(remainingFraction * 3))) : 0;

  useCountdownTickSfx(countdownActive, countdownNum, isPlaying, sceneTime, 0.42);
  useCueSfx(showAnswer && !thumbnail, isPlaying, sceneTime, 'victory', 0.58);

  const ringRadius = 50;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringProgress = countdownActive ? remainingFraction : showAnswer ? 0 : 1;
  const bBadgeScale = showAnswer ? 0.65 + springPop(answerAge, 0.34) * 0.35 : 0;

  const confetti = [
    { x: 140, y: 420, vx: -90, vy: 210, c: ANIME.coral, r: -20 },
    { x: 240, y: 360, vx: -50, vy: 260, c: ANIME.gold, r: 30 },
    { x: 380, y: 340, vx: -20, vy: 190, c: ANIME.mint, r: 12 },
    { x: 700, y: 340, vx: 30, vy: 210, c: ANIME.sky, r: -16 },
    { x: 840, y: 360, vx: 60, vy: 250, c: ANIME.violet, r: -35 },
    { x: 930, y: 440, vx: 85, vy: 200, c: ANIME.sky, r: 18 },
    { x: 180, y: 560, vx: -70, vy: 180, c: ANIME.mint, r: 15 },
    { x: 900, y: 580, vx: 70, vy: 185, c: ANIME.coral, r: -25 },
  ];
  const confettiT = thumbnail ? 0.35 : Math.min(1, answerAge / 2.2);

  return (
    <svg viewBox={SHORT_VIEWBOX} className="h-full w-full" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <AnimeStageBg
        topColor={ANIME.mintBg1}
        bottomColor={ANIME.yellowBg2}
        burstColor={ANIME.white}
        centerX={540}
        centerY={540}
      />
      <AnimeHeader tag="SIRA SENDE!" title="Müdüre Hangisi?" tagBg={ANIME.mint} thumbnail={thumbnail} />

      {/* Patlayıp süzülen konfeti (doğru cevap açıldığında) */}
      {showAnswer && (
        <g>
          {confetti.map((cf, i) => {
            const cx = cf.x + cf.vx * confettiT;
            const cy = Number((cf.y + cf.vy * confettiT * confettiT - 40 * Math.sin(confettiT * Math.PI)).toFixed(2));
            const rot = cf.r + confettiT * (i % 2 === 0 ? 190 : -190);
            const op = confettiT > 0.78 ? Math.max(0.25, 1 - (confettiT - 0.78) * 3) : 1;
            return (
              <rect
                key={i}
                x={Number(cx.toFixed(1))}
                y={Number(cy.toFixed(1))}
                width="28"
                height="14"
                rx="4"
                fill={cf.c}
                stroke={ANIME.ink}
                strokeWidth="3"
                opacity={Number(op.toFixed(2))}
                transform={`rotate(${Number(rot.toFixed(1))} ${Number(cx.toFixed(1))} ${Number(cy.toFixed(1))})`}
              />
            );
          })}
        </g>
      )}

      {/* Ortada canlı chibi + 3-2-1 geri sayım halkası */}
      <AnimeMascot
        cx={540}
        cy={520}
        scale={1.1}
        mood={showAnswer ? 'cheer' : 'think'}
        timeSec={sceneTime}
        hoodieColor={showAnswer ? ANIME.mint : ANIME.amber}
        speaking={isPlaying && !thumbnail && !countdownActive}
      />
      {countdownActive && (
        <g transform="translate(760, 444)">
          <circle r={ringRadius} fill={ANIME.white} stroke={ANIME.ink} strokeWidth="5.5" />
          <circle
            r={ringRadius - 9}
            fill="none"
            stroke={countdownNum === 1 ? ANIME.coral : ANIME.amber}
            strokeWidth="12"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringCircumference * (1 - ringProgress)}
            strokeLinecap="round"
            transform="rotate(-90)"
          />
          <text y="16" textAnchor="middle" fill={countdownNum === 1 ? ANIME.coralDark : ANIME.ink} fontSize="48" fontWeight="900">
            {countdownNum}
          </text>
        </g>
      )}
      {showAnswer && (
        <g transform={`translate(810, 436) scale(${Number(bBadgeScale.toFixed(3))})`}>
          <StarburstBadge cx={0} cy={0} label="B!" fill={ANIME.gold} outerR={78} innerR={54} rotate={10} fontSize={48} />
        </g>
      )}

      {/* Kapı A: Dans eden emojiler */}
      <g transform="translate(64, 704)">
        <rect x="8" y="10" width="452" height="534" rx="40" fill={ANIME.ink} />
        <rect x="0" y="0" width="452" height="534" rx="40" fill={ANIME.pinkBg1} stroke={ANIME.ink} strokeWidth="6" />
        <circle cx="226" cy="78" r="44" fill={ANIME.coral} stroke={ANIME.ink} strokeWidth="5" />
        <text x="226" y="94" textAnchor="middle" fill={ANIME.white} fontSize="48" fontWeight="900">
          A
        </text>
        <rect x="52" y="150" width="348" height="236" rx="24" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="5" />
        <text x="150" y="250" textAnchor="middle" fontSize="64">
          🤪
        </text>
        <text x="292" y="242" textAnchor="middle" fontSize="62">
          🎉
        </text>
        <text x="224" y="346" textAnchor="middle" fontSize="62">
          🔥
        </text>
        <text x="226" y="452" textAnchor="middle" fill={ANIME.coralDark} fontSize="36" fontWeight="900">
          Dans eden
        </text>
        <text x="226" y="498" textAnchor="middle" fill={ANIME.ink} fontSize="36" fontWeight="900">
          emojiler
        </text>
      </g>

      {/* Kapı B: Sade yazı ve net grafik */}
      <g transform="translate(564, 704)">
        <rect x="8" y="10" width="452" height="534" rx="40" fill={ANIME.ink} />
        <rect
          x="0"
          y="0"
          width="452"
          height="534"
          rx="40"
          fill={showAnswer ? ANIME.mint : ANIME.cyanBg1}
          stroke={ANIME.ink}
          strokeWidth="6"
        />
        <circle cx="226" cy="78" r="44" fill={showAnswer ? ANIME.gold : ANIME.sky} stroke={ANIME.ink} strokeWidth="5" />
        <text
          x="226"
          y="94"
          textAnchor="middle"
          fill={showAnswer ? ANIME.ink : ANIME.white}
          fontSize="48"
          fontWeight="900"
        >
          B
        </text>
        <rect x="52" y="150" width="348" height="236" rx="24" fill={ANIME.white} stroke={ANIME.ink} strokeWidth="5" />
        <rect x="96" y="264" width="52" height="84" rx="8" fill={ANIME.sky} stroke={ANIME.ink} strokeWidth="4" />
        <rect x="176" y="220" width="52" height="128" rx="8" fill={ANIME.skyDark} stroke={ANIME.ink} strokeWidth="4" />
        <rect x="256" y="182" width="52" height="166" rx="8" fill={ANIME.mint} stroke={ANIME.ink} strokeWidth="4" />
        <line x1="78" y1="348" x2="334" y2="348" stroke={ANIME.ink} strokeWidth="5" />
        <text x="226" y="452" textAnchor="middle" fill={showAnswer ? ANIME.white : ANIME.skyDark} fontSize="36" fontWeight="900">
          Sade yazı &amp;
        </text>
        <text x="226" y="498" textAnchor="middle" fill={showAnswer ? ANIME.white : ANIME.ink} fontSize="36" fontWeight="900">
          net grafik
        </text>
      </g>

      {/* CTA Banner */}
      <MangaCard x={SAFE_X} y={1292} w={SAFE_W} h={184} fill={ANIME.gold}>
        <text x={SAFE_W / 2} y="76" textAnchor="middle" fill={ANIME.ink} fontSize="42" fontWeight="900">
          {showAnswer ? 'Doğru cevap B! Harikasın!' : 'Parmağınla göster! Hangisi?'}
        </text>
        <text x={SAFE_W / 2} y="136" textAnchor="middle" fill={ANIME.coralDark} fontSize="36" fontWeight="900">
          Konuyu ve testini Derstakip.net&apos;te çöz!
        </text>
      </MangaCard>

      <AnimeFooterTag stepLabel="4 / 4" />
    </svg>
  );
}
