'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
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

/** SAHNE 7 — Tümsek Ayna Nasıldır? */
export function Scene07TumsekAyna(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showClass = hasReachedCue(props, 'Küresel', 0.12);
  const separateT = easeInOutCubic(cueProgress(props, 'tümsek ayna', 0.42, 0.9, 1.4));
  const arcShift = lerp(0, 210, separateT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Tümsek ayna nasıldır">
      <MirrorLabBg accent={MIRROR_COLORS.convex} />
      <SceneHeader
        title="Tümsek Ayna Nasıldır?"
        subtitle="Kürenin dış yüzeyi gibi bombeli"
        accent={MIRROR_COLORS.convex}
        thumbnail={thumbnail}
      />

      {/* Küresel ayna sınıflandırma şeması */}
      {showClass && (
        <g transform="translate(86, 114)">
          <rect width="320" height="58" rx="18" fill={MIRROR_COLORS.cardBg} stroke={MIRROR_COLORS.inkMuted} strokeWidth="2.5" />
          <text x="160" y="36" textAnchor="middle" fill={MIRROR_COLORS.ink} fontSize="18" fontWeight="900">
            Küresel Aynalar
          </text>
          <rect x="350" y="0" width="180" height="58" rx="18" fill={MIRROR_COLORS.concaveSoft} stroke={MIRROR_COLORS.concave} strokeWidth="2.5" />
          <text x="440" y="36" textAnchor="middle" fill={MIRROR_COLORS.concaveDark} fontSize="17" fontWeight="900">
            Çukur ayna
          </text>
          <rect x="560" y="0" width="210" height="58" rx="18" fill={MIRROR_COLORS.convexSoft} stroke={MIRROR_COLORS.convex} strokeWidth="3" />
          <text x="665" y="36" textAnchor="middle" fill={MIRROR_COLORS.convexDark} fontSize="17" fontWeight="900">
            ● Tümsek ayna
          </text>
        </g>
      )}

      {/* Ana çalışma paneli */}
      <rect x="86" y="192" width="1108" height="402" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.convex} strokeWidth="2.5" />

      {/* Sol: Küresel model */}
      <g transform="translate(380, 396)">
        <circle r="138" fill="#FFF7ED" stroke="#94A3B8" strokeWidth="3" strokeDasharray="10 8" />
        <circle r="6" fill="#475569" />
        <text x="0" y="28" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="800">
          Küre Merkezi (M)
        </text>
        {/* Vurgulu dış yüzey yayı */}
        <path d="M -98 -98 A 138 138 0 0 0 -98 98" fill="none" stroke={MIRROR_COLORS.convex} strokeWidth="10" strokeLinecap="round" />
        <text x="0" y="176" textAnchor="middle" fill={MIRROR_COLORS.ink} fontSize="18" fontWeight="800">
          Kürenin dış yüzeyi
        </text>
      </g>

      {/* Ayrıştırılan tümsek ayna */}
      <g transform={`translate(${r2(650 + arcShift)}, 396)`}>
        <SphericalMirrorShape type="convex" x={0} cy={0} halfHeight={132} bulge={36} />
        <text x="0" y="176" textAnchor="middle" fill={MIRROR_COLORS.convexDark} fontSize="19" fontWeight="900">
          Tümsek ayna
        </text>
        {/* Yansıtıcı yüz oku */}
        <RayArrow x1={-125} y1={-40} x2={-42} y2={-40} t={1} color={MIRROR_COLORS.convex} coreColor="#FED7AA" strokeWidth={4} />
        <text x="-132" y="-34" textAnchor="end" fill={MIRROR_COLORS.convexDark} fontSize="15" fontWeight="800">
          Yansıtıcı dış yüz
        </text>
      </g>

      {!thumbnail && (
        <BottomBadge
          text="Yansıtıcı yüzeyi kürenin dış yüzeyi gibi olan aynaya tümsek ayna denir."
          accent={MIRROR_COLORS.convex}
          width={760}
        />
      )}
    </svg>
  );
}

