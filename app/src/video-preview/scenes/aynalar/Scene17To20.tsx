'use client';

import React from 'react';
import { cueProgress, cueStage, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  BottomBadge,
  MIRROR_COLORS,
  MirrorLabBg,
  PlaneMirrorShape,
  RayArrow,
  SceneHeader,
  SphericalMirrorShape,
} from './shared';

/** SAHNE 17 — Üç Ayna Arasında Bilimsel Karşılaştırma */
export function Scene17Karsilastirma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rPlane = easeOutCubic(cueProgress(props, 'Düz ayna', 0.08, 0.36, 1.0));
  const rConvex = easeOutCubic(cueProgress(props, 'Tümsek ayna', 0.34, 0.66, 1.0));
  const rConcave = easeOutCubic(cueProgress(props, 'Çukur ayna', 0.62, 0.94, 1.0));

  const cols = [
    {
      x: 86,
      title: 'Düz Ayna',
      color: MIRROR_COLORS.plane,
      soft: MIRROR_COLORS.planeSoft,
      dark: MIRROR_COLORS.planeDark,
      surface: 'Düz',
      light: 'Yansıtır',
      image: 'Düz ve eşit boyda',
      t: rPlane,
      kind: 'plane' as const,
    },
    {
      x: 468,
      title: 'Tümsek Ayna',
      color: MIRROR_COLORS.convex,
      soft: MIRROR_COLORS.convexSoft,
      dark: MIRROR_COLORS.convexDark,
      surface: 'Dışa bombeli',
      light: 'Dağıtır',
      image: 'Daima düz ve küçük',
      t: rConvex,
      kind: 'convex' as const,
    },
    {
      x: 850,
      title: 'Çukur Ayna',
      color: MIRROR_COLORS.concave,
      soft: MIRROR_COLORS.concaveSoft,
      dark: MIRROR_COLORS.concaveDark,
      surface: 'İçe çukur',
      light: 'Toplar',
      image: 'Cismin konumuna bağlı',
      t: rConcave,
      kind: 'concave' as const,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Üç ayna karşılaştırması">
      <MirrorLabBg accent={MIRROR_COLORS.plane} />
      <SceneHeader
        title="Üç Ayna Arasında Karşılaştırma"
        subtitle="Yüzey şekli • Işık davranışı • Görüntü özelliği"
        accent={MIRROR_COLORS.plane}
        thumbnail={thumbnail}
      />

      {cols.map((col) => (
        <g key={col.title} transform={`translate(${col.x}, 122)`}>
          <rect width="344" height="476" rx="26" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={col.color} strokeWidth="3" />
          <rect x="22" y="20" width="300" height="46" rx="23" fill={col.color} />
          <text x="172" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="900">
            {col.title}
          </text>

          {/* Mini optik diyagram */}
          <rect x="22" y="84" width="300" height="176" rx="18" fill={col.soft} stroke={col.color} strokeWidth="2" />
          {col.kind === 'plane' && (
            <g>
              <PlaneMirrorShape x={232} y1={108} y2={236} hatchSide="right" />
              <RayArrow x1={52} y1={134} x2={228} y2={172} t={Math.max(0.3, col.t)} strokeWidth={3.5} />
              <RayArrow x1={228} y1={172} x2={52} y2={212} t={Math.max(0.3, col.t)} strokeWidth={3.5} />
            </g>
          )}
          {col.kind === 'convex' && (
            <g>
              <SphericalMirrorShape type="convex" x={234} cy={172} halfHeight={64} bulge={20} />
              <RayArrow x1={52} y1={138} x2={222} y2={138} t={Math.max(0.3, col.t)} strokeWidth={3.5} />
              <RayArrow x1={52} y1={206} x2={222} y2={206} t={Math.max(0.3, col.t)} strokeWidth={3.5} />
              <RayArrow x1={222} y1={138} x2={82} y2={98} t={Math.max(0.3, col.t)} strokeWidth={3.5} />
              <RayArrow x1={222} y1={206} x2={82} y2={244} t={Math.max(0.3, col.t)} strokeWidth={3.5} />
            </g>
          )}
          {col.kind === 'concave' && (
            <g>
              <SphericalMirrorShape type="concave" x={228} cy={172} halfHeight={64} bulge={22} />
              <RayArrow x1={52} y1={134} x2={236} y2={134} t={Math.max(0.3, col.t)} strokeWidth={3.5} />
              <RayArrow x1={52} y1={210} x2={236} y2={210} t={Math.max(0.3, col.t)} strokeWidth={3.5} />
              <RayArrow x1={236} y1={134} x2={122} y2={172} t={Math.max(0.3, col.t)} strokeWidth={3.5} />
              <RayArrow x1={236} y1={210} x2={122} y2={172} t={Math.max(0.3, col.t)} strokeWidth={3.5} />
              <circle cx="122" cy="172" r="6" fill={MIRROR_COLORS.rayCore} stroke={MIRROR_COLORS.ray} strokeWidth="2" />
            </g>
          )}

          {/* Özellik satırları */}
          {[
            { label: 'Yüzey', val: col.surface, y: 296 },
            { label: 'Işık', val: col.light, y: 356 },
            { label: 'Görüntü', val: col.image, y: 416 },
          ].map((row) => (
            <g key={row.label} transform={`translate(22, ${row.y - 18})`}>
              <rect width="300" height="48" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <text x="16" y="30" fill={MIRROR_COLORS.inkSubtle} fontSize="15" fontWeight="800">
                {row.label}:
              </text>
              <text x="284" y="30" textAnchor="end" fill={col.dark} fontSize="16" fontWeight="900">
                {row.val}
              </text>
            </g>
          ))}
        </g>
      ))}

      {!thumbnail && (
        <BottomBadge
          text="Aynanın yüzey şekli, ışığı ve görüntüyü doğrudan belirler."
          accent={MIRROR_COLORS.plane}
          width={640}
        />
      )}
    </svg>
  );
}

