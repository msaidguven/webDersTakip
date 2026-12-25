'use client';

import React from 'react';
import { cueProgress, cueStage, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  BottomBadge,
  MIRROR_COLORS,
  MirrorLabBg,
  RayArrow,
  SceneHeader,
  SphericalMirrorShape,
  StudentFigure,
  r2,
} from './shared';

/** SAHNE 12 — Çukur Ayna Nasıldır? */
export function Scene12CukurAyna(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showInner = hasReachedCue(props, 'iç yüzeyi', 0.25);
  const separateT = easeInOutCubic(cueProgress(props, 'çukur ayna', 0.42, 0.9, 1.3));
  const arcShift = lerp(0, 200, separateT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Çukur ayna nasıldır">
      <MirrorLabBg accent={MIRROR_COLORS.concave} />
      <SceneHeader
        title="Çukur Ayna Nasıldır?"
        subtitle="Kürenin iç yüzeyi gibi çukur"
        accent={MIRROR_COLORS.concave}
        thumbnail={thumbnail}
      />

      {/* Küresel ayna sınıflandırma şeması */}
      <g transform="translate(86, 114)">
        <rect width="320" height="58" rx="18" fill={MIRROR_COLORS.cardBg} stroke={MIRROR_COLORS.inkMuted} strokeWidth="2.5" />
        <text x="160" y="36" textAnchor="middle" fill={MIRROR_COLORS.ink} fontSize="18" fontWeight="900">
          Küresel Aynalar
        </text>
        <rect x="350" y="0" width="210" height="58" rx="18" fill={MIRROR_COLORS.concaveSoft} stroke={MIRROR_COLORS.concave} strokeWidth="3" />
        <text x="455" y="36" textAnchor="middle" fill={MIRROR_COLORS.concaveDark} fontSize="17" fontWeight="900">
          ● Çukur ayna
        </text>
        <rect x="590" y="0" width="180" height="58" rx="18" fill={MIRROR_COLORS.convexSoft} stroke={MIRROR_COLORS.convex} strokeWidth="2.5" />
        <text x="680" y="36" textAnchor="middle" fill={MIRROR_COLORS.convexDark} fontSize="17" fontWeight="900">
          Tümsek ayna
        </text>
      </g>

      <rect x="86" y="192" width="1108" height="402" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.concave} strokeWidth="2.5" />

      {/* Sol: Küresel model */}
      <g transform="translate(380, 396)">
        <circle r="138" fill="#FAF5FF" stroke="#94A3B8" strokeWidth="3" strokeDasharray="10 8" />
        <circle r="6" fill="#475569" />
        <text x="0" y="28" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="800">
          Küre Merkezi (M)
        </text>
        {/* Vurgulu iç yüzey yayı */}
        <path
          d="M 98 -98 A 138 138 0 0 1 98 98"
          fill="none"
          stroke={MIRROR_COLORS.concave}
          strokeWidth={showInner ? 10 : 6}
          strokeLinecap="round"
        />
        <text x="0" y="176" textAnchor="middle" fill={MIRROR_COLORS.ink} fontSize="18" fontWeight="800">
          Kürenin iç yüzeyi
        </text>
      </g>

      {/* Ayrıştırılan çukur ayna */}
      <g transform={`translate(${r2(660 + arcShift)}, 396)`}>
        <SphericalMirrorShape type="concave" x={0} cy={0} halfHeight={132} bulge={42} />
        <text x="0" y="176" textAnchor="middle" fill={MIRROR_COLORS.concaveDark} fontSize="19" fontWeight="900">
          Çukur ayna
        </text>
        <RayArrow x1={-125} y1={-40} x2={-18} y2={-40} t={1} color={MIRROR_COLORS.concave} coreColor="#E9D5FF" strokeWidth={4} />
        <text x="-132" y="-34" textAnchor="end" fill={MIRROR_COLORS.concaveDark} fontSize="15" fontWeight="800">
          Yansıtıcı iç yüz
        </text>
      </g>

      {!thumbnail && (
        <BottomBadge
          text="Yansıtıcı yüzeyi kürenin iç yüzeyi gibi çukur olan aynadır."
          accent={MIRROR_COLORS.concave}
          width={680}
        />
      )}
    </svg>
  );
}