/** SAHNE 8 — Tümsek Ayna Işığı Nasıl Yansıtır? */
export function Scene08TumsekIsik(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const incomingT = easeOutCubic(cueProgress(props, 'yansıdıktan', 0.05, 0.42, 1.0));
  const reflectT = easeOutCubic(cueProgress(props, 'dağıtır', 0.36, 0.78, 1.2));
  const showWide = hasReachedCue(props, 'geniş', 0.72);

  // Odak noktası aynanın arkasında (sağında): F = (820, 385)
  const hitTop = { x: 642, y: 270 };
  const hitMid = { x: 616, y: 385 };
  const hitBot = { x: 642, y: 500 };

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Tümsek ayna ışığı dağıtır">
      <MirrorLabBg accent={MIRROR_COLORS.convex} />
      <SceneHeader
        title="Tümsek Ayna Işığı Nasıl Yansıtır?"
        subtitle="Paralel gelen ışınlar birbirinden uzaklaşarak dağılır"
        accent={MIRROR_COLORS.convex}
        thumbnail={thumbnail}
      />

      <rect x="86" y="122" width="1108" height="468" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.convex} strokeWidth="2.5" />

      {/* Asal eksen */}
      <line x1="130" y1="385" x2="1080" y2="385" stroke="#94A3B8" strokeWidth="2" strokeDasharray="8 6" />

      {/* Tümsek ayna */}
      <SphericalMirrorShape type="convex" x={665} cy={385} halfHeight={158} bulge={48} />

      {/* Sanal odak noktası (arkada) */}
      {reflectT > 0.2 && (
        <g opacity={reflectT}>
          <circle cx="820" cy="385" r="9" fill={MIRROR_COLORS.convexSoft} stroke={MIRROR_COLORS.convex} strokeWidth="3" />
          <text x="820" y="420" textAnchor="middle" fill={MIRROR_COLORS.convexDark} fontSize="15" fontWeight="800">
            Uzantıların kesiştiği nokta
          </text>
          {/* Kesikli sanal uzantılar */}
          <RayArrow x1={hitTop.x} y1={hitTop.y} x2={820} y2={385} t={reflectT} color={MIRROR_COLORS.convex} dashed strokeWidth={2.5} showHead={false} />
          <RayArrow x1={hitBot.x} y1={hitBot.y} x2={820} y2={385} t={reflectT} color={MIRROR_COLORS.convex} dashed strokeWidth={2.5} showHead={false} />
        </g>
      )}

      {/* Paralel gelen ışınlar */}
      <RayArrow x1={150} y1={270} x2={hitTop.x} y2={hitTop.y} t={incomingT} />
      <RayArrow x1={150} y1={385} x2={hitMid.x} y2={hitMid.y} t={incomingT} />
      <RayArrow x1={150} y1={500} x2={hitBot.x} y2={hitBot.y} t={incomingT} />

      {/* Dağılan yansıyan ışınlar (gerçek uzantı yönü: hit - F vektörü boyunca sola) */}
      <RayArrow x1={hitTop.x} y1={hitTop.y} x2={260} y2={150} t={reflectT} />
      <RayArrow x1={hitMid.x} y1={hitMid.y} x2={150} y2={385} t={reflectT} />
      <RayArrow x1={hitBot.x} y1={hitBot.y} x2={260} y2={620} t={reflectT} />

      {/* Lejant */}
      <g transform="translate(868, 160)">
        <rect width="290" height="86" rx="18" fill={MIRROR_COLORS.convexSoft} stroke={MIRROR_COLORS.convex} strokeWidth="2.5" />
        <text x="145" y="34" textAnchor="middle" fill={MIRROR_COLORS.convexDark} fontSize="20" fontWeight="900">
          Işık dağılır!
        </text>
        <text x="145" y="62" textAnchor="middle" fill={MIRROR_COLORS.inkMuted} fontSize="15" fontWeight="700">
          {showWide ? 'Geniş görüş alanı sağlar' : 'Kesikli çizgiler sanal uzantıdır'}
        </text>
      </g>

      {!thumbnail && (
        <BottomBadge
          text="Tümsek ayna ışığı dağıttığı için daha geniş bir alanı gösterir."
          accent={MIRROR_COLORS.convex}
          width={680}
        />
      )}
    </svg>
  );
}