/** SAHNE 18 — Düşün ve Yorumla */
export function Scene18DusunYorumla(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAnswer = hasReachedCue(props, 'küçültse de', 0.6);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Düşün ve yorumla">
      <MirrorLabBg accent={MIRROR_COLORS.convex} />
      <SceneHeader
        title="Düşün ve Yorumla"
        subtitle="Sürücüler yan aynalarında düz ayna kullansaydı ne olurdu?"
        accent={MIRROR_COLORS.convex}
        thumbnail={thumbnail}
      />

      {/* Sol: Tümsek ayna geniş görüş alanı */}
      <g transform="translate(86, 128)">
        <rect width="538" height="364" rx="26" fill={MIRROR_COLORS.cardBg} stroke={MIRROR_COLORS.convex} strokeWidth="3" />
        <text x="269" y="42" textAnchor="middle" fill={MIRROR_COLORS.convexDark} fontSize="22" fontWeight="900">
          Tümsek Yan Ayna ✓
        </text>
        <rect x="24" y="64" width="490" height="240" rx="18" fill={MIRROR_COLORS.convexSoft} />
        {/* Geniş görüş konisi */}
        <polygon points="96,184 484,78 484,290" fill={MIRROR_COLORS.rayCore} opacity="0.45" />
        {/* Ayna ve araçlar */}
        <rect x="64" y="136" width="32" height="96" rx="10" fill="#1E293B" />
        <rect x="312" y="102" width="74" height="38" rx="10" fill="#2563EB" />
        <rect x="356" y="168" width="74" height="38" rx="10" fill="#059669" />
        <rect x="320" y="234" width="74" height="38" rx="10" fill="#EA580C" />
        <text x="269" y="338" textAnchor="middle" fill={MIRROR_COLORS.convexDark} fontSize="18" fontWeight="800">
          Geniş görüş alanı • Görüntüler küçük
        </text>
      </g>

      {/* Sağ: Düz ayna dar görüş alanı */}
      <g transform="translate(656, 128)">
        <rect width="538" height="364" rx="26" fill={MIRROR_COLORS.cardBg} stroke={MIRROR_COLORS.plane} strokeWidth="3" />
        <text x="269" y="42" textAnchor="middle" fill={MIRROR_COLORS.planeDark} fontSize="22" fontWeight="900">
          Düz Yan Ayna olsaydı...
        </text>
        <rect x="24" y="64" width="490" height="240" rx="18" fill={MIRROR_COLORS.planeSoft} />
        {/* Dar görüş konisi */}
        <polygon points="96,184 484,136 484,232" fill="#93C5FD" opacity="0.6" />
        {/* Ayna ve araçlar */}
        <rect x="64" y="136" width="32" height="96" rx="10" fill="#1E293B" />
        <rect x="312" y="88" width="74" height="38" rx="10" fill="#94A3B8" opacity="0.45" />
        <rect x="356" y="165" width="74" height="38" rx="10" fill="#059669" />
        <rect x="320" y="242" width="74" height="38" rx="10" fill="#94A3B8" opacity="0.45" />
        <text x="269" y="338" textAnchor="middle" fill={MIRROR_COLORS.danger} fontSize="18" fontWeight="800">
          Dar görüş alanı • Kör nokta artar
        </text>
      </g>

      {/* Düşünme süresi sonrası açılan cevap */}
      {showAnswer ? (
        <g transform="translate(86, 514)">
          <rect width="1108" height="96" rx="22" fill={MIRROR_COLORS.successSoft} stroke={MIRROR_COLORS.success} strokeWidth="3" />
          <text x="554" y="40" textAnchor="middle" fill="#065F46" fontSize="20" fontWeight="900">
            ✓ Tümsek aynalar görüntüyü küçültse de daha geniş bir alanı gösterir.
          </text>
          <text x="554" y="72" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="700">
            Düz ayna kullanılsaydı sürücüler çevredeki araçları fark etmekte zorlanırdı.
          </text>
        </g>
      ) : (
        <g transform="translate(290, 526)">
          <rect width="700" height="68" rx="34" fill={MIRROR_COLORS.raySoft} stroke={MIRROR_COLORS.ray} strokeWidth="3" />
          <text x="350" y="42" textAnchor="middle" fill="#92400E" fontSize="22" fontWeight="900">
            Düşünme zamanı... Görüş alanlarını karşılaştır!
          </text>
        </g>
      )}
    </svg>
  );
}