/** SAHNE 13 — Çukur Ayna Işığı Nasıl Yansıtır? */
export function Scene13CukurIsik(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const incomingT = easeOutCubic(cueProgress(props, 'yansıttıktan', 0.05, 0.42, 1.0));
  const reflectT = easeOutCubic(cueProgress(props, 'toplar', 0.36, 0.78, 1.2));
  const showFocus = hasReachedCue(props, 'odak noktası', 0.56);

  // Fiziksel odak noktası (F) aynanın önünde (solunda)
  const focus = { x: 560, y: 385 };
  const hitTop = { x: 874, y: 266 };
  const hitMid = { x: 924, y: 385 };
  const hitBot = { x: 874, y: 504 };

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Çukur ayna ışığı toplar">
      <MirrorLabBg accent={MIRROR_COLORS.concave} />
      <SceneHeader
        title="Çukur Ayna Işığı Nasıl Yansıtır?"
        subtitle="Paralel ışınlar odak noktasında toplanır"
        accent={MIRROR_COLORS.concave}
        thumbnail={thumbnail}
      />

      <rect x="86" y="122" width="1108" height="468" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.concave} strokeWidth="2.5" />

      {/* Asal eksen */}
      <line x1="150" y1="385" x2="1080" y2="385" stroke="#94A3B8" strokeWidth="2" strokeDasharray="8 6" />

      {/* Çukur ayna */}
      <SphericalMirrorShape type="concave" x={852} cy={385} halfHeight={164} bulge={52} />

      {/* Paralel gelen ışınlar */}
      <RayArrow x1={160} y1={266} x2={hitTop.x} y2={hitTop.y} t={incomingT} />
      <RayArrow x1={160} y1={385} x2={hitMid.x} y2={hitMid.y} t={incomingT} />
      <RayArrow x1={160} y1={504} x2={hitBot.x} y2={hitBot.y} t={incomingT} />

      {/* Yansıyıp F noktasında toplanan ışınlar */}
      <RayArrow x1={hitTop.x} y1={hitTop.y} x2={410} y2={442} t={reflectT} />
      <RayArrow x1={hitMid.x} y1={hitMid.y} x2={410} y2={385} t={reflectT} />
      <RayArrow x1={hitBot.x} y1={hitBot.y} x2={410} y2={328} t={reflectT} />

      {/* Odak noktası (F) */}
      {showFocus && (
        <g>
          <circle cx={focus.x} cy={focus.y} r="22" fill={MIRROR_COLORS.rayCore} opacity="0.45" />
          <circle cx={focus.x} cy={focus.y} r="10" fill={MIRROR_COLORS.ray} stroke="#FFFFFF" strokeWidth="3" />
          <g transform="translate(465, 292)">
            <rect width="190" height="44" rx="22" fill={MIRROR_COLORS.concaveSoft} stroke={MIRROR_COLORS.concave} strokeWidth="2.5" />
            <text x="95" y="28" textAnchor="middle" fill={MIRROR_COLORS.concaveDark} fontSize="16" fontWeight="900">
              Odak noktası (F)
            </text>
          </g>
        </g>
      )}

      {/* Sağ bilgi etiketi */}
      <g transform="translate(966, 152)">
        <rect width="204" height="72" rx="18" fill={MIRROR_COLORS.concaveSoft} stroke={MIRROR_COLORS.concave} strokeWidth="2.5" />
        <text x="102" y="34" textAnchor="middle" fill={MIRROR_COLORS.concaveDark} fontSize="20" fontWeight="900">
          Işık toplanır
        </text>
        <text x="102" y="57" textAnchor="middle" fill={MIRROR_COLORS.inkMuted} fontSize="14" fontWeight="700">
          Odaklama özelliği
        </text>
      </g>

      {!thumbnail && (
        <BottomBadge
          text="Paralel gelen ışınların toplandığı noktaya odak noktası denir."
          accent={MIRROR_COLORS.concave}
          width={680}
        />
      )}
    </svg>
  );
}

