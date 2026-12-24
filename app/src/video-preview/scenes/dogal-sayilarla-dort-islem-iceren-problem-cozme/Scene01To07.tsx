'use client';

import React from 'react';
import { cueProgress, easeOutBack, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CableCarCabin,
  MathCard,
  NotebookBg,
  PALETTE,
  PillBadge,
  SceneHeader,
  StudentFigure,
} from './shared';

/** S1. Sekiz kişi aşağıda kaldı */
export function Scene01TeleferikMerak(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const tripT = cueProgress(props, 'yirmi iki', 0, 0.36, 2.2);
  const showWaiting = thumbnail || hasReachedCue(props, 'aşağıda', 0.28);
  const showQuestion = thumbnail || hasReachedCue(props, 'kaç sefer', 0.52);
  const waveT = props.sceneTime * 1.1;

  const cabinX = lerp(240, 1020, easeOutCubic(tripT));
  const cabinY = lerp(395, 225, easeOutCubic(tripT));

  return (
    <NotebookBg idPrefix="s1" ariaLabel="Teleferik istasyonu ve bekleyen 8 öğrenci">
      {/* Mountain / slope */}
      <path d="M 0 560 L 520 500 L 1280 260 L 1280 720 L 0 720 Z" fill="#E3D9C4" />
      <path d="M 0 560 L 520 500 L 1280 260" fill="none" stroke={PALETTE.navySoft} strokeWidth="3" opacity="0.35" />

      {/* Cable line */}
      <line x1="120" y1="365" x2="1160" y2="128" stroke={PALETTE.navy} strokeWidth="4" />

      {/* Top station */}
      <rect x="1030" y="135" width="150" height="160" rx="14" fill={PALETTE.paper} stroke={PALETTE.navy} strokeWidth="3" />
      <text x="1105" y="190" textAnchor="middle" fill={PALETTE.navy} fontSize="18" fontWeight="800">
        ZİRVE
      </text>
      <text x="1105" y="232" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="22" fontWeight="900">
        22. sefer
      </text>

      {/* Moving cable car */}
      <CableCarCabin x={cabinX} y={cabinY} label="11 kişilik" />

      {/* Bottom station platform */}
      <rect x="70" y="510" width="470" height="24" rx="10" fill={PALETTE.navySoft} />

      {/* Waiting 8 students */}
      {showWaiting && (
        <g>
          {Array.from({ length: 8 }).map((_, i) => (
            <StudentFigure
              key={i}
              x={118 + i * 52}
              y={496}
              scale={0.95}
              shirt={i % 2 === 0 ? PALETTE.given : PALETTE.asked}
              wave={waveT + i * 0.14}
            />
          ))}
          <PillBadge x={150} y={556} label="8 öğrenci bekliyor" tone="asked" fontSize={22} />
        </g>
      )}

      {/* Key info tags */}
      <PillBadge x={94} y={58} label="250 öğrenci · 11 kişilik" tone="given" fontSize={24} />
      {showQuestion && (
        <g transform="translate(94, 134)">
          <rect width="260" height="70" rx="20" fill={PALETTE.asked} stroke={PALETTE.navy} strokeWidth="3" />
          <text x="130" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="32" fontWeight="900">
            Kaç sefer?
          </text>
        </g>
      )}
    </NotebookBg>
  );
}

/** S2. Konu başlığı */
export function Scene02KonuBasligi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const mergeT = thumbnail ? 1 : easeOutCubic(cueProgress(props, 'cevabını', 0, 0.45, 2.0));
  const titleDone = thumbnail || hasReachedCue(props, 'problemi', 0.48);
  const ops = [
    { sym: '+', fromX: 200, color: PALETTE.given },
    { sym: '−', fromX: 460, color: PALETTE.asked },
    { sym: '×', fromX: 820, color: PALETTE.verified },
    { sym: '÷', fromX: 1080, color: PALETTE.navy },
  ];

  return (
    <NotebookBg idPrefix="s2" ariaLabel="Dört İşlemle Problem Çözme başlığı">
      {/* Cable line path */}
      <line x1="90" y1="260" x2="1190" y2="260" stroke={PALETTE.navy} strokeWidth="4" strokeDasharray="14 10" opacity="0.4" />

      {/* Four operation icons merging */}
      {ops.map((op, idx) => {
        const targetX = 490 + idx * 100;
        const cx = lerp(op.fromX, targetX, mergeT);
        return (
          <g key={op.sym} transform={`translate(${cx}, 260)`}>
            <circle r="38" fill={op.color} stroke={PALETTE.navy} strokeWidth="3" />
            <text x="0" y="13" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="900">
              {op.sym}
            </text>
          </g>
        );
      })}

      {/* Title card */}
      <g transform={`translate(180, ${titleDone ? 350 : 372})`} opacity={titleDone ? 1 : 0.92}>
        <rect width="920" height="150" rx="28" fill={PALETTE.paper} stroke={PALETTE.navy} strokeWidth="4" />
        <text x="460" y="70" textAnchor="middle" fill={PALETTE.navy} fontSize="48" fontWeight="900">
          Dört İşlemle Problem Çözme
        </text>
        <text x="460" y="114" textAnchor="middle" fill={PALETTE.givenText} fontSize="22" fontWeight="700">
          5. Sınıf · Matematik · Sayılar ve Nicelikler
        </text>
      </g>
    </NotebookBg>
  );
}

