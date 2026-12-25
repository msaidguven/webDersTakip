'use client';

import React from 'react';
import { clamp01, cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  BottomBadge,
  MIRROR_COLORS,
  MeasureLine,
  MirrorLabBg,
  PlaneMirrorShape,
  RayArrow,
  SceneHeader,
  StudentFigure,
  r2,
} from './shared';

/** SAHNE 1 — Üç Ayna, Üç Farklı Görüntü */
export function Scene01UcAyna(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pNormal = easeOutCubic(cueProgress(props, 'normal', 0.04, 0.28, 0.8));
  const pSmall = easeOutCubic(cueProgress(props, 'küçücük', 0.24, 0.48, 0.8));
  const pBig = easeOutCubic(cueProgress(props, 'kocaman', 0.44, 0.68, 0.8));
  const showTitle = hasReachedCue(props, 'gizemi', 0.72);

  // Öğrenci koridorda üç aynanın önünden sırayla ilerler
  const walkX = lerp(240, 1020, easeInOutCubic(clamp01(props.progress * 1.15)));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Üç ayna üç farklı görüntü">
      <MirrorLabBg accent={MIRROR_COLORS.plane} />
      <SceneHeader
        title={showTitle ? 'AYNALAR' : 'Aynalar neden farklı gösterir?'}
        subtitle={showTitle ? 'Görüntüler neden farklı oluşur?' : 'Okul koridorundaki üç farklı ayna'}
        accent={MIRROR_COLORS.plane}
        thumbnail={thumbnail}
      />

      {/* Koridor zemini ve perspektif çizgisi */}
      <rect x="60" y="510" width="1160" height="108" rx="16" fill="#CBD5E1" fillOpacity="0.65" />
      <line x1="60" y1="510" x2="1220" y2="510" stroke="#94A3B8" strokeWidth="3" />

      {/* 3 Ayna paneli (sabit opacity: 1, renk kodlu) */}
      {[
        { x: 130, label: '1. Ayna', badge: 'Normal boy', color: MIRROR_COLORS.plane, bg: MIRROR_COLORS.planeSoft, scale: 0.78, bump: 0, active: pNormal },
        { x: 495, label: '2. Ayna', badge: 'Küçük görüntü', color: MIRROR_COLORS.convex, bg: MIRROR_COLORS.convexSoft, scale: 0.46, bump: 1, active: pSmall },
        { x: 860, label: '3. Ayna', badge: 'Büyük görüntü', color: MIRROR_COLORS.concave, bg: MIRROR_COLORS.concaveSoft, scale: 1.05, bump: -1, active: pBig },
      ].map((m) => (
        <g key={m.label} transform={`translate(${m.x}, 148)`}>
          <rect
            width="290"
            height="338"
            rx="24"
            fill={MIRROR_COLORS.cardBg}
            fillOpacity="0.96"
            stroke={m.color}
            strokeWidth="3"
          />
          {/* İç ayna yüzeyi */}
          <rect x="28" y="52" width="234" height="224" rx="18" fill={m.bg} stroke={m.color} strokeWidth="2.5" />
          {/* Yansıma çizgisi parıltısı */}
          <line x1="56" y1="74" x2="120" y2="138" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
          <line x1="80" y1="68" x2="136" y2="124" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
          {/* Ayna eğriliğini ima eden yan kenar */}
          {m.bump !== 0 && (
            <path
              d={m.bump > 0 ? 'M 262 66 Q 278 164 262 262' : 'M 262 66 Q 246 164 262 262'}
              fill="none"
              stroke={m.color}
              strokeWidth="3.5"
              opacity="0.7"
            />
          )}
          {/* Clip içinde öğrenci görüntüsü */}
          <g clipPath={`url(#ay-mclip-${m.x})`}>
            <StudentFigure
              x={145}
              feetY={m.scale > 0.9 ? 286 : 262}
              scale={m.scale}
              shirtColor={m.color}
              mirrored
            />
          </g>
          <defs>
            <clipPath id={`ay-mclip-${m.x}`}>
              <rect x="30" y="54" width="230" height="220" rx="16" />
            </clipPath>
          </defs>
          <text x="145" y="34" textAnchor="middle" fill={m.color} fontSize="18" fontWeight="900">
            {m.label}
          </text>
          <rect x="65" y="290" width="160" height="32" rx="16" fill={m.color} />
          <text x="145" y="311" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
            {m.badge}
          </text>
        </g>
      ))}

      {/* Koridorda ilerleyen öğrenci (silüet / gözlemci) */}
      <StudentFigure
        x={r2(walkX)}
        feetY={584}
        scale={0.62}
        shirtColor="#1E40AF"
        label="?"
        labelColor={MIRROR_COLORS.ink}
      />

      {!thumbnail && (
        <BottomBadge
          text={showTitle ? 'Bugün bu gizemi birlikte çözeceğiz!' : 'Üç farklı ayna → Üç farklı görüntü'}
          accent={MIRROR_COLORS.plane}
          width={560}
        />
      )}
    </svg>
  );
}