/** SAHNE 14 — Çukur Aynada Görüntü Neden Değişir? */
export function Scene14CukurKonum(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveAway = easeInOutCubic(cueProgress(props, 'Uzaklaştığında', 0.42, 0.88, 1.8));
  const isNear = !hasReachedCue(props, 'Uzaklaştığında', 0.56);
  const objX = lerp(690, 290, moveAway);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Çukur aynada görüntü konuma bağlıdır">
      <MirrorLabBg accent={MIRROR_COLORS.concave} />
      <SceneHeader
        title="Cismin Konumuna Bağlıdır"
        subtitle="Çukur aynada görüntü her zaman büyük değildir"
        accent={MIRROR_COLORS.concave}
        thumbnail={thumbnail}
      />

      <rect x="86" y="122" width="1108" height="466" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.concave} strokeWidth="2.5" />

      {/* Asal eksen */}
      <line x1="120" y1="450" x2="1120" y2="450" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="8 6" />
      <SphericalMirrorShape type="concave" x={820} cy={386} halfHeight={164} bulge={48} />

      {/* Odak noktası */}
      <circle cx="590" cy="450" r="6" fill={MIRROR_COLORS.concave} />
      <text x="590" y="480" textAnchor="middle" fill={MIRROR_COLORS.concaveDark} fontSize="15" fontWeight="900">
        Odak (F)
      </text>

      {/* Hareketli cisim */}
      <StudentFigure
        x={r2(objX)}
        feetY={450}
        scale={0.82}
        shirtColor="#1D4ED8"
        label={isNear ? 'Aynaya yakın' : 'Aynadan uzak'}
        labelColor={MIRROR_COLORS.ink}
      />

      {/* Görüntü durumu: yakınken düz ve büyük (arkada), uzaklaşınca ters (önde) */}
      {isNear ? (
        <StudentFigure
          x={1010}
          feetY={450}
          scale={1.22}
          shirtColor={MIRROR_COLORS.concave}
          opacity={0.9}
          dashed
          mirrored
          label="Düz ve büyük"
          labelColor={MIRROR_COLORS.concaveDark}
        />
      ) : (
        <StudentFigure
          x={500}
          feetY={450}
          scale={0.62}
          shirtColor={MIRROR_COLORS.concave}
          opacity={0.9}
          dashed
          flippedVertical
          label="Ters görüntü"
          labelColor={MIRROR_COLORS.concaveDark}
        />
      )}

      {/* Üst durum rozeti */}
      <g transform="translate(420, 146)">
        <rect width="440" height="46" rx="23" fill={MIRROR_COLORS.concaveSoft} stroke={MIRROR_COLORS.concave} strokeWidth="2.5" />
        <text x="220" y="30" textAnchor="middle" fill={MIRROR_COLORS.concaveDark} fontSize="18" fontWeight="900">
          {isNear ? 'Konum: Yakın → Düz ve büyük' : 'Konum: Uzak → Ters görüntü'}
        </text>
      </g>

      {!thumbnail && (
        <BottomBadge
          text="Görüntünün yönü ve boyutu cismin aynaya uzaklığına göre değişir."
          accent={MIRROR_COLORS.concave}
          width={720}
        />
      )}
    </svg>
  );
}