/** S3. Ne veriliyor, ne isteniyor? */
export function Scene03VerilenIstenen(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const show1 = thumbnail || hasReachedCue(props, 'bin yedi yüz', 0.14);
  const show2 = thumbnail || hasReachedCue(props, 'bin beş yüz', 0.30);
  const show3 = thumbnail || hasReachedCue(props, 'sekiz yüz', 0.46);
  const showPlus = thumbnail || hasReachedCue(props, 'Evet, toplama', 0.80);

  const boxes = [
    { label: '1. Sınıf', val: '1732', show: show1, x: 110 },
    { label: '2. Sınıf', val: '1583', show: show2, x: 375 },
    { label: '3. Sınıf', val: '875', show: show3, x: 640 },
  ];

  return (
    <NotebookBg idPrefix="s3" ariaLabel="Üç sınıfın atık pil kutuları">
      <SceneHeader title="Ne veriliyor, ne isteniyor?" tag="Verilen ve İstenen" />

      {/* Three battery boxes */}
      {boxes.map((b, i) => (
        <g key={b.label} transform={`translate(${b.x}, 210)`} opacity={b.show ? 1 : 0.2}>
          <rect width="210" height="200" rx="22" fill={PALETTE.givenBg} stroke={PALETTE.given} strokeWidth="3.5" />
          {/* Battery cap */}
          <rect x="75" y="-14" width="60" height="16" rx="6" fill={PALETTE.given} />
          <text x="105" y="64" textAnchor="middle" fill={PALETTE.givenText} fontSize="22" fontWeight="800">
            {b.label}
          </text>
          <text x="105" y="132" textAnchor="middle" fill={PALETTE.navy} fontSize="48" fontWeight="900">
            {b.show ? b.val : '—'}
          </text>
          {showPlus && i < 2 && (
            <text x="237" y="114" textAnchor="middle" fill={PALETTE.verified} fontSize="54" fontWeight="900">
              +
            </text>
          )}
        </g>
      ))}

      {/* Empty asked total box */}
      <g transform="translate(930, 195)">
        <rect width="250" height="230" rx="26" fill={PALETTE.askedBg} stroke={PALETTE.asked} strokeWidth="4" strokeDasharray="12 8" />
        <text x="125" y="54" textAnchor="middle" fill={PALETTE.askedText} fontSize="22" fontWeight="800">
          İstenen: toplam
        </text>
        <text x="125" y="148" textAnchor="middle" fill={PALETTE.asked} fontSize="76" fontWeight="900">
          {showPlus ? '+' : '?'}
        </text>
      </g>

      {/* Bottom tags */}
      <PillBadge x={110} y={500} label="Verilen: 1732, 1583, 875" tone="given" fontSize={24} />
      <PillBadge x={910} y={500} label="İstenen: toplam" tone="asked" fontSize={24} />
    </NotebookBg>
  );
}