/** SAHNE 9 — Tümsek Ayna Neden Küçük Gösterir? */
export function Scene09TumsekKucuk(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveIn = easeInOutCubic(cueProgress(props, 'yaklaşsa', 0.25, 0.62, 1.4));
  const moveOut = easeInOutCubic(cueProgress(props, 'uzaklaşsa', 0.58, 0.92, 1.4));
  const objX = lerp(290, 470, moveIn) - lerp(0, 140, moveOut);
  // Görüntü daima düz ve cisimden küçük (yaklaştıkça biraz büyür ama hep < 1)
  const imgScale = lerp(0.42, 0.62, moveIn) - lerp(0, 0.16, moveOut);
  const imgX = lerp(795, 742, moveIn) + lerp(0, 42, moveOut);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Tümsek ayna her zaman düz ve küçük">
      <MirrorLabBg accent={MIRROR_COLORS.convex} />
      <SceneHeader
        title="Her Zaman Düz ve Küçük"
        subtitle="Uzaklık değişse de görüntü özelliği değişmez"
        accent={MIRROR_COLORS.convex}
        thumbnail={thumbnail}
      />

      <rect x="86" y="122" width="1108" height="466" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.convex} strokeWidth="2.5" />
      <line x1="120" y1="504" x2="1160" y2="504" stroke="#94A3B8" strokeWidth="3" />

      {/* Tümsek ayna */}
      <SphericalMirrorShape type="convex" x={665} cy={356} halfHeight={148} bulge={42} />

      {/* Gerçek öğrenci */}
      <StudentFigure
        x={r2(objX)}
        feetY={500}
        scale={1.08}
        shirtColor="#1D4ED8"
        label="Cisim (normal boy)"
        labelColor={MIRROR_COLORS.ink}
      />

      {/* Küçük ve düz görüntü */}
      <StudentFigure
        x={r2(imgX)}
        feetY={500}
        scale={r2(imgScale)}
        shirtColor={MIRROR_COLORS.convex}
        opacity={0.9}
        dashed
        mirrored
        label="Düz ve küçük görüntü"
        labelColor={MIRROR_COLORS.convexDark}
      />

      {/* Boy karşılaştırma kesikli çizgisi */}
      <line x1={r2(objX + 26)} y1={314} x2={r2(imgX - 18)} y2={314} stroke={MIRROR_COLORS.convex} strokeWidth="2.2" strokeDasharray="6 5" />

      {!thumbnail && (
        <BottomBadge
          text="Tümsek aynada görüntü her zaman düz ve cisimden küçüktür."
          accent={MIRROR_COLORS.convex}
          width={680}
        />
      )}
    </svg>
  );
}