/** SAHNE 2 — Ayna Nedir? */
export function Scene02AynaNedir(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rayToObj = easeOutCubic(cueProgress(props, 'yansıtarak', 0.05, 0.35, 0.9));
  const rayToMirror = easeOutCubic(cueProgress(props, 'görüntüsünü', 0.25, 0.58, 0.9));
  const rayToEye = easeOutCubic(cueProgress(props, 'şeklidir', 0.45, 0.85, 0.9));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Ayna nedir">
      <MirrorLabBg accent={MIRROR_COLORS.plane} />
      <SceneHeader
        title="Ayna Nedir?"
        subtitle="Işığı büyük ölçüde yansıtan yüzey"
        accent={MIRROR_COLORS.plane}
        thumbnail={thumbnail}
      />

      {/* Laboratuvar masası */}
      <rect x="110" y="500" width="1060" height="22" rx="11" fill="#94A3B8" opacity="0.55" />

      {/* Işık kaynağı (lamba) */}
      <g transform="translate(210, 210)">
        <rect x="-56" y="-56" width="112" height="112" rx="28" fill={MIRROR_COLORS.raySoft} stroke={MIRROR_COLORS.ray} strokeWidth="3" />
        <circle cx="0" cy="-6" r="24" fill={MIRROR_COLORS.rayCore} stroke={MIRROR_COLORS.ray} strokeWidth="3" />
        <rect x="-12" y="18" width="24" height="14" rx="4" fill="#64748B" />
        <text x="0" y="88" textAnchor="middle" fill={MIRROR_COLORS.ink} fontSize="18" fontWeight="800">
          Işık kaynağı
        </text>
      </g>

      {/* Cisim (elma/top) */}
      <g transform="translate(460, 444)">
        <circle cx="0" cy="0" r="46" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
        <path d="M 0 -46 Q 10 -66 24 -62 Q 16 -46 0 -46 Z" fill="#16A34A" />
        <text x="0" y="88" textAnchor="middle" fill={MIRROR_COLORS.ink} fontSize="18" fontWeight="800">
          Cisim
        </text>
      </g>

      {/* Yansıtıcı ayna yüzeyi */}
      <g>
        <PlaneMirrorShape x={820} y1={170} y2={495} hatchSide="right" />
        <text x="820" y="538" textAnchor="middle" fill={MIRROR_COLORS.planeDark} fontSize="18" fontWeight="900">
          Yansıtıcı yüzey (Ayna)
        </text>
      </g>

      {/* Gözlemci göz */}
      <g transform="translate(1060, 240)">
        <rect x="-74" y="-52" width="148" height="104" rx="24" fill={MIRROR_COLORS.cardBg} stroke={MIRROR_COLORS.plane} strokeWidth="2.5" />
        <path d="M -44 0 Q 0 -32 44 0 Q 0 32 -44 0 Z" fill="#FFFFFF" stroke={MIRROR_COLORS.ink} strokeWidth="3" />
        <circle cx="-4" cy="0" r="14" fill={MIRROR_COLORS.plane} />
        <circle cx="-4" cy="0" r="6" fill="#0F172A" />
        <circle cx="2" cy="-5" r="3" fill="#FFFFFF" />
        <text x="0" y="76" textAnchor="middle" fill={MIRROR_COLORS.ink} fontSize="18" fontWeight="800">
          Gözlemci
        </text>
      </g>

      {/* Gerçek ışın yolu: Kaynak -> Cisim -> Ayna -> Göz */}
      <RayArrow x1={258} y1={246} x2={424} y2={412} t={rayToObj} />
      <RayArrow x1={498} y1={418} x2={816} y2={330} t={rayToMirror} />
      <RayArrow x1={816} y1={330} x2={1006} y2={244} t={rayToEye} />

      {/* Aynanın şekli vurgusu kartı */}
      <g transform="translate(120, 560)">
        <rect width="1040" height="58" rx="18" fill={MIRROR_COLORS.planeSoft} stroke={MIRROR_COLORS.plane} strokeWidth="2.5" />
        <text x="520" y="36" textAnchor="middle" fill={MIRROR_COLORS.ink} fontSize="20" fontWeight="800">
          Ayna = Işığı yansıtan yüzey  •  Yüzeyin şekli görüntüyü belirler
        </text>
      </g>

      {!thumbnail && (
        <BottomBadge
          text="Gelen ışık → Yansıyan ışık → Gözde oluşan görüntü"
          accent={MIRROR_COLORS.plane}
          width={620}
        />
      )}
    </svg>
  );
}

