'use client';

import React from 'react';
import {
  clamp01,
  cueStage,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CircBackdrop,
  DS_COLORS,
  DS_FONT,
  OxygenLegend,
  SceneHeader,
  SimpleHeart,
  ThinkBadge,
  r2,
} from './shared';

/** Sahne 1: Merdivenin sırrı */
export function Scene01MerdivenSirri(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const st = cueStage(props, [
    { phrase: 'güm güm', fallbackProgress: 0.163 },
    { phrase: 'Cevabı birlikte', fallbackProgress: 0.758 },
  ]);

  const climbT = st.stage === 0 ? easeOutCubic(clamp01(st.stageProgress * 1.15)) : 1;
  const studentX = lerp(210, 560, climbT);
  const studentY = lerp(520, 315, climbT);
  const bob = st.stage === 0 ? Math.abs(Number(Math.sin(sceneTime * 11).toFixed(2))) * 12 : 0;

  const beatFreq = st.stage >= 1 ? 14 : 6;
  const heartScale = 1 + Math.max(0, Number(Math.sin(sceneTime * beatFreq).toFixed(2))) * (st.stage >= 1 ? 0.16 : 0.06);
  const showTitle = hasReachedCue(props, 'dolaşım sistemi', 0.919);

  if (props.thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Merdivenin sırrı">
        <CircBackdrop id="s01t" accent={DS_COLORS.rich} />
        <SimpleHeart cx={640} cy={360} scale={1.5} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Merdivenin sırrı">
      <CircBackdrop id="s01" accent={DS_COLORS.rich} />
      <SceneHeader
        title="Merdivenin Sırrı"
        subtitle={st.stage < 2 ? 'Kalbin neden birden hızlandı?' : 'Konumuz: Dolaşım Sistemi'}
      />

      {/* Stairs */}
      <g fontFamily={DS_FONT}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const sx = 180 + i * 76;
          const sy = 560 - i * 42;
          return (
            <g key={i}>
              <rect
                x={sx}
                y={sy}
                width="82"
                height={600 - sy}
                fill={i % 2 === 0 ? '#CBD5E1' : '#B8C7DC'}
                stroke="#64748B"
                strokeWidth="2"
              />
              <rect x={sx} y={sy} width="82" height="8" fill="#F8FBFF" fillOpacity="0.85" />
            </g>
          );
        })}
        {/* Landing */}
        <rect x="636" y="308" width="160" height="292" fill="#B8C7DC" stroke="#64748B" strokeWidth="2" />
      </g>

      {/* Stylized student */}
      <g transform={`translate(${r2(studentX)}, ${r2(studentY - bob)})`}>
        {/* Shadow */}
        <ellipse cx="0" cy="48" rx="28" ry="8" fill="#0F172A" fillOpacity="0.16" />
        {/* Legs */}
        <line
          x1="-6"
          y1="14"
          x2={r2(-16 + Number(Math.sin(sceneTime * 11).toFixed(2)) * (st.stage === 0 ? 14 : 0))}
          y2="46"
          stroke="#1E3A8A"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <line
          x1="8"
          y1="14"
          x2={r2(18 - Number(Math.sin(sceneTime * 11).toFixed(2)) * (st.stage === 0 ? 14 : 0))}
          y2="46"
          stroke="#1E3A8A"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Torso */}
        <rect x="-24" y="-44" width="48" height="64" rx="18" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.5" />
        {/* Beating heart glow on chest */}
        <circle
          cx="4"
          cy="-16"
          r={r2(10 * heartScale)}
          fill={DS_COLORS.rich}
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        {/* Head */}
        <circle cx="0" cy="-68" r="24" fill="#FDE6C4" stroke="#92400E" strokeWidth="2" />
        <path d="M-24,-74 C-22,-98 22,-98 24,-74 C12,-82 -12,-82 -24,-74 Z" fill="#1E293B" />
        <circle cx="8" cy="-69" r="3" fill="#0F172A" />
      </g>

      {/* Close-up heart panel on the right */}
      <g transform="translate(860, 175)" fontFamily={DS_FONT}>
        <rect
          width="368"
          height="360"
          rx="26"
          fill={DS_COLORS.card}
          fillOpacity="0.96"
          stroke={st.stage >= 1 ? DS_COLORS.rich : DS_COLORS.borderSoft}
          strokeWidth="3"
        />
        <SimpleHeart cx={184} cy={156} scale={0.95 * heartScale} />
        {st.stage >= 1 ? (
          <g>
            {[0, 1].map((ring) => {
              const pulse = (sceneTime * 1.9 + ring * 0.5) % 1;
              return (
                <circle
                  key={ring}
                  cx="184"
                  cy="156"
                  r={r2(90 + pulse * 55)}
                  fill="none"
                  stroke={DS_COLORS.rich}
                  strokeWidth="3"
                  opacity={r2(1 - pulse)}
                />
              );
            })}
          </g>
        ) : null}
        <text x="184" y="302" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="24" fontWeight="800">
          {showTitle ? 'Dolaşım Sistemi' : 'Güm güm güm! Neden?'}
        </text>
        <text x="184" y="334" textAnchor="middle" fill={DS_COLORS.muted} fontSize="16" fontWeight="600">
          {showTitle ? 'Cevabı birlikte bulacağız' : 'Aklında bir tahmin tut'}
        </text>
      </g>

      {st.stage === 1 && !showTitle ? <ThinkBadge x={430} y={608} /> : null}
    </svg>
  );
}