/** SAHNE 15 — Çukur Aynada Farklı Görüntüler (4 durum sırayla, üst üste yığılmadan) */
export function Scene15CukurDurumlar(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'ters ve büyük', fallbackProgress: 0.28 },
    { phrase: 'eşit boyda', fallbackProgress: 0.56 },
    { phrase: 'ters ve küçük', fallbackProgress: 0.78 },
  ]);

  const cases = [
    {
      title: '1. Düz ve büyük',
      desc: 'Cisim aynaya çok yakın',
      objX: 700,
      objScale: 0.78,
      imgX: 1005,
      imgScale: 1.18,
      flipped: false,
      rayEndX: 1005,
      rayEndY: 266,
    },
    {
      title: '2. Ters ve büyük',
      desc: 'Cisim biraz uzaklaştırıldı',
      objX: 540,
      objScale: 0.72,
      imgX: 290,
      imgScale: 1.04,
      flipped: true,
      rayEndX: 290,
      rayEndY: 542,
    },
    {
      title: '3. Ters ve eşit boyda',
      desc: 'Cisim uygun orta konumda',
      objX: 430,
      objScale: 0.78,
      imgX: 430,
      imgScale: 0.78,
      flipped: true,
      rayEndX: 430,
      rayEndY: 518,
    },
    {
      title: '4. Ters ve küçük',
      desc: 'Cisim aynadan çok uzak',
      objX: 240,
      objScale: 0.86,
      imgX: 585,
      imgScale: 0.52,
      flipped: true,
      rayEndX: 585,
      rayEndY: 492,
    },
  ];
  const current = cases[Math.min(stage, 3)];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Çukur aynada dört görüntü durumu">
      <MirrorLabBg accent={MIRROR_COLORS.concave} />
      <SceneHeader
        title="Çukur Aynada Farklı Görüntüler"
        subtitle={current.title}
        accent={MIRROR_COLORS.concave}
        thumbnail={thumbnail}
      />

      {/* Üst aşama göstergesi (sabit opacity, aktif olan koyu dolgulu) */}
      <g transform="translate(86, 114)">
        {cases.map((c, idx) => {
          const active = idx === stage;
          return (
            <g key={c.title} transform={`translate(${idx * 282}, 0)`}>
              <rect
                width="262"
                height="46"
                rx="23"
                fill={active ? MIRROR_COLORS.concave : MIRROR_COLORS.cardBg}
                stroke={MIRROR_COLORS.concave}
                strokeWidth="2.5"
              />
              <text
                x="131"
                y="29"
                textAnchor="middle"
                fill={active ? '#FFFFFF' : MIRROR_COLORS.concaveDark}
                fontSize="16"
                fontWeight="900"
              >
                {c.title}
              </text>
            </g>
          );
        })}
      </g>

      <rect x="86" y="180" width="1108" height="416" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.concave} strokeWidth="2.5" />
      <line x1="120" y1="408" x2="1140" y2="408" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="8 6" />
      <SphericalMirrorShape type="concave" x={820} cy={386} halfHeight={164} bulge={48} />

      {/* Odak (F) */}
      <circle cx="620" cy="408" r="6" fill={MIRROR_COLORS.concave} />
      <text x="620" y="434" textAnchor="middle" fill={MIRROR_COLORS.concaveDark} fontSize="14" fontWeight="900">
        F
      </text>

      {/* Örnek ışın çizgisi (cismin tepesinden aynaya ve görüntüye) */}
      <RayArrow x1={current.objX} y1={r2(408 - 140 * current.objScale)} x2={836} y2={r2(408 - 140 * current.objScale)} t={1} strokeWidth={3.2} />
      <RayArrow x1={836} y1={r2(408 - 140 * current.objScale)} x2={current.rayEndX} y2={current.rayEndY} t={1} strokeWidth={3.2} dashed={!current.flipped} />

      {/* Cisim */}
      <StudentFigure
        x={current.objX + (stage === 2 ? -54 : 0)}
        feetY={408}
        scale={current.objScale}
        shirtColor="#1D4ED8"
        label="Cisim"
        labelColor={MIRROR_COLORS.ink}
      />

      {/* Aktif görüntü */}
      <StudentFigure
        x={current.imgX + (stage === 2 ? 54 : 0)}
        feetY={408}
        scale={current.imgScale}
        shirtColor={MIRROR_COLORS.concave}
        opacity={0.92}
        dashed
        flippedVertical={current.flipped}
        mirrored={!current.flipped}
        label="Görüntü"
        labelColor={MIRROR_COLORS.concaveDark}
      />

      {!thumbnail && (
        <BottomBadge
          text={`${current.title} — ${current.desc}`}
          accent={MIRROR_COLORS.concave}
          width={640}
        />
      )}
    </svg>
  );
}