/** SAHNE 10 — Tümsek Aynalar Nerede Kullanılır? */
export function Scene10TumsekKullanim(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const r1 = easeOutCubic(cueProgress(props, 'yan aynalarında', 0.05, 0.3, 0.9));
  const r2p = easeOutCubic(cueProgress(props, 'mağazalarda', 0.25, 0.55, 0.9));
  const r3 = easeOutCubic(cueProgress(props, 'virajlarda', 0.45, 0.78, 0.9));
  const r4 = easeOutCubic(cueProgress(props, 'araç altı', 0.65, 0.95, 0.9));

  const cards = [
    { x: 86, y: 124, title: 'Araç Yan Aynası', desc: 'Trafiği geniş açıyla gösterir', p: r1, kind: 'car' as const },
    { x: 656, y: 124, title: 'Mağaza Güvenlik Aynası', desc: 'Rafların geniş bölümünü kapsar', p: r2p, kind: 'store' as const },
    { x: 86, y: 374, title: 'Keskin Viraj Aynası', desc: 'Karşıdan gelen aracı erken gösterir', p: r3, kind: 'road' as const },
    { x: 656, y: 374, title: 'Araç Altı Kontrol Aynası', desc: 'Geniş alanı hızlıca tarar', p: r4, kind: 'under' as const },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Tümsek aynaların kullanım alanları">
      <MirrorLabBg accent={MIRROR_COLORS.convex} />
      <SceneHeader
        title="Tümsek Aynalar Nerede Kullanılır?"
        subtitle="Ortak neden: Geniş görüş alanı"
        accent={MIRROR_COLORS.convex}
        thumbnail={thumbnail}
      />

      {cards.map((c) => (
        <g key={c.title} transform={`translate(${c.x}, ${c.y})`}>
          <rect width="538" height="224" rx="24" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.convex} strokeWidth="2.8" />
          {/* Görsel alan */}
          <rect x="20" y="20" width="210" height="184" rx="18" fill={MIRROR_COLORS.convexSoft} stroke={MIRROR_COLORS.convex} strokeWidth="2" />
          {/* Geniş görüş konisi animasyonu */}
          <polygon
            points={
              c.kind === 'under'
                ? `60,156 196,${r2(lerp(130, 86, c.p))} 196,${r2(lerp(160, 178, c.p))}`
                : `52,112 204,${r2(lerp(100, 40, c.p))} 204,${r2(lerp(124, 184, c.p))}`
            }
            fill={MIRROR_COLORS.rayCore}
            opacity="0.45"
          />
          {c.kind === 'car' && (
            <g transform="translate(52, 112)">
              <rect x="-18" y="-30" width="24" height="60" rx="8" fill="#1E293B" />
              <rect x="92" y="-22" width="44" height="26" rx="8" fill="#2563EB" />
              <rect x="116" y="12" width="44" height="26" rx="8" fill="#059669" />
            </g>
          )}
          {c.kind === 'store' && (
            <g transform="translate(46, 56)">
              <circle cx="14" cy="14" r="18" fill={MIRROR_COLORS.convex} stroke="#FFFFFF" strokeWidth="3" />
              <rect x="92" y="22" width="28" height="90" rx="4" fill="#64748B" />
              <rect x="132" y="22" width="28" height="90" rx="4" fill="#64748B" />
            </g>
          )}
          {c.kind === 'road' && (
            <g transform="translate(48, 52)">
              <path d="M 0 112 Q 70 112 70 28" fill="none" stroke="#475569" strokeWidth="26" strokeLinecap="round" />
              <circle cx="24" cy="24" r="16" fill={MIRROR_COLORS.convex} stroke="#FFFFFF" strokeWidth="3" />
              <rect x="98" y="34" width="38" height="22" rx="6" fill="#DC2626" />
            </g>
          )}
          {c.kind === 'under' && (
            <g transform="translate(42, 42)">
              <rect x="26" y="18" width="128" height="44" rx="14" fill="#334155" />
              <rect x="40" y="62" width="24" height="16" rx="5" fill="#0F172A" />
              <rect x="116" y="62" width="24" height="16" rx="5" fill="#0F172A" />
              <line x1="12" y1="128" x2="72" y2="112" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
              <ellipse cx="78" cy="112" rx="22" ry="9" fill={MIRROR_COLORS.convex} stroke="#FFFFFF" strokeWidth="2" />
            </g>
          )}
          {/* Metinler */}
          <text x="256" y="88" fill={MIRROR_COLORS.ink} fontSize="22" fontWeight="900">
            {c.title}
          </text>
          <text x="256" y="124" fill={MIRROR_COLORS.inkMuted} fontSize="17" fontWeight="700">
            {c.desc}
          </text>
          <rect x="256" y="148" width="166" height="34" rx="17" fill={MIRROR_COLORS.convex} />
          <text x="339" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
            Geniş görüş alanı
          </text>
        </g>
      ))}

      {!thumbnail && (
        <BottomBadge
          text="Tümsek aynalar güvenli gözlem için daha geniş alan sunar."
          accent={MIRROR_COLORS.convex}
          width={640}
        />
      )}
    </svg>
  );
}