/** SAHNE 19 — Kısa Bilgi Kontrolü (3 soru, düşünme boşluğu + cue senkronu) */
export function Scene19BilgiKontrolu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'İkinci soru', fallbackProgress: 0.35 },
    { phrase: 'Son soru', fallbackProgress: 0.68 },
  ]);

  const ans1 = hasReachedCue(props, 'Doğru cevap B', 0.22);
  const ans2 = hasReachedCue(props, 'Doğru cevap A', 0.56);
  const ans3 = hasReachedCue(props, 'Doğru cevap C', 0.89);

  const questions = [
    {
      num: 'Soru 1 / 3',
      q: 'Görüntü her zaman düz ve cismin boyuyla eşitse bu hangi aynadır?',
      options: ['A) Çukur ayna', 'B) Düz ayna', 'C) Tümsek ayna'],
      correctIdx: 1,
      revealed: ans1,
      reason: 'Doğru cevap B: Düz aynada görüntü her zaman düz ve eşit boydadır.',
      accent: MIRROR_COLORS.plane,
    },
    {
      num: 'Soru 2 / 3',
      q: 'Mağazalarda daha geniş alanı görmek için hangi ayna kullanılır?',
      options: ['A) Tümsek ayna', 'B) Düz ayna', 'C) Çukur ayna'],
      correctIdx: 0,
      revealed: ans2,
      reason: 'Doğru cevap A: Tümsek ayna ışığı dağıtır ve geniş görüş alanı sağlar.',
      accent: MIRROR_COLORS.convex,
    },
    {
      num: 'Soru 3 / 3',
      q: 'Güneş ışınlarını bir noktada toplamak için hangi ayna kullanılır?',
      options: ['A) Düz ayna', 'B) Tümsek ayna', 'C) Çukur ayna'],
      correctIdx: 2,
      revealed: ans3,
      reason: 'Doğru cevap C: Çukur ayna paralel ışınları odak noktasında toplar.',
      accent: MIRROR_COLORS.concave,
    },
  ];
  const q = questions[Math.min(stage, 2)];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kısa bilgi kontrolü">
      <MirrorLabBg accent={q.accent} />
      <SceneHeader
        title="Kısa Bilgi Kontrolü"
        subtitle={q.num}
        accent={q.accent}
        thumbnail={thumbnail}
      />

      {/* Soru kartı */}
      <g transform="translate(130, 126)">
        <rect width="1020" height="474" rx="30" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={q.accent} strokeWidth="3.5" />
        <rect x="42" y="34" width="160" height="40" rx="20" fill={q.accent} />
        <text x="122" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">
          {q.num}
        </text>

        <foreignObject x="42" y="92" width="936" height="96">
          <div
            style={{
              color: MIRROR_COLORS.ink,
              fontSize: '30px',
              lineHeight: '1.3',
              fontWeight: 800,
              fontFamily: 'system-ui, -apple-system, sans-serif',
            }}
          >
            {q.q}
          </div>
        </foreignObject>

        {/* Seçenekler (baştan net opacity: 1) */}
        <g transform="translate(42, 206)">
          {q.options.map((opt, idx) => {
            const isCorrect = q.revealed && idx === q.correctIdx;
            return (
              <g key={opt} transform={`translate(${idx * 316}, 0)`}>
                <rect
                  width="298"
                  height="98"
                  rx="20"
                  fill={isCorrect ? MIRROR_COLORS.successSoft : '#FFFFFF'}
                  stroke={isCorrect ? MIRROR_COLORS.success : '#CBD5E1'}
                  strokeWidth={isCorrect ? 4 : 2.5}
                />
                <text
                  x="149"
                  y="58"
                  textAnchor="middle"
                  fill={isCorrect ? '#065F46' : MIRROR_COLORS.ink}
                  fontSize="24"
                  fontWeight="900"
                >
                  {isCorrect ? `✓ ${opt}` : opt}
                </text>
              </g>
            );
          })}
        </g>

        {/* Düşünme / Cevap bandı */}
        {q.revealed ? (
          <g transform="translate(42, 348)">
            <rect width="936" height="84" rx="20" fill={MIRROR_COLORS.successSoft} stroke={MIRROR_COLORS.success} strokeWidth="2.8" />
            <text x="468" y="50" textAnchor="middle" fill="#065F46" fontSize="22" fontWeight="900">
              {q.reason}
            </text>
          </g>
        ) : (
          <g transform="translate(220, 356)">
            <rect width="580" height="68" rx="34" fill={MIRROR_COLORS.raySoft} stroke={MIRROR_COLORS.ray} strokeWidth="2.8" />
            <text x="290" y="42" textAnchor="middle" fill="#92400E" fontSize="21" fontWeight="900">
              Hangisi doğru? Kısa bir süre düşün!
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

/** SAHNE 20 — Konu Özeti ve Kapanış */
export function Scene20OzetKapanis(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showClosing = hasReachedCue(props, 'Unutma', 0.7);
  const cards = [
    { x: 86, title: 'Düz Ayna', line1: 'Eşit ve düz görüntü', line2: 'Sağ–sol simetrisi', color: MIRROR_COLORS.plane, soft: MIRROR_COLORS.planeSoft, dark: MIRROR_COLORS.planeDark },
    { x: 468, title: 'Tümsek Ayna', line1: 'Küçük ve düz görüntü', line2: 'Geniş görüş alanı', color: MIRROR_COLORS.convex, soft: MIRROR_COLORS.convexSoft, dark: MIRROR_COLORS.convexDark },
    { x: 850, title: 'Çukur Ayna', line1: 'Konuma bağlı görüntü', line2: 'Işığı odakta toplar', color: MIRROR_COLORS.concave, soft: MIRROR_COLORS.concaveSoft, dark: MIRROR_COLORS.concaveDark },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Konu özeti ve kapanış">
      <MirrorLabBg accent={MIRROR_COLORS.plane} />
      <SceneHeader
        title="Konu Özeti"
        subtitle="Aynanın şekli görüntünün nasıl oluşacağını belirler"
        accent={MIRROR_COLORS.plane}
        thumbnail={thumbnail}
      />

      {/* Üç özet kart (sabit net opacity: 1) */}
      {cards.map((c) => (
        <g key={c.title} transform={`translate(${c.x}, 136)`}>
          <rect width="344" height="278" rx="26" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={c.color} strokeWidth="3.2" />
          <rect x="24" y="24" width="296" height="54" rx="27" fill={c.color} />
          <text x="172" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">
            {c.title}
          </text>
          <rect x="24" y="102" width="296" height="148" rx="18" fill={c.soft} stroke={c.color} strokeWidth="2" />
          <text x="172" y="160" textAnchor="middle" fill={MIRROR_COLORS.ink} fontSize="21" fontWeight="900">
            {c.line1}
          </text>
          <text x="172" y="204" textAnchor="middle" fill={c.dark} fontSize="19" fontWeight="800">
            {c.line2}
          </text>
        </g>
      ))}

      {/* Alt kapanış bandı (Ders Takip) */}
      <g transform="translate(130, 466)">
        <rect
          width="1020"
          height="160"
          rx="30"
          fill={MIRROR_COLORS.cardBg}
          stroke={showClosing ? MIRROR_COLORS.plane : MIRROR_COLORS.cardBorder}
          strokeWidth="3.5"
        />
        <text x="510" y="66" textAnchor="middle" fill={MIRROR_COLORS.planeDark} fontSize="42" fontWeight="900" letterSpacing="2">
          DERS TAKİP
        </text>
        <text x="510" y="108" textAnchor="middle" fill={MIRROR_COLORS.ink} fontSize="24" fontWeight="800">
          Öğren, keşfet, başar!
        </text>
        <text x="510" y="140" textAnchor="middle" fill={MIRROR_COLORS.inkSubtle} fontSize="16" fontWeight="700">
          6. Sınıf • Fen Bilimleri • Aynalar
        </text>
      </g>
    </svg>
  );
}