/** S4. Problemi çiz ve anlat */
export function Scene04CizVeAnlat(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const bar1 = thumbnail ? 1 : easeOutCubic(cueProgress(props, 'uç uca', 0, 0.3, 1.4));
  const showTotal = thumbnail || hasReachedCue(props, 'tamamı', 0.25);
  const showExample = thumbnail || hasReachedCue(props, 'Örneğin', 0.72);

  // Proportional widths out of 1000 px (total 4190)
  const w1 = 413 * bar1;
  const w2 = 378 * bar1;
  const w3 = 209 * bar1;

  return (
    <NotebookBg idPrefix="s4" ariaLabel="Sayı şeridi ile problemi temsil etme">
      <SceneHeader title="Problemi çiz ve anlat" tag="Sayı Şeridi" />

      {/* Top total bracket */}
      {showTotal && (
        <g transform="translate(140, 210)">
          <path
            d="M 0 36 L 0 12 L 1000 12 L 1000 36"
            fill="none"
            stroke={PALETTE.asked}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="405" y="-22" width="190" height="50" rx="25" fill={PALETTE.askedBg} stroke={PALETTE.asked} strokeWidth="3" />
          <text x="500" y="12" textAnchor="middle" fill={PALETTE.askedText} fontSize="28" fontWeight="900">
            Toplam = ?
          </text>
        </g>
      )}

      {/* Bar model */}
      <g transform="translate(140, 275)">
        <rect x="0" y="0" width={w1} height="120" rx="14" fill={PALETTE.given} stroke={PALETTE.navy} strokeWidth="3" />
        {bar1 > 0.6 && (
          <text x={w1 / 2} y="71" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">
            1732
          </text>
        )}
        <rect x={w1 + 6} y="0" width={w2} height="120" rx="14" fill="#0F766E" stroke={PALETTE.navy} strokeWidth="3" />
        {bar1 > 0.6 && (
          <text x={w1 + 6 + w2 / 2} y="71" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">
            1583
          </text>
        )}
        <rect x={w1 + w2 + 12} y="0" width={w3} height="120" rx="14" fill={PALETTE.amber} stroke={PALETTE.navy} strokeWidth="3" />
        {bar1 > 0.6 && (
          <text x={w1 + w2 + 12 + w3 / 2} y="71" textAnchor="middle" fill="#FFFFFF" fontSize="32" fontWeight="900">
            875
          </text>
        )}
      </g>

      {/* Equation */}
      <MathCard x={330} y={455} w={620} h={96} tone="paper">
        <text x="310" y="61" textAnchor="middle" fill={PALETTE.navy} fontSize="38" fontWeight="900">
          1732 + 1583 + 875 = ?
        </text>
      </MathCard>

      {showExample && (
        <PillBadge x={250} y={590} label="Birleştir → toplamı bul" tone="verified" fontSize={22} width={780} />
      )}
    </NotebookBg>
  );
}

/** S5. Önce tahmin et */
export function Scene05TahminEt(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const r1 = thumbnail || hasReachedCue(props, 'bin yedi yüz', 0.25);
  const r2 = thumbnail || hasReachedCue(props, 'bin altı yüz', 0.42);
  const r3 = thumbnail || hasReachedCue(props, 'dokuz yüz', 0.56);
  const showSum = thumbnail || hasReachedCue(props, 'dört bin iki yüz', 0.72);

  const items = [
    { raw: '1732', round: '1700', done: r1, x: 110, dir: '↓' },
    { raw: '1583', round: '1600', done: r2, x: 465, dir: '↑' },
    { raw: '875', round: '900', done: r3, x: 820, dir: '↑' },
  ];

  return (
    <NotebookBg idPrefix="s5" ariaLabel="Yakın yüzlüğe yuvarlama ve tahmin">
      <SceneHeader title="Önce tahmin et" tag="Yakın Yüzlük" />

      {items.map((it) => (
        <g key={it.raw} transform={`translate(${it.x}, 205)`}>
          <rect width="340" height="220" rx="24" fill={PALETTE.paper} stroke={PALETTE.navy} strokeWidth="3" />
          <text x="170" y="64" textAnchor="middle" fill={PALETTE.muted} fontSize="34" fontWeight="800">
            {it.raw}
          </text>
          {/* Mini number line */}
          <line x1="50" y1="108" x2="290" y2="108" stroke={PALETTE.navy} strokeWidth="3" />
          <circle cx="95" cy="108" r="8" fill={PALETTE.given} />
          <circle cx="245" cy="108" r="8" fill={it.done ? PALETTE.asked : PALETTE.border} />
          <text x="170" y="176" textAnchor="middle" fill={it.done ? PALETTE.asked : PALETTE.muted} fontSize="48" fontWeight="900">
            {it.done ? `${it.round} ${it.dir}` : '…'}
          </text>
        </g>
      ))}

      {showSum && (
        <MathCard x={240} y={490} w={800} h={108} tone="asked">
          <text x="400" y="68" textAnchor="middle" fill={PALETTE.askedText} fontSize="42" fontWeight="900">
            1700 + 1600 + 900 = 4200
          </text>
        </MathCard>
      )}
    </NotebookBg>
  );
}

