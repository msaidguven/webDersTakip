'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AnalogClock, DKAB_COLORS, DkabBackground, DkabHeader, PersonFigure } from './shared';

/** SAHNE 5 — Beş vakit namaz ve manevi arınma (Irmak benzetmesi) */
export function Scene05RiverMetaphor(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const waveOffset = (sceneTime * 48) % 120;
  const prayerLabels = ['Sabah', 'Öğle', 'İkindi', 'Akşam', 'Yatsı'];
  const metaphorReached = hasReachedCue(props, 'kapısının önünden', 0.25);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Manevi arınma">
      <DkabBackground accent={DKAB_COLORS.sky} />
      <DkabHeader
        title="Manevi arınma"
        subtitle="Hadis-i şerifteki ırmak benzetmesi"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.sky}
      />

      {/* Landscape frame */}
      <g transform="translate(88, 134)">
        <clipPath id="scene05-river-clip">
          <rect width="1104" height="390" rx="28" />
        </clipPath>
        <rect width="1104" height="390" rx="28" fill="#E6F2FA" stroke={DKAB_COLORS.sky} strokeWidth="3" />
        <g clipPath="url(#scene05-river-clip)">
          {/* Calm hills */}
          <path d="M0 245 Q280 140 590 225 Q860 155 1104 220 L1104 390 L0 390 Z" fill="#C7E6DC" />
          {/* Sun warm glow */}
          <circle cx="940" cy="88" r="42" fill="#FDE68A" />
          {/* Gentle house by the river */}
          <g transform="translate(150, 128)">
            <rect x="0" y="54" width="150" height="96" rx="6" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.navy} strokeWidth="2.5" />
            <polygon points="-14,58 75,0 164,58" fill="#D97706" stroke="#92400E" strokeWidth="2.5" />
            <rect x="58" y="96" width="34" height="54" rx="4" fill={DKAB_COLORS.navy} />
            <rect x="18" y="76" width="26" height="24" rx="3" fill="#BFDBFE" stroke={DKAB_COLORS.navy} strokeWidth="2" />
            <rect x="106" y="76" width="26" height="24" rx="3" fill="#BFDBFE" stroke={DKAB_COLORS.navy} strokeWidth="2" />
          </g>
          {/* Trees */}
          {[370, 810, 990].map((tx, i) => (
            <g key={tx} transform={`translate(${tx}, ${196 + (i % 2) * 8})`}>
              <rect x="-6" y="18" width="12" height="40" rx="4" fill="#785A3D" />
              <circle cx="0" cy="0" r="28" fill="#0F766E" opacity="0.88" />
            </g>
          ))}

          {/* Flowing river band */}
          <rect x="0" y="274" width="1104" height="116" fill="#0EA5E9" opacity="0.82" />
          {[0, 1, 2, 3].map((row) => (
            <path
              key={row}
              d={`M${-120 + waveOffset} ${296 + row * 24} ` +
                Array.from({ length: 12 })
                  .map(() => `q 30 ${row % 2 === 0 ? -9 : 9} 60 0 q 30 ${row % 2 === 0 ? 9 : -9} 60 0`)
                  .join(' ')}
              fill="none"
              stroke="#E0F2FE"
              strokeWidth="4"
              strokeLinecap="round"
              opacity={0.75 - row * 0.12}
            />
          ))}

          {/* Respectful 5 daily washings / prayer stops along the river bank */}
          {prayerLabels.map((label, idx) => {
            const cx = 365 + idx * 145;
            const active = metaphorReached && idx <= Math.floor(lerp(0, 4.9, (sceneTime % 8) / 8));
            return (
              <g key={label} transform={`translate(${cx}, 268)`}>
                <circle r={active ? 22 : 18} cy="-38" fill={active ? DKAB_COLORS.gold : '#FFFFFF'} stroke={DKAB_COLORS.emerald} strokeWidth="3" />
                <text y="-32" textAnchor="middle" fill={active ? '#FFFFFF' : DKAB_COLORS.navy} fontSize="16" fontWeight="900">
                  {idx + 1}
                </text>
                <rect x="-42" y="-12" width="84" height="28" rx="12" fill="#FFFFFF" stroke={DKAB_COLORS.emerald} strokeWidth="2" />
                <text y="8" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="14" fontWeight="800">
                  {label}
                </text>
              </g>
            );
          })}
        </g>
      </g>

      {/* Bottom clear analogy card */}
      <g transform="translate(120, 558)">
        <rect width="1040" height="96" rx="24" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.sky} strokeWidth="3" />
        <text x="520" y="42" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="22" fontWeight="800">
          Su insanı maddî kirlerden nasıl temizlerse,
        </text>
        <text x="520" y="74" textAnchor="middle" fill={DKAB_COLORS.emerald} fontSize="21" fontWeight="700">
          beş vakit namaz da insanın manevi arınmasına vesile olur.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 6 — Abdest ve temizlik alışkanlığı */