/** Sahne 2: Vücudun taşıma ağı */
export function Scene02TasimaAgi(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const st = cueStage(props, [
    { phrase: 'karbondioksit', fallbackProgress: 0.316 },
    { phrase: 'Bu taşıma işini', fallbackProgress: 0.637 },
  ]);

  const flowIn = (sceneTime * 0.6) % 1;
  const flowOut = (sceneTime * 0.6 + 0.5) % 1;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Vücudun taşıma ağı">
      <CircBackdrop id="s02" accent={DS_COLORS.poor} secondary={DS_COLORS.rich} />
      <SceneHeader title="Vücudun Taşıma Ağı" subtitle="Hücrelere getirir, hücrelerden götürür" accent={DS_COLORS.poor} />
      <OxygenLegend x={830} y={34} />

      {/* Body silhouette with vessels (Left) */}
      <g transform="translate(88, 180)" fontFamily={DS_FONT}>
        <rect width="310" height="410" rx="26" fill={DS_COLORS.card} fillOpacity="0.95" stroke={DS_COLORS.borderSoft} strokeWidth="2.5" />
        <g transform="translate(155, 198)">
          {/* Simple body */}
          <circle cx="0" cy="-126" r="28" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
          <path d="M-44,-88 Q0,-102 44,-88 L62,10 L40,18 L30,-40 L28,150 L6,150 L0,45 L-6,150 L-28,150 L-30,-40 L-40,18 L-62,10 Z" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Vessel network */}
          <path d="M0,-52 L0,40 M0,40 L-16,136 M0,40 L16,136 M-8,-46 L-44,4 M8,-46 L44,4" fill="none" stroke={DS_COLORS.rich} strokeWidth="4" strokeLinecap="round" />
          <path d="M6,-52 L6,40 M6,40 L-10,136 M6,40 L22,136 M12,-46 L48,4" fill="none" stroke={DS_COLORS.poor} strokeWidth="3" strokeLinecap="round" strokeDasharray="6 6" />
          {/* Heart */}
          <circle cx="-2" cy="-42" r="14" fill={DS_COLORS.rich} stroke="#FFFFFF" strokeWidth="2" />
        </g>
        <text x="155" y="384" textAnchor="middle" fill={DS_COLORS.body} fontSize="18" fontWeight="700">
          Tüm vücuda uzanan ağ
        </text>
      </g>

      {/* Center: Enlarged single cell */}
      <g transform="translate(650, 356)" fontFamily={DS_FONT}>
        <circle r="118" fill={DS_COLORS.accentSoft} stroke={DS_COLORS.accentDark} strokeWidth="3.5" />
        <circle r="38" fill="#FDE68A" stroke={DS_COLORS.accentDark} strokeWidth="2.5" />
        <text y="6" textAnchor="middle" fill={DS_COLORS.ink} fontSize="18" fontWeight="800">
          Hücre
        </text>

        {/* Incoming: O2, besin, hormon */}
        <g>
          <path d="M-210,-50 L-124,-22" stroke={DS_COLORS.rich} strokeWidth="4" strokeDasharray="8 6" />
          <circle cx={r2(lerp(-210, -124, flowIn))} cy={r2(lerp(-50, -22, flowIn))} r="11" fill={DS_COLORS.rich} />
          <rect x="-252" y="-138" width="218" height="72" rx="16" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="2.5" />
          <text x="-143" y="-108" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="16" fontWeight="800">
            Getirir
          </text>
          <text x="-143" y="-82" textAnchor="middle" fill={DS_COLORS.ink} fontSize="16" fontWeight="700">
            Oksijen • Besin • Hormon
          </text>
        </g>

        {/* Outgoing: CO2, atık */}
        {st.stage >= 1 ? (
          <g>
            <path d="M124,22 L210,50" stroke={DS_COLORS.poor} strokeWidth="4" strokeDasharray="8 6" />
            <circle cx={r2(lerp(124, 210, flowOut))} cy={r2(lerp(22, 50, flowOut))} r="11" fill={DS_COLORS.poor} />
            <rect x="44" y="66" width="218" height="72" rx="16" fill={DS_COLORS.poorSoft} stroke={DS_COLORS.poor} strokeWidth="2.5" />
            <text x="153" y="96" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="16" fontWeight="800">
              Götürür
            </text>
            <text x="153" y="122" textAnchor="middle" fill={DS_COLORS.ink} fontSize="16" fontWeight="700">
              Karbondioksit • Atık
            </text>
          </g>
        ) : null}
      </g>

      {/* Bottom: 3 main parts (Kalp • Damar • Kan) */}
      <g transform="translate(460, 520)" fontFamily={DS_FONT}>
        {[
          { label: 'Kalp', sub: 'Pompa', color: DS_COLORS.rich, bg: DS_COLORS.richSoft },
          { label: 'Damar', sub: 'Taşıma yolu', color: DS_COLORS.poor, bg: DS_COLORS.poorSoft },
          { label: 'Kan', sub: 'Taşıyıcı sıvı', color: DS_COLORS.accentDark, bg: DS_COLORS.accentSoft },
        ].map((item, i) => (
          <g key={item.label} transform={`translate(${i * 255}, 0)`}>
            <rect
              width="230"
              height="74"
              rx="18"
              fill={item.bg}
              stroke={st.stage >= 2 ? item.color : DS_COLORS.borderSoft}
              strokeWidth="3"
            />
            <text x="115" y="34" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="800">
              {item.label}
            </text>
            <text x="115" y="58" textAnchor="middle" fill={DS_COLORS.body} fontSize="15" fontWeight="600">
              {item.sub}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Sahne 3: Kalp: durmayan pompa */
export function Scene03KalpPompa(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const st = cueStage(props, [
    { phrase: 'Kasıldığında', fallbackProgress: 0.429 },
    { phrase: 'Gevşediğinde', fallbackProgress: 0.629 },
  ]);

  const contractCycle = Number(Math.sin(sceneTime * 3.8).toFixed(2));
  const scale = st.stage === 1 ? 0.9 + Math.max(0, contractCycle) * 0.08 : st.stage === 2 ? 1.04 : 1;
  const isPumping = st.stage === 1 || (st.stage >= 2 && contractCycle > 0.3);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kalp: durmayan pompa">
      <CircBackdrop id="s03" accent={DS_COLORS.rich} />
      <SceneHeader title="Kalp: Durmayan Pompa" subtitle="Göğüs boşluğunda, özel kas dokusu" />
      <OxygenLegend x={830} y={34} />

      {/* Thorax with lungs */}
      <g transform="translate(88, 178)" fontFamily={DS_FONT}>
        <rect width="580" height="420" rx="28" fill={DS_COLORS.card} fillOpacity="0.96" stroke={DS_COLORS.borderSoft} strokeWidth="2.5" />
        {/* Lungs */}
        <path d="M180,82 C110,94 82,190 96,280 C106,338 164,344 214,316 C236,304 236,120 180,82 Z" fill="#FECACA" fillOpacity="0.55" stroke="#DC2626" strokeWidth="2" />
        <path d="M400,82 C470,94 498,190 484,280 C474,338 416,344 366,316 C344,304 344,120 400,82 Z" fill="#FECACA" fillOpacity="0.55" stroke="#DC2626" strokeWidth="2" />
        <text x="155" y="218" textAnchor="middle" fill="#991B1B" fontSize="16" fontWeight="700">Akciğer</text>
        <text x="425" y="218" textAnchor="middle" fill="#991B1B" fontSize="16" fontWeight="700">Akciğer</text>

        {/* Heart slightly toward viewer's right (body's left) */}
        <SimpleHeart cx={306} cy={222} scale={scale} showLabels showFlow={isPumping} />

        {/* Pump cycle pill inside panel */}
        <rect x="130" y="352" width="320" height="44" rx="22" fill={st.stage === 1 ? DS_COLORS.richSoft : DS_COLORS.poorSoft} stroke={st.stage === 1 ? DS_COLORS.rich : DS_COLORS.poor} strokeWidth="2.5" />
        <text x="290" y="381" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="800">
          {st.stage === 1 ? 'Kasıl → pompala' : st.stage === 2 ? 'Gevşe → dol' : 'Özel kas dokusu'}
        </text>
      </g>

      {/* Right column: muscle magnifier + 2 clear cards */}
      <g transform="translate(716, 178)" fontFamily={DS_FONT}>
        <rect width="512" height="196" rx="24" fill={DS_COLORS.card} fillOpacity="0.96" stroke={DS_COLORS.rich} strokeWidth="2.5" />
        <text x="32" y="46" fill={DS_COLORS.richDark} fontSize="23" fontWeight="800">
          Özel Kas Dokusu
        </text>
        <text x="32" y="76" fill={DS_COLORS.body} fontSize="18" fontWeight="600">
          Ömür boyu yorulmadan kasılıp gevşer.
        </text>
        {/* Muscle fiber lines */}
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M32,${108 + i * 20} Q150,${98 + i * 20} 260,${108 + i * 20} T476,${108 + i * 20}`}
            fill="none"
            stroke={DS_COLORS.rich}
            strokeWidth={i % 2 === 0 ? 6 : 4}
            strokeOpacity={0.75}
          />
        ))}

        <g transform="translate(0, 224)">
          <rect width="246" height="196" rx="24" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="2.5" />
          <text x="123" y="54" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="24" fontWeight="800">
            Kasılma
          </text>
          <text x="123" y="102" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="700">
            Kalp küçülür
          </text>
          <text x="123" y="136" textAnchor="middle" fill={DS_COLORS.body} fontSize="18" fontWeight="600">
            Kan damarlara itilir
          </text>
        </g>
        <g transform="translate(266, 224)">
          <rect width="246" height="196" rx="24" fill={DS_COLORS.poorSoft} stroke={DS_COLORS.poor} strokeWidth="2.5" />
          <text x="123" y="54" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="24" fontWeight="800">
            Gevşeme
          </text>
          <text x="123" y="102" textAnchor="middle" fill={DS_COLORS.ink} fontSize="20" fontWeight="700">
            Kalp genişler
          </text>
          <text x="123" y="136" textAnchor="middle" fill={DS_COLORS.body} fontSize="18" fontWeight="600">
            İçine yeniden kan dolar
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Sahne 4: Nabzını bul */
export function Scene04NabziniBul(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const st = cueStage(props, [
    { phrase: 'Hissettiğin vuruş', fallbackProgress: 0.203 },
    { phrase: 'altmış ile yüz', fallbackProgress: 0.641 },
  ]);

  const waveX = (sceneTime * 190) % 520;
  const pulse = Math.max(0, Number(Math.sin(sceneTime * 5.2).toFixed(2)));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Nabzını bul">
      <CircBackdrop id="s04" accent={DS_COLORS.rich} />
      <SceneHeader title="Nabzını Bul" subtitle="Kanın atardamar duvarına yaptığı vuru etkisi" />

      {/* Wrist illustration */}
      <g transform="translate(88, 190)" fontFamily={DS_FONT}>
        <rect width="620" height="390" rx="28" fill={DS_COLORS.card} fillOpacity="0.96" stroke={DS_COLORS.borderSoft} strokeWidth="2.5" />
        {/* Arm */}
        <path d="M40,210 L480,210 C540,210 570,170 570,130 L570,290 C570,320 530,330 480,330 L40,330 Z" fill="#FDE6C4" stroke="#B45309" strokeWidth="2.5" />
        {/* Artery cross section */}
        <rect x="46" y="252" width="510" height="34" rx="17" fill="#FEE2E2" stroke={DS_COLORS.rich} strokeWidth="3" />
        {/* Pressure wave dot */}
        <circle cx={r2(60 + waveX)} cy="269" r={r2(11 + pulse * 5)} fill={DS_COLORS.rich} />
        {/* Two fingers gently pressing wrist */}
        <g transform={`translate(280, ${r2(110 + (st.stage >= 1 ? pulse * 6 : 0))})`}>
          <rect x="-32" y="0" width="28" height="140" rx="14" fill="#F8D2A4" stroke="#92400E" strokeWidth="2.5" />
          <rect x="4" y="8" width="28" height="132" rx="14" fill="#F8D2A4" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="-18" cy="144" r={r2(12 + pulse * 10)} fill="none" stroke={DS_COLORS.rich} strokeWidth="3" opacity={r2(pulse)} />
          <circle cx="18" cy="144" r={r2(12 + pulse * 10)} fill="none" stroke={DS_COLORS.rich} strokeWidth="3" opacity={r2(pulse)} />
        </g>
        <text x="310" y="72" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="800">
          İşaret ve orta parmağını bileğine bastır
        </text>
      </g>

      {/* Right info cards */}
      <g transform="translate(744, 190)" fontFamily={DS_FONT}>
        <rect width="484" height="176" rx="24" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="3" />
        <text x="242" y="54" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="28" fontWeight="800">
          Nabız
        </text>
        <text x="242" y="102" textAnchor="middle" fill={DS_COLORS.ink} fontSize="21" fontWeight="700">
          Atardamar duvarına
        </text>
        <text x="242" y="134" textAnchor="middle" fill={DS_COLORS.ink} fontSize="21" fontWeight="700">
          yapılan vuru etkisi
        </text>

        <g transform="translate(0, 204)">
          <rect width="484" height="186" rx="24" fill={DS_COLORS.accentSoft} stroke={DS_COLORS.accentDark} strokeWidth="3" />
          <text x="242" y="48" textAnchor="middle" fill={DS_COLORS.accentDark} fontSize="19" fontWeight="800">
            SAĞLIKLI YETİŞKİN • DİNLENME
          </text>
          <text x="242" y="114" textAnchor="middle" fill={DS_COLORS.ink} fontSize="54" fontWeight="900">
            60–100
          </text>
          <text x="242" y="154" textAnchor="middle" fill={DS_COLORS.body} fontSize="20" fontWeight="700">
            dakikada atım (genellikle)
          </text>
        </g>
      </g>

      {st.stage >= 2 ? <ThinkBadge x={400} y={612} label="Şimdi sen dene" /> : null}
    </svg>
  );
}

/** Sahne 5: Merdivenin cevabı */
export function Scene05MerdivenCevabi(props: PreviewSceneProps) {
  const { sceneTime } = props;
  const answerShown = hasReachedCue(props, 'Merdivenden sonra', 0.405, 2);
  const pulseFast = answerShown ? 10 : 4;

  const wavePath = Array.from({ length: 90 })
    .map((_, i) => {
      const x = 110 + i * 11.8;
      const t = i / 89;
      const freq = t < 0.45 ? 0.25 : 0.62;
      const phase = i * freq - sceneTime * (t < 0.45 ? 4 : 9);
      const y = 528 - Math.pow(Math.max(0, Number(Math.sin(phase).toFixed(2))), 6) * (t < 0.45 ? 28 : 52);
      return `${i === 0 ? 'M' : 'L'}${r2(x)},${r2(y)}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Merdivenin cevabı">
      <CircBackdrop id="s05" accent={DS_COLORS.rich} />
      <SceneHeader
        title="Merdivenin Cevabı"
        subtitle={answerShown ? 'Kaslar daha çok oksijen ister → kalp hızlanır' : 'Dinlenirken mi, merdivenden sonra mı?'}
      />

      {/* Two side-by-side panels */}
      <g transform="translate(88, 178)" fontFamily={DS_FONT}>
        <rect width="530" height="260" rx="26" fill={DS_COLORS.poorSoft} stroke={DS_COLORS.poor} strokeWidth="3" />
        <text x="265" y="48" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="24" fontWeight="800">
          Dinlenirken
        </text>
        <circle cx="150" cy="138" r="24" fill="#FDE6C4" stroke="#92400E" strokeWidth="2" />
        <rect x="128" y="164" width="44" height="58" rx="14" fill={DS_COLORS.poor} />
        <text x="345" y="138" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="700">
          Sakin ritim
        </text>
        <text x="345" y="172" textAnchor="middle" fill={DS_COLORS.body} fontSize="18" fontWeight="600">
          Oksijen ihtiyacı daha az
        </text>
      </g>

      <g transform="translate(662, 178)" fontFamily={DS_FONT}>
        <rect width="530" height="260" rx="26" fill={DS_COLORS.richSoft} stroke={DS_COLORS.rich} strokeWidth="3" />
        <text x="265" y="48" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="24" fontWeight="800">
          Merdivenden Sonra
        </text>
        <circle cx="150" cy="128" r="24" fill="#FDE6C4" stroke="#92400E" strokeWidth="2" />
        <rect x="128" y="154" width="44" height="58" rx="14" fill={DS_COLORS.rich} />
        <circle cx="150" cy="176" r={r2(9 + Math.max(0, Number(Math.sin(sceneTime * pulseFast).toFixed(2))) * 4)} fill="#FFFFFF" />
        <text x="345" y="134" textAnchor="middle" fill={DS_COLORS.ink} fontSize="22" fontWeight="800">
          {answerShown ? 'Daha hızlı ritim!' : 'Sence nasıl?'}
        </text>
        <text x="345" y="170" textAnchor="middle" fill={DS_COLORS.body} fontSize="18" fontWeight="600">
          {answerShown ? 'Kaslar daha çok O₂ ve enerji ister' : 'Tahminini düşün...'}
        </text>
      </g>

      {/* Pulse rhythm strip */}
      <g fontFamily={DS_FONT}>
        <rect x="88" y="466" width="1104" height="106" rx="22" fill={DS_COLORS.card} stroke={DS_COLORS.borderSoft} strokeWidth="2.5" />
        <path d={wavePath} fill="none" stroke={DS_COLORS.rich} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="280" y="556" textAnchor="middle" fill={DS_COLORS.poorDark} fontSize="16" fontWeight="700">
          Sakin ritim
        </text>
        <text x="900" y="556" textAnchor="middle" fill={DS_COLORS.richDark} fontSize="16" fontWeight="700">
          Hızlı ritim
        </text>
      </g>

      {!answerShown ? <ThinkBadge x={640} y={608} /> : null}
    </svg>
  );
}