/** S6. Stratejiyi uygula */
export function Scene06StratejiyiUygula(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showStep1 = thumbnail || hasReachedCue(props, 'üç bin üç yüz', 0.30);
  const showStep2 = thumbnail || hasReachedCue(props, 'dört bin yüz doksan', 0.72);

  return (
    <NotebookBg idPrefix="s6" ariaLabel="Alt alta toplama adımları">
      <SceneHeader title="Stratejiyi uygula" tag="Alt Alta Toplama" />

      {/* Step 1 */}
      <MathCard x={130} y={195} w={450} h={340} tone="given">
        <text x="225" y="48" textAnchor="middle" fill={PALETTE.givenText} fontSize="22" fontWeight="800">
          1. Adım
        </text>
        <text x="330" y="128" textAnchor="end" fill={PALETTE.navy} fontSize="54" fontWeight="900">
          1732
        </text>
        <text x="130" y="196" textAnchor="middle" fill={PALETTE.given} fontSize="50" fontWeight="900">
          +
        </text>
        <text x="330" y="196" textAnchor="end" fill={PALETTE.navy} fontSize="54" fontWeight="900">
          1583
        </text>
        <line x1="95" y1="220" x2="355" y2="220" stroke={PALETTE.navy} strokeWidth="4" />
        <text x="330" y="286" textAnchor="end" fill={showStep1 ? PALETTE.verifiedText : PALETTE.muted} fontSize="56" fontWeight="900">
          {showStep1 ? '3315' : '?'}
        </text>
      </MathCard>

      {/* Arrow */}
      <text x="640" y="380" textAnchor="middle" fill={PALETTE.navy} fontSize="56" fontWeight="900">
        →
      </text>

      {/* Step 2 */}
      <MathCard x={700} y={195} w={450} h={340} tone={showStep2 ? 'verified' : 'paper'}>
        <text x="225" y="48" textAnchor="middle" fill={PALETTE.navySoft} fontSize="22" fontWeight="800">
          2. Adım
        </text>
        <text x="330" y="128" textAnchor="end" fill={PALETTE.navy} fontSize="54" fontWeight="900">
          3315
        </text>
        <text x="130" y="196" textAnchor="middle" fill={PALETTE.given} fontSize="50" fontWeight="900">
          +
        </text>
        <text x="330" y="196" textAnchor="end" fill={PALETTE.navy} fontSize="54" fontWeight="900">
          875
        </text>
        <line x1="95" y1="220" x2="355" y2="220" stroke={PALETTE.navy} strokeWidth="4" />
        <text x="330" y="286" textAnchor="end" fill={showStep2 ? PALETTE.verifiedText : PALETTE.muted} fontSize="56" fontWeight="900">
          {showStep2 ? '4190' : '?'}
        </text>
      </MathCard>

      {showStep2 && (
        <PillBadge x={430} y={575} label="Toplam: 4190 pil" tone="verified" fontSize={26} width={420} />
      )}
    </NotebookBg>
  );
}

/** S7. Sonuç mantıklı mı? */
export function Scene07SonucMantikliMi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showCheck = thumbnail || hasReachedCue(props, 'yakın', 0.34);
  const showLogic = thumbnail || hasReachedCue(props, 'tek bir sınıfın', 0.66);
  const pop = thumbnail ? 1 : easeOutBack(cueProgress(props, 'yakın', 0.3, 0.5, 0.8));

  return (
    <NotebookBg idPrefix="s7" ariaLabel="4190 ve 4200 karşılaştırması">
      <SceneHeader title="Sonuç mantıklı mı?" tag="Kontrol" tagColor={PALETTE.verified} tagBg={PALETTE.verifiedBg} tagText={PALETTE.verifiedText} />

      {/* Number line comparing 4190 and 4200 */}
      <g transform="translate(140, 235)">
        <line x1="0" y1="80" x2="1000" y2="80" stroke={PALETTE.navy} strokeWidth="5" strokeLinecap="round" />
        <text x="0" y="128" textAnchor="middle" fill={PALETTE.muted} fontSize="22" fontWeight="700">4000</text>
        <text x="1000" y="128" textAnchor="middle" fill={PALETTE.muted} fontSize="22" fontWeight="700">4300</text>

        {/* 4190 point */}
        <circle cx="633" cy="80" r="16" fill={PALETTE.verified} stroke={PALETTE.navy} strokeWidth="3" />
        <PillBadge x={533} y={-20} label="Sonuç: 4190" tone="verified" fontSize={22} width={200} />

        {/* 4200 point */}
        <circle cx="667" cy="80" r="16" fill={PALETTE.asked} stroke={PALETTE.navy} strokeWidth="3" />
        <PillBadge x={567} y={136} label="Tahmin: 4200" tone="asked" fontSize={22} width={200} />
      </g>

      {/* Verification badge */}
      {showCheck && (
        <g transform={`translate(390, 445) scale(${0.92 + 0.08 * pop})`}>
          <MathCard x={0} y={0} w={500} h={96} tone="verified">
            <text x="250" y="62" textAnchor="middle" fill={PALETTE.verifiedText} fontSize="42" fontWeight="900">
              4190 ≈ 4200 ✓
            </text>
          </MathCard>
        </g>
      )}

      {showLogic && (
        <PillBadge x={315} y={580} label="4190 > 1732 · Gerçek yaşama uygun" tone="given" fontSize={22} width={650} />
      )}
    </NotebookBg>
  );
}