export function Scene06WuduAndCleanliness(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const handsReached = hasReachedCue(props, 'eller', 0.2);
  const faceReached = hasReachedCue(props, 'yüz', 0.36);
  const feetReached = hasReachedCue(props, 'ayaklar', 0.5);
  const dropY = (sceneTime * 110) % 72;

  const steps = [
    { label: '1. Eller', desc: 'Düzenli el temizliği', active: handsReached, icon: 'hands' },
    { label: '2. Yüz', desc: 'Ferahlık ve özen', active: faceReached, icon: 'face' },
    { label: '3. Ayaklar', desc: 'Tam temizlik alışkanlığı', active: feetReached, icon: 'feet' },
  ] as const;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Abdest ve Temizlik">
      <DkabBackground accent={DKAB_COLORS.sky} />
      <DkabHeader
        title="Abdest ve Temizlik Alışkanlığı"
        subtitle="Namaz öncesi düzenli kişisel temizlik"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.sky}
      />

      {/* Top center animated faucet & water stream */}
      <g transform="translate(640, 146)">
        <rect x="-150" y="0" width="300" height="84" rx="26" fill={DKAB_COLORS.skySoft} stroke={DKAB_COLORS.sky} strokeWidth="3" />
        {/* Faucet silhouette */}
        <path d="M-92 42 L-30 42 Q-12 42 -12 60 L-12 72" fill="none" stroke={DKAB_COLORS.navy} strokeWidth="14" strokeLinecap="round" />
        <rect x="-64" y="20" width="28" height="10" rx="5" fill={DKAB_COLORS.emerald} />
        {/* Flowing water drops */}
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={-12 + (i - 1) * 8}
            cy={76 + ((dropY + i * 24) % 58)}
            r="5.5"
            fill={DKAB_COLORS.sky}
            opacity="0.88"
          />
        ))}
        <text x="58" y="38" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="22" fontWeight="900">
          Abdest
        </text>
        <text x="58" y="64" textAnchor="middle" fill={DKAB_COLORS.subdued} fontSize="16" fontWeight="700">
          Günde beş kez temizlik
        </text>
      </g>

      {/* Three clean step cards */}
      <g transform="translate(92, 286)">
        {steps.map((step, idx) => (
          <g key={step.label} transform={`translate(${idx * 378}, 0)`}>
            <rect
              width="340"
              height="268"
              rx="26"
              fill={DKAB_COLORS.cream}
              stroke={step.active ? DKAB_COLORS.sky : DKAB_COLORS.creamBorder}
              strokeWidth="3.5"
            />
            <circle cx="170" cy="100" r="56" fill={DKAB_COLORS.skySoft} stroke={DKAB_COLORS.sky} strokeWidth="2.5" />
            {step.icon === 'hands' && (
              <g transform="translate(170, 100)">
                <path d="M-24 18 L-24 -8 M-12 18 L-12 -18 M0 18 L0 -20 M12 18 L12 -16 M22 20 L22 -4" stroke={DKAB_COLORS.emerald} strokeWidth="7" strokeLinecap="round" />
                <path d="M-26 14 Q0 34 26 14" fill="none" stroke={DKAB_COLORS.sky} strokeWidth="4" strokeLinecap="round" />
              </g>
            )}
            {step.icon === 'face' && (
              <g transform="translate(170, 100)">
                <circle r="28" fill="#E7B996" stroke={DKAB_COLORS.navy} strokeWidth="2.5" />
                <circle cx="-9" cy="-4" r="3" fill={DKAB_COLORS.ink} />
                <circle cx="9" cy="-4" r="3" fill={DKAB_COLORS.ink} />
                <path d="M-10 11 Q0 18 10 11" fill="none" stroke={DKAB_COLORS.ink} strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="24" cy="-16" r="5" fill={DKAB_COLORS.sky} />
                <circle cx="-24" cy="10" r="4" fill={DKAB_COLORS.sky} />
              </g>
            )}
            {step.icon === 'feet' && (
              <g transform="translate(170, 100)">
                <ellipse cx="-14" cy="0" rx="13" ry="26" fill="#E7B996" stroke={DKAB_COLORS.navy} strokeWidth="2.5" />
                <ellipse cx="18" cy="4" rx="13" ry="24" fill="#E7B996" stroke={DKAB_COLORS.navy} strokeWidth="2.5" />
                <circle cx="0" cy="-28" r="5" fill={DKAB_COLORS.sky} />
                <circle cx="-26" cy="24" r="4.5" fill={DKAB_COLORS.sky} />
              </g>
            )}
            <text x="170" y="198" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="25" fontWeight="900">
              {step.label}
            </text>
            <text x="170" y="232" textAnchor="middle" fill={DKAB_COLORS.subdued} fontSize="18" fontWeight="600">
              {step.desc}
            </text>
          </g>
        ))}
      </g>

      <g transform="translate(260, 594)">
        <rect width="760" height="58" rx="22" fill={DKAB_COLORS.emerald} />
        <text x="380" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="800">
          Kişisel temizlik • Temizliğe özen
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 7 — Zaman disiplini */
export function Scene07TimeDiscipline(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const lineT = easeInOutCubic(cueProgress(props, 'belirli vakitlerinde', 0.08, 0.55, 1.2));
  const tasksReached = hasReachedCue(props, 'derslerini', 0.5);
  const prayerTimes = [
    { label: 'Sabah', x: 160, time: '06:00' },
    { label: 'Öğle', x: 400, time: '13:00' },
    { label: 'İkindi', x: 640, time: '16:30' },
    { label: 'Akşam', x: 880, time: '19:15' },
    { label: 'Yatsı', x: 1120, time: '20:45' },
  ];
  const tasks = [
    { title: 'Ders çalışma', color: DKAB_COLORS.emerald, x: 112 },
    { title: 'Dinlenme', color: DKAB_COLORS.sky, x: 382 },
    { title: 'Ödev yapma', color: DKAB_COLORS.gold, x: 652 },
    { title: 'Aileyle vakit', color: DKAB_COLORS.navy, x: 922 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Zamanı planlamak">
      <DkabBackground accent={DKAB_COLORS.gold} />
      <DkabHeader
        title="Zamanı planlamak"
        subtitle="Namaz vakitleri günlük düzene rehberlik eder"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.gold}
      />

      {/* Animated centerpiece clock */}
      <AnalogClock
        x={640}
        y={202}
        radius={68}
        hourAngle={180 + sceneTime * 18}
        minuteAngle={sceneTime * 140}
        accent={DKAB_COLORS.gold}
      />

      {/* Horizontal day timeline */}
      <g transform="translate(0, 356)">
        <line x1="120" y1="0" x2="1160" y2="0" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
        <line
          x1="120"
          y1="0"
          x2={lerp(120, 1160, lineT)}
          y2="0"
          stroke={DKAB_COLORS.gold}
          strokeWidth="10"
          strokeLinecap="round"
        />
        {prayerTimes.map((pt, idx) => (
          <g key={pt.label} transform={`translate(${pt.x}, 0)`}>
            <circle r="18" fill={lineT >= idx * 0.22 ? DKAB_COLORS.emerald : '#FFFFFF'} stroke={DKAB_COLORS.emerald} strokeWidth="4" />
            <text y="-32" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="20" fontWeight="800">
              {pt.label}
            </text>
            <text y="42" textAnchor="middle" fill={DKAB_COLORS.subdued} fontSize="16" fontWeight="700">
              {pt.time}
            </text>
          </g>
        ))}
      </g>

      {/* Daily student schedule blocks */}
      <text x="640" y="458" textAnchor="middle" fill={DKAB_COLORS.navy} fontSize="22" fontWeight="800">
        {tasksReached ? 'Bir Öğrencinin Düzenli Günlük Planı' : 'Günün Vakitlerini Takip Etmek'}
      </text>
      <g transform="translate(0, 488)">
        {tasks.map((task) => (
          <g key={task.title} transform={`translate(${task.x}, 0)`}>
            <rect width="246" height="96" rx="22" fill={DKAB_COLORS.cream} stroke={task.color} strokeWidth="3" />
            <rect x="20" y="24" width="10" height="48" rx="5" fill={task.color} />
            <text x="48" y="56" fill={DKAB_COLORS.ink} fontSize="22" fontWeight="800">
              {task.title}
            </text>
          </g>
        ))}
      </g>

      <text x="640" y="616" textAnchor="middle" fill={DKAB_COLORS.subdued} fontSize="18" fontWeight="700">
        Gün, yalnızca ibadet saatlerinden değil; dengeli ders, dinlenme ve aile zamanından oluşur.
      </text>
    </svg>
  );
}