/** SAHNE 3 — Düz Ayna Nasıldır? */
export function Scene03DuzAyna(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = easeInOutCubic(cueProgress(props, 'Evlerimizde', 0.25, 0.92, 3.2));
  const showFlat = hasReachedCue(props, 'düzlem', 0.15);
  const offset = lerp(0, 72, Math.sin(moveT * Math.PI) >= 0 ? Number(Math.sin(moveT * Math.PI).toFixed(2)) : 0);
  const studentX = 430 + offset;
  const imageX = 640 + (640 - studentX);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Düz ayna nasıldır">
      <MirrorLabBg accent={MIRROR_COLORS.plane} />
      <SceneHeader
        title="Düz Ayna Nasıldır?"
        subtitle="Yansıtıcı yüzeyi tamamen düz olan aynalar"
        accent={MIRROR_COLORS.plane}
        thumbnail={thumbnail}
      />

      {/* Sahne çerçevesi */}
      <rect x="90" y="128" width="1100" height="456" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.plane} strokeWidth="2.5" />
      <line x1="130" y1="504" x2="1150" y2="504" stroke="#94A3B8" strokeWidth="3" />

      {/* Sol bölge etiketi */}
      <text x="360" y="176" textAnchor="middle" fill={MIRROR_COLORS.inkMuted} fontSize="18" fontWeight="800">
        GERÇEK ORTAM
      </text>
      {/* Sağ bölge etiketi */}
      <text x="920" y="176" textAnchor="middle" fill={MIRROR_COLORS.planeDark} fontSize="18" fontWeight="800">
        AYNADAKİ GÖRÜNTÜ
      </text>

      {/* Düz Ayna */}
      <PlaneMirrorShape x={640} y1={170} y2={504} hatchSide="right" />
      {showFlat && (
        <g transform="translate(550, 144)">
          <rect width="180" height="34" rx="17" fill={MIRROR_COLORS.plane} />
          <text x="90" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
            Düzlem ayna
          </text>
        </g>
      )}

      {/* Öğrenci */}
      <StudentFigure
        x={r2(studentX)}
        feetY={500}
        scale={1.08}
        shirtColor="#0284C7"
        label="Öğrenci"
        labelColor={MIRROR_COLORS.ink}
      />

      {/* Aynadaki simetrik görüntü */}
      <StudentFigure
        x={r2(imageX)}
        feetY={500}
        scale={1.08}
        shirtColor="#0EA5E9"
        opacity={0.86}
        dashed
        mirrored
        label="Simetrik görüntü"
        labelColor={MIRROR_COLORS.planeDark}
      />

      {/* Işık ışını */}
      <RayArrow x1={r2(studentX + 26)} y1={350} x2={636} y2={350} t={1} strokeWidth={3.5} />

      {!thumbnail && (
        <BottomBadge
          text="Evlerimizde ve okullarda kullanılan aynaların çoğu düzlem aynadır."
          accent={MIRROR_COLORS.plane}
          width={760}
        />
      )}
    </svg>
  );
}