/** SAHNE 11 — Kaşık Deneyi */
export function Scene11KasikDeneyi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const zoomT = easeOutCubic(cueProgress(props, 'dış yüzeyine', 0.08, 0.52, 1.2));
  const showResult = hasReachedCue(props, 'küçük', 0.48);
  const spoonScale = lerp(0.92, 1.06, zoomT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Metal kaşık deneyi">
      <MirrorLabBg accent={MIRROR_COLORS.convex} />
      <SceneHeader
        title="Kaşık Deneyi"
        subtitle="Metal kaşığın dış yüzeyi tümsek ayna gibidir"
        accent={MIRROR_COLORS.convex}
        thumbnail={thumbnail}
      />

      <rect x="86" y="122" width="1108" height="468" rx="28" fill={MIRROR_COLORS.cardBg} fillOpacity="0.96" stroke={MIRROR_COLORS.convex} strokeWidth="2.5" />

      {/* Sol: Öğrenci */}
      <StudentFigure
        x={280}
        feetY={500}
        scale={1.12}
        shirtColor="#1D4ED8"
        label="Bakan öğrenci"
        labelColor={MIRROR_COLORS.ink}
      />

      {/* Bakış/Işın oku */}
      <RayArrow x1={325} y1={352} x2={600} y2={352} t={zoomT} />

      {/* Sağ: Metal yemek kaşığının dış yüzeyi */}
      <g transform={`translate(760, 354) scale(${r2(spoonScale)})`}>
        {/* Sap */}
        <path d="M 92 -14 L 250 -24 Q 268 0 250 24 L 92 14 Z" fill="#94A3B8" stroke="#334155" strokeWidth="3.5" />
        {/* Kaşığın bombeli dış yüzeyi */}
        <ellipse cx="0" cy="0" rx="126" ry="158" fill="#E2E8F0" stroke="#475569" strokeWidth="5" />
        <ellipse cx="-14" cy="-10" rx="98" ry="132" fill="#F8FAFC" stroke={MIRROR_COLORS.convex} strokeWidth="3.5" />
        {/* Parlama çizgisi */}
        <path d="M -78 -72 Q -52 -118 -8 -124" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
        {/* Küçük ve düz görüntü */}
        <StudentFigure
          x={-16}
          feetY={82}
          scale={0.62}
          shirtColor={MIRROR_COLORS.convex}
          mirrored
        />
      </g>

      {showResult && (
        <g transform="translate(866, 152)">
          <rect width="290" height="86" rx="18" fill={MIRROR_COLORS.convexSoft} stroke={MIRROR_COLORS.convex} strokeWidth="2.5" />
          <text x="145" y="34" textAnchor="middle" fill={MIRROR_COLORS.convexDark} fontSize="19" fontWeight="900">
            ✓ Düz ve küçük
          </text>
          <text x="145" y="64" textAnchor="middle" fill={MIRROR_COLORS.inkMuted} fontSize="16" fontWeight="700">
            Tümsek ayna gibi davranır
          </text>
        </g>
      )}

      {!thumbnail && (
        <BottomBadge
          text="Kaşığın dış yüzeyi evde kolayca deneyebileceğin bir tümsek aynadır."
          accent={MIRROR_COLORS.convex}
          width={720}
        />
      )}
    </svg>
  );
}