/** SAHNE 16 — Çukur Aynalar Nerede Kullanılır? */
export function Scene16CukurKullanim(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rSolar = easeOutCubic(cueProgress(props, 'Güneş fırınlarında', 0.62, 0.96, 1.1));
  const rTele = easeOutCubic(cueProgress(props, 'Teleskoplarda', 0.42, 0.72, 1.0));
  const rDent = hasReachedCue(props, 'dişçi', 0.05);
  const rMake = hasReachedCue(props, 'makyaj', 0.22);

  const items = [
    { x: 86, y: 124, title: 'Dişçi Aynası', desc: 'Dişin büyük görüntüsünü verir', badge: 'Büyütme', on: rDent, kind: 'dentist' as const },
    { x: 656, y: 124, title: 'Makyaj Aynası', desc: 'Yüz ayrıntılarını büyütür', badge: 'Büyütme', on: rMake, kind: 'makeup' as const },
    { x: 86, y: 374, title: 'Teleskop', desc: 'Uzak ışığı bir noktada toplar', badge: 'Işık toplama', on: rTele > 0, kind: 'telescope' as const },
    { x: 656, y: 374, title: 'Güneş Fırını', desc: 'Güneş ışınlarını odakta toplar', badge: 'Işık toplama', on: rSolar > 0, kind: 'solar' as const },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Çukur aynaların kullanım alanları">
      <MirrorLabBg accent={MIRROR_COLORS.concave} />
      <SceneHeader
        title="Çukur Aynanın Kullanım Alanları"
        subtitle="Büyütme ve ışığı odaklama gücü"
        accent={MIRROR_COLORS.concave}
        thumbnail={thumbnail}
      />

      {items.map((it) => (
        <g key={it.title} transform={`translate(${it.x}, ${it.y})`}>
          <rect width="538" height="224" rx="24" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.concave} strokeWidth="2.8" />
          <rect x="20" y="20" width="210" height="184" rx="18" fill={MIRROR_COLORS.concaveSoft} stroke={MIRROR_COLORS.concave} strokeWidth="2" />

          {it.kind === 'dentist' && (
            <g transform="translate(125, 112)">
              <line x1="-80" y1="68" x2="-12" y2="12" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
              <circle cx="0" cy="0" r="46" fill="#FFFFFF" stroke={MIRROR_COLORS.concave} strokeWidth="6" />
              <path d="M -18 -14 Q 0 -28 18 -14 Q 16 14 8 24 Q 0 10 -8 24 Q -16 14 -18 -14 Z" fill="#F1F5F9" stroke="#334155" strokeWidth="2.5" />
            </g>
          )}
          {it.kind === 'makeup' && (
            <g transform="translate(125, 108)">
              <rect x="-12" y="52" width="24" height="30" rx="6" fill="#64748B" />
              <rect x="-42" y="76" width="84" height="12" rx="6" fill="#334155" />
              <circle cx="0" cy="-6" r="56" fill="#FFFFFF" stroke={MIRROR_COLORS.concave} strokeWidth="6" />
              <circle cx="0" cy="-6" r="34" fill="#FED7AA" stroke="#9A3412" strokeWidth="2" />
              <circle cx="-11" cy="-12" r="3.5" fill="#0F172A" />
              <circle cx="11" cy="-12" r="3.5" fill="#0F172A" />
              <path d="M -9 4 Q 0 12 9 4" fill="none" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}
          {it.kind === 'telescope' && (
            <g transform="translate(46, 56)">
              <rect x="20" y="18" width="136" height="68" rx="18" fill="#334155" />
              <path d="M 140 24 Q 162 52 140 80" fill="none" stroke={MIRROR_COLORS.concaveBright} strokeWidth="6" />
              <RayArrow x1={8} y1={34} x2={146} y2={34} t={Math.max(0.25, rTele)} strokeWidth={3} />
              <RayArrow x1={8} y1={70} x2={146} y2={70} t={Math.max(0.25, rTele)} strokeWidth={3} />
              <RayArrow x1={146} y1={34} x2={72} y2={52} t={Math.max(0.25, rTele)} strokeWidth={2.8} />
              <RayArrow x1={146} y1={70} x2={72} y2={52} t={Math.max(0.25, rTele)} strokeWidth={2.8} />
              <circle cx="72" cy="52" r="6" fill={MIRROR_COLORS.rayCore} />
            </g>
          )}
          {it.kind === 'solar' && (
            <g transform="translate(42, 46)">
              {/* Çukur yansıtıcı */}
              <path d="M 28 118 Q 105 162 182 118" fill="none" stroke={MIRROR_COLORS.concave} strokeWidth="8" strokeLinecap="round" />
              {/* Odaktaki kap */}
              <rect x="86" y="70" width="38" height="24" rx="5" fill="#475569" />
              <circle cx="105" cy="96" r="10" fill={MIRROR_COLORS.rayCore} opacity={0.4 + rSolar * 0.5} />
              {/* Güneş ışınları */}
              <RayArrow x1={48} y1={6} x2={48} y2={128} t={Math.max(0.25, rSolar)} strokeWidth={3} />
              <RayArrow x1={162} y1={6} x2={162} y2={128} t={Math.max(0.25, rSolar)} strokeWidth={3} />
              <RayArrow x1={48} y1={128} x2={105} y2={96} t={Math.max(0.25, rSolar)} strokeWidth={2.8} />
              <RayArrow x1={162} y1={128} x2={105} y2={96} t={Math.max(0.25, rSolar)} strokeWidth={2.8} />
            </g>
          )}

          <text x="256" y="88" fill={MIRROR_COLORS.ink} fontSize="22" fontWeight="900">
            {it.title}
          </text>
          <text x="256" y="124" fill={MIRROR_COLORS.inkMuted} fontSize="17" fontWeight="700">
            {it.desc}
          </text>
          <rect x="256" y="148" width="146" height="34" rx="17" fill={MIRROR_COLORS.concave} />
          <text x="329" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            {it.badge}
          </text>
        </g>
      ))}

      {!thumbnail && (
        <BottomBadge
          text="Güneş fırını ışığı bir noktada toplayarak ısıtma sağlar."
          accent={MIRROR_COLORS.concave}
          width={640}
        />
      )}
    </svg>
  );
}