/** SAHNE 4 — Düz Aynada Boy ve Uzaklık */
export function Scene04BoyUzaklik(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pHeight = easeOutCubic(cueProgress(props, 'boyuyla', 0.08, 0.36, 1.1));
  const pDist = easeOutCubic(cueProgress(props, 'uzaktaysa', 0.35, 0.62, 1.1));
  const pMove = easeInOutCubic(cueProgress(props, 'yaklaştığında', 0.58, 0.94, 2.2));

  const distancePx = lerp(290, 145, pMove);
  const studentX = 640 - distancePx;
  const imageX = 640 + distancePx;
  const distMeters = lerp(2.0, 1.0, pMove).toFixed(1).replace('.', ',');

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Düz aynada boy ve uzaklık">
      <MirrorLabBg accent={MIRROR_COLORS.plane} />
      <SceneHeader
        title="Düz Aynada Boy ve Uzaklık"
        subtitle="Görüntü düz • Boylar eşit • Uzaklıklar eşit"
        accent={MIRROR_COLORS.plane}
        thumbnail={thumbnail}
      />

      {/* Laboratuvar alanı */}
      <rect x="76" y="122" width="1128" height="466" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.plane} strokeWidth="2.5" />
      <line x1="110" y1="490" x2="1170" y2="490" stroke="#94A3B8" strokeWidth="3" />

      {/* Düz Ayna */}
      <PlaneMirrorShape x={640} y1={170} y2={490} hatchSide="right" />

      {/* Öğrenci */}
      <StudentFigure
        x={r2(studentX)}
        feetY={486}
        scale={1.06}
        shirtColor="#0284C7"
        label="Cisim"
        labelColor={MIRROR_COLORS.ink}
      />

      {/* Görüntü */}
      <StudentFigure
        x={r2(imageX)}
        feetY={486}
        scale={1.06}
        shirtColor="#0EA5E9"
        opacity={0.85}
        dashed
        mirrored
        label="Görüntü"
        labelColor={MIRROR_COLORS.planeDark}
      />

      {/* Boy ölçüm çizgileri (yan yana eşit) */}
      <MeasureLine x1={r2(studentX - 58)} y1={308} x2={r2(studentX - 58)} y2={486} label="h = 1,5 m" labelOffsetX={-6} labelOffsetY={0} t={pHeight} />
      <MeasureLine x1={r2(imageX + 58)} y1={308} x2={r2(imageX + 58)} y2={486} label="h = 1,5 m" labelOffsetX={6} labelOffsetY={0} t={pHeight} />

      {/* Uzaklık ölçüm çizgileri (aynaya eşit) */}
      <MeasureLine
        x1={r2(studentX)}
        y1={542}
        x2={640}
        y2={542}
        label={`d = ${distMeters} m`}
        color={MIRROR_COLORS.planeDark}
        labelOffsetY={-22}
        t={pDist}
      />
      <MeasureLine
        x1={640}
        y1={542}
        x2={r2(imageX)}
        y2={542}
        label={`d = ${distMeters} m`}
        color={MIRROR_COLORS.planeDark}
        labelOffsetY={-22}
        t={pDist}
      />

      {/* Üç sabit bilgi çipi (opacity: 1) */}
      <g transform="translate(150, 146)">
        {[
          { text: 'Görüntü düz', x: 0 },
          { text: 'Boylar eşit', x: 340 },
          { text: 'Uzaklıklar eşit', x: 680 },
        ].map((chip) => (
          <g key={chip.text} transform={`translate(${chip.x}, 0)`}>
            <rect width="300" height="44" rx="22" fill={MIRROR_COLORS.planeSoft} stroke={MIRROR_COLORS.plane} strokeWidth="2.5" />
            <text x="150" y="29" textAnchor="middle" fill={MIRROR_COLORS.planeDark} fontSize="18" fontWeight="900">
              ✓ {chip.text}
            </text>
          </g>
        ))}
      </g>

      {!thumbnail && (
        <BottomBadge
          text="Cisim aynaya yaklaşınca görüntü de aynı miktarda yaklaşır."
          accent={MIRROR_COLORS.plane}
          width={680}
        />
      )}
    </svg>
  );
}