/** SAHNE 8 — Sabır ve manevi direnç */
export function Scene08PatienceAndResilience(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const calmT = easeInOutCubic(cueProgress(props, 'sabırlı olmasına', 0.35, 0.78, 1.3));
  const zoom = lerp(1, 1.06, calmT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sabır ve dayanma gücü">
      <DkabBackground accent={DKAB_COLORS.emerald} />
      <DkabHeader
        title="Sabır ve dayanma gücü"
        subtitle="Zorluklar karşısında sakin kalabilmek"
        thumbnail={thumbnail}
        accent={DKAB_COLORS.emerald}
      />

      <g transform={`translate(640, 392) scale(${zoom}) translate(-640, -392)`}>
        <rect x="190" y="142" width="900" height="468" rx="32" fill={DKAB_COLORS.cream} stroke={DKAB_COLORS.emerald} strokeWidth="3" />
        {/* Study desk */}
        <rect x="260" y="454" width="760" height="24" rx="8" fill="#CBD5E1" />
        <rect x="300" y="478" width="22" height="100" rx="6" fill="#94A3B8" />
        <rect x="958" y="478" width="22" height="100" rx="6" fill="#94A3B8" />

        {/* Student transforming from worried to calm & focused */}
        <PersonFigure
          x={500}
          y={364}
          scale={1.32}
          shirtColor={calmT > 0.4 ? DKAB_COLORS.emerald : DKAB_COLORS.navy}
          expression={calmT > 0.4 ? 'happy' : 'worried'}
          headTilt={Number((Math.sin(sceneTime * 1.4) * 2).toFixed(2))}
        />

        {/* Open homework notebook with animated lines filling in */}
        <g transform="translate(650, 314)">
          <rect width="268" height="136" rx="14" fill="#FFFFFF" stroke={DKAB_COLORS.navy} strokeWidth="2.5" />
          <line x1="134" y1="0" x2="134" y2="136" stroke="#CBD5E1" strokeWidth="2" />
          {[0, 1, 2, 3].map((row) => (
            <rect
              key={row}
              x="22"
              y={26 + row * 24}
              width={86}
              height="8"
              rx="4"
              fill="#CBD5E1"
            />
          ))}
          {[0, 1, 2, 3].map((row) => (
            <rect
              key={`r-${row}`}
              x="156"
              y={26 + row * 24}
              width={lerp(20, 88, Math.max(0, calmT * 1.2 - row * 0.15))}
              height="8"
              rx="4"
              fill={DKAB_COLORS.emerald}
            />
          ))}
        </g>

        {/* Emotion transition badge */}
        <g transform="translate(360, 180)">
          <rect width="560" height="58" rx="22" fill={calmT > 0.4 ? DKAB_COLORS.emeraldSoft : DKAB_COLORS.goldSoft} stroke={calmT > 0.4 ? DKAB_COLORS.emerald : DKAB_COLORS.gold} strokeWidth="2.5" />
          <text x="280" y="37" textAnchor="middle" fill={DKAB_COLORS.ink} fontSize="22" fontWeight="800">
            {calmT > 0.4 ? 'Sakinleşip yeniden çalışmaya devam ediyor' : 'Zorlandığı ödevde önce duraklıyor...'}
          </text>
        </g>
      </g>
    </svg>
  );
}