/** SAHNE 5 — Düz Aynada Sağ ve Sol Simetrisi */
export function Scene05SagSolSimetri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const handRaise = easeOutCubic(cueProgress(props, 'kaldırdığında', 0.25, 0.65, 1.1));
  const showSymmetry = hasReachedCue(props, 'simetrik', 0.18);
  const showWarning = hasReachedCue(props, 'baş aşağı', 0.62);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Düz aynada sağ ve sol simetrisi">
      <MirrorLabBg accent={MIRROR_COLORS.plane} />
      <SceneHeader
        title="Sağ – Sol Simetrisi"
        subtitle="Görüntü baş aşağı değildir, simetriktir"
        accent={MIRROR_COLORS.plane}
        thumbnail={thumbnail}
      />

      <rect x="86" y="122" width="1108" height="466" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.plane} strokeWidth="2.5" />
      <line x1="120" y1="504" x2="1160" y2="504" stroke="#94A3B8" strokeWidth="3" />

      {/* Düz ayna */}
      <PlaneMirrorShape x={640} y1={170} y2={504} hatchSide="right" />

      {/* Öğrenci (sağ elinde kırmızı bileklik) */}
      <StudentFigure
        x={390}
        feetY={500}
        scale={1.16}
        shirtColor="#0284C7"
        handRaise={handRaise}
        braceletSide="right"
        label="Sağ elini kaldırıyor"
        labelColor={MIRROR_COLORS.ink}
      />

      {/* Aynadaki simetrik görüntü */}
      <StudentFigure
        x={890}
        feetY={500}
        scale={1.16}
        shirtColor="#0EA5E9"
        opacity={0.88}
        dashed
        mirrored
        handRaise={handRaise}
        braceletSide="left"
        label="Sol elini kaldırıyor gibi"
        labelColor={MIRROR_COLORS.planeDark}
      />

      {/* Simetri yön okları */}
      {showSymmetry && (
        <g>
          <path d="M 355 245 Q 640 165 925 245" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeDasharray="8 6" />
          <rect x="526" y="176" width="228" height="36" rx="18" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2.5" />
          <text x="640" y="200" textAnchor="middle" fill="#B91C1C" fontSize="16" fontWeight="900">
            Sağ ↔ Sol simetrisi
          </text>
        </g>
      )}

      {/* Baş aşağı değildir uyarısı */}
      {showWarning && (
        <g transform="translate(360, 540)">
          <rect width="560" height="40" rx="20" fill={MIRROR_COLORS.successSoft} stroke={MIRROR_COLORS.success} strokeWidth="2.5" />
          <text x="280" y="26" textAnchor="middle" fill="#065F46" fontSize="17" fontWeight="900">
            ✓ Düz aynada görüntü baş aşağı değildir!
          </text>
        </g>
      )}

      {!thumbnail && (
        <BottomBadge
          text="Sağ eldeki kırmızı bileklik görüntüde karşı tarafta görünür."
          accent={MIRROR_COLORS.plane}
          width={680}
        />
      )}
    </svg>
  );
}

/** SAHNE 6 — Ambulans Yazısı Neden Ters? */
export function Scene06Ambulans(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = easeInOutCubic(cueProgress(props, 'dikiz', 0.15, 0.72, 2.2));
  const showReadable = hasReachedCue(props, 'doğru', 0.55);
  const ambX = lerp(190, 240, moveT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Ambulans yazısı neden ters">
      <MirrorLabBg accent={MIRROR_COLORS.plane} />
      <SceneHeader
        title="Neden Ters Yazılır?"
        subtitle="Ambulans ve itfaiye araçlarında simetrik yazı"
        accent={MIRROR_COLORS.plane}
        thumbnail={thumbnail}
      />

      {/* Sol kart: Ambulansın önü (ters yazı) */}
      <g transform={`translate(${r2(ambX - 110)}, 148)`}>
        <rect width="460" height="390" rx="28" fill={MIRROR_COLORS.cardBg} stroke="#DC2626" strokeWidth="3" />
        <text x="230" y="42" textAnchor="middle" fill="#B91C1C" fontSize="20" fontWeight="900">
          AMBULANS ÖN GÖRÜNÜMÜ
        </text>
        {/* Özgün ambulans çizimi */}
        <g transform="translate(80, 96)">
          {/* Siren */}
          <rect x="112" y="-12" width="36" height="18" rx="6" fill="#EF4444" />
          <rect x="152" y="-12" width="36" height="18" rx="6" fill="#2563EB" />
          {/* Gövde */}
          <rect x="20" y="6" width="260" height="176" rx="28" fill="#FFFFFF" stroke="#334155" strokeWidth="4" />
          {/* Ön cam */}
          <rect x="44" y="28" width="212" height="68" rx="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          {/* Kırmızı şerit */}
          <rect x="20" y="108" width="260" height="40" fill="#DC2626" />
          {/* Simetrik/Ters yazı */}
          <g transform="translate(150, 136) scale(-1, 1)">
            <text x="0" y="0" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900" letterSpacing="2">
              AMBULANS
            </text>
          </g>
          {/* Farlar */}
          <circle cx="54" cy="164" r="10" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          <circle cx="246" cy="164" r="10" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          {/* Tekerlekler */}
          <rect x="44" y="182" width="44" height="24" rx="8" fill="#1E293B" />
          <rect x="212" y="182" width="44" height="24" rx="8" fill="#1E293B" />
        </g>
        <text x="230" y="346" textAnchor="middle" fill={MIRROR_COLORS.inkMuted} fontSize="16" fontWeight="700">
          Yazı simetrik (ters) yazılır • İtfaiyede de aynıdır
        </text>
      </g>

      {/* Yansıma oku */}
      <RayArrow x1={598} y1={340} x2={692} y2={340} t={1} color={MIRROR_COLORS.plane} coreColor="#BAE6FD" strokeWidth={6} />

      {/* Sağ kart: Dikiz aynası (okunabilir yazı) */}
      <g transform="translate(708, 148)">
        <rect width="480" height="390" rx="28" fill={MIRROR_COLORS.cardBg} stroke={MIRROR_COLORS.plane} strokeWidth="3" />
        <text x="240" y="42" textAnchor="middle" fill={MIRROR_COLORS.planeDark} fontSize="20" fontWeight="900">
          DİKİZ AYNASINDAKİ GÖRÜNTÜ
        </text>
        {/* Dikiz aynası çerçevesi */}
        <path d="M 240 68 L 240 106" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <rect x="52" y="106" width="376" height="176" rx="44" fill={MIRROR_COLORS.planeSoft} stroke="#0F172A" strokeWidth="8" />
        <rect x="66" y="120" width="348" height="148" rx="34" fill="#E0F2FE" stroke={MIRROR_COLORS.plane} strokeWidth="2.5" />
        {/* Aynada düz okunan AMBULANS */}
        <rect x="92" y="168" width="296" height="54" rx="12" fill="#DC2626" />
        <text x="240" y="205" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900" letterSpacing="3">
          AMBULANS
        </text>
        {showReadable && (
          <g transform="translate(120, 314)">
            <rect width="240" height="40" rx="20" fill={MIRROR_COLORS.successSoft} stroke={MIRROR_COLORS.success} strokeWidth="2.5" />
            <text x="120" y="26" textAnchor="middle" fill="#065F46" fontSize="17" fontWeight="900">
              ✓ Doğru ve hızlı okunur
            </text>
          </g>
        )}
      </g>

      {!thumbnail && (
        <BottomBadge
          text="Aynadaki sağ–sol simetrisi sayesinde yazı sürücüye düz görünür."
          accent={MIRROR_COLORS.plane}
          width={720}
        />
      )}
    </svg>
  );
}
