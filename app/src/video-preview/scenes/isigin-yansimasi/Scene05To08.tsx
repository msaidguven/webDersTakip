'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AnimatedRay,
  buildRoughSegments,
  computeReflection,
  FlatMirrorSurface,
  NormalLine,
  OPTICS_COLORS,
  OpticsHeader,
  OpticsLabBg,
  RayLegend,
  RoughMirrorSurface,
} from './shared';

/** SAHNE 5 — DÜZGÜN YANSIMA */
export function IyScene05DuzgunYansima(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const rayInT = easeInOutCubic(cueProgress(props, 'paralel ışınlar', 0.08, 0.38, 1.0));
  const rayOutT = easeInOutCubic(cueProgress(props, 'paralel olarak yansır', 0.32, 0.62, 1.0));
  const camPan = easeInOutCubic(segment(progress, 0.38, 0.78));
  const imageIn = easeOutCubic(cueProgress(props, 'net görüntü', 0.6, 0.88, 0.9));

  const camX = lerp(-15, 25, camPan);
  const rayOffsets = [-160, 0, 160];
  const centerX = 430;
  const mirrorY = 430;
  const dx = 135;
  const dy = 215;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.sky} />
        <FlatMirrorSurface x1={200} x2={1080} y={470} />
        {[-180, 0, 180].map((off) => (
          <g key={off}>
            <AnimatedRay x1={640 + off - 120} y1={220} x2={640 + off} y2={470} t={1} color={OPTICS_COLORS.yellow} strokeWidth={5} />
            <AnimatedRay x1={640 + off} y1={470} x2={640 + off + 120} y2={220} t={1} color={OPTICS_COLORS.cyan} strokeWidth={5} />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.sky} />
      <OpticsHeader
        title="Düzgün Yansıma"
        subtitle="Paralel gelen ışınlar birbirine paralel olarak yansır"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.sky}
      />

      {/* Sol Optik Alan */}
      <g transform="translate(64, 108)">
        <rect width="760" height="456" rx="24" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.sky} strokeWidth="2.5" />
        <g transform={`translate(${camX}, 0)`}>
          <FlatMirrorSurface x1={85} x2={675} y={mirrorY - 108} label="Parlak Düz Ayna Yüzeyi" />
          {rayOffsets.map((off) => {
            const hx = centerX - 64 + off;
            const hy = mirrorY - 108;
            return (
              <g key={off}>
                <AnimatedRay x1={hx - dx} y1={hy - dy} x2={hx} y2={hy} t={rayInT} color={OPTICS_COLORS.yellow} strokeWidth={4.5} arrowAtMid />
                {rayInT > 0.9 && (
                  <circle cx={hx} cy={hy} r="7" fill={OPTICS_COLORS.yellow} stroke={OPTICS_COLORS.white} strokeWidth="2" />
                )}
                <AnimatedRay x1={hx} y1={hy} x2={hx + dx} y2={hy - dy} t={rayOutT} color={OPTICS_COLORS.cyan} strokeWidth={4.5} arrowAtMid />
              </g>
            );
          })}
        </g>
        <RayLegend x={135} y={396} />
      </g>

      {/* Sağ Net Görüntü Örneği */}
      <g transform="translate(852, 108)" opacity={Math.max(0.95, imageIn)}>
        <rect width="364" height="456" rx="24" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.cyan} strokeWidth="2.5" />
        <text x="182" y="46" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="22" fontWeight="900">
          Net Görüntü Oluşur
        </text>
        <g transform="translate(88, 225)">
          <polygon points="-32,36 0,-36 32,36" fill={OPTICS_COLORS.yellow} />
          <text y="68" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="16" fontWeight="800">Cisim</text>
        </g>
        <line x1="182" y1="95" x2="182" y2="335" stroke={OPTICS_COLORS.surfaceLight} strokeWidth="6" />
        <g transform="translate(276, 225)">
          <polygon points="-32,36 0,-36 32,36" fill={OPTICS_COLORS.cyan} fillOpacity="0.9" stroke={OPTICS_COLORS.white} strokeWidth="2" />
          <text y="68" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="16" fontWeight="800">Net Görüntü</text>
        </g>
        <text x="182" y="405" textAnchor="middle" fill={OPTICS_COLORS.muted} fontSize="16" fontWeight="700">
          Ayna · Düzgün Folyo · Durgun Su
        </text>
      </g>

      {/* Ekran metni */}
      <g transform="translate(340, 586)">
        <rect width="600" height="68" rx="18" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.sky} strokeWidth="2.5" />
        <text x="300" y="43" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="25" fontWeight="900">
          Düzgün yansıma
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 6 — DAĞINIK YANSIMA */
export function IyScene06DaginikYansima(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const camZoom = easeInOutCubic(segment(progress, 0.08, 0.45));
  const rayInT = easeInOutCubic(cueProgress(props, 'farklı noktalarına', 0.14, 0.44, 1.0));
  const normalT = easeOutCubic(cueProgress(props, 'eğim farklı', 0.32, 0.56, 0.8));
  const rayOutT = easeInOutCubic(cueProgress(props, 'farklı doğrultularda', 0.42, 0.78, 1.0));

  const camScale = lerp(1.0, 1.08, camZoom);
  const roughSegs = buildRoughSegments(110, 650, 315, [12, -18, 20, -14, 22, -18, 12]);
  const hitIndices = [1, 3, 5];

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.yellow} />
        {(() => {
          const tSegs = buildRoughSegments(180, 1100, 470, [14, -20, 22, -14, 24, -20, 12]);
          return (
            <g>
              <RoughMirrorSurface segments={tSegs} baseY={470} />
              {[1, 3, 5].map((si) => {
                const seg = tSegs[si];
                const r = computeReflection(0, 1, seg.nx, seg.ny);
                return (
                  <g key={si}>
                    <AnimatedRay x1={seg.midX} y1={170} x2={seg.midX} y2={seg.midY} t={1} color={OPTICS_COLORS.yellow} strokeWidth={5} />
                    <AnimatedRay x1={seg.midX} y1={seg.midY} x2={seg.midX + r.dx * 220} y2={seg.midY + r.dy * 220} t={1} color={OPTICS_COLORS.cyan} strokeWidth={5} />
                  </g>
                );
              })}
            </g>
          );
        })()}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.yellow} />
      <OpticsHeader
        title="Dağınık Yansıma"
        subtitle="Buruşturulmuş alüminyum folyoda ışınlar farklı doğrultulara dağılır"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.yellow}
      />

      {/* Sol Makro Görünüm */}
      <g transform="translate(64, 108)">
        <rect width="760" height="456" rx="24" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <g transform={`translate(380, 245) scale(${camScale}) translate(-380, -245)`}>
          <RoughMirrorSurface segments={roughSegs} baseY={315} label="Buruşturulmuş Folyo Makro Yüzeyi" />
          {hitIndices.map((si) => {
            const seg = roughSegs[si];
            const refl = computeReflection(0.14, 0.99, seg.nx, seg.ny);
            return (
              <g key={si}>
                <NormalLine x={seg.midX} y={seg.midY} height={96} t={normalT} label="" showRightAngle={false} angleDeg={seg.slopeDeg} />
                <AnimatedRay x1={seg.midX - 30} y1={100} x2={seg.midX} y2={seg.midY} t={rayInT} color={OPTICS_COLORS.yellow} strokeWidth={4.5} arrowAtMid />
                <AnimatedRay x1={seg.midX} y1={seg.midY} x2={seg.midX + refl.dx * 190} y2={seg.midY + refl.dy * 190} t={rayOutT} color={OPTICS_COLORS.cyan} strokeWidth={4.5} arrowAtMid />
              </g>
            );
          })}
        </g>
        <RayLegend x={135} y={396} />
      </g>

      {/* Sağ Net Görüntü Oluşmaz Kartı */}
      <g transform="translate(852, 108)">
        <rect width="364" height="456" rx="24" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.danger} strokeWidth="2.5" />
        <text x="182" y="46" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="22" fontWeight="900">
          Net Görüntü Oluşmaz
        </text>
        <g transform="translate(88, 225)">
          <polygon points="-32,36 0,-36 32,36" fill={OPTICS_COLORS.yellow} />
          <text y="68" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="16" fontWeight="800">Cisim</text>
        </g>
        <path d="M 182 95 L 188 155 L 176 215 L 188 275 L 180 335" fill="none" stroke={OPTICS_COLORS.surfaceMid} strokeWidth="5" />
        <g transform="translate(276, 225)">
          <polygon points="-34,34 -4,-30 34,32" fill={OPTICS_COLORS.cyan} fillOpacity="0.22" stroke={OPTICS_COLORS.cyan} strokeDasharray="5 5" strokeWidth="2.5" />
          <text y="68" textAnchor="middle" fill={OPTICS_COLORS.danger} fontSize="16" fontWeight="800">Görüntü Yok</text>
        </g>
        <text x="182" y="405" textAnchor="middle" fill={OPTICS_COLORS.muted} fontSize="16" fontWeight="700">
          Buruşturulmuş Folyo · Halı · Çim
        </text>
      </g>

      {/* Ekran metni */}
      <g transform="translate(340, 586)">
        <rect width="600" height="68" rx="18" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <text x="300" y="43" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="25" fontWeight="900">
          Dağınık yansıma
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 7 — İKİ YÜZEY, İKİ FARKLI SONUÇ (Dikey Bölünmüş Karşılaştırma) */
export function IyScene07Karsilastirma(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const rayInT = easeInOutCubic(cueProgress(props, 'paralel ışınlar', 0.08, 0.36, 1.0));
  const rayOutT = easeInOutCubic(cueProgress(props, 'dağılır', 0.32, 0.68, 1.0));
  const roughSegs = buildRoughSegments(710, 1170, 385, [12, -16, 18, -14, 18, -16, 12]);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.cyan} />
        <rect x="64" y="100" width="540" height="480" rx="22" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.sky} strokeWidth="3" />
        <rect x="676" y="100" width="540" height="480" rx="22" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="3" />
        <FlatMirrorSurface x1={110} x2={558} y={440} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.cyan} />
      <OpticsHeader
        title="İki Yüzey, İki Farklı Sonuç"
        subtitle="Düzgün ve buruşturulmuş alüminyum folyoyu karşılaştıralım"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.cyan}
      />

      {/* Sol: Düzgün Alüminyum Folyo */}
      <g transform="translate(64, 112)">
        <rect width="560" height="442" rx="24" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.sky} strokeWidth="2.5" />
        <text x="280" y="42" textAnchor="middle" fill={OPTICS_COLORS.sky} fontSize="22" fontWeight="900">
          Düzgün Alüminyum Folyo
        </text>
        <FlatMirrorSurface x1={55} x2={505} y={295} />
        {[-120, 0, 120].map((off) => (
          <g key={off}>
            <AnimatedRay x1={280 + off - 75} y1={105} x2={280 + off} y2={295} t={rayInT} color={OPTICS_COLORS.yellow} strokeWidth={4.5} arrowAtMid />
            <AnimatedRay x1={280 + off} y1={295} x2={280 + off + 75} y2={105} t={rayOutT} color={OPTICS_COLORS.cyan} strokeWidth={4.5} arrowAtMid />
          </g>
        ))}
        <rect x="44" y="356" width="472" height="58" rx="14" fill={OPTICS_COLORS.cyanSoft} stroke={OPTICS_COLORS.cyan} strokeWidth="2" />
        <text x="280" y="392" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="20" fontWeight="900">
          Düzgün yüzey: Net görüntü
        </text>
      </g>

      {/* Sağ: Buruşturulmuş Folyo */}
      <g transform="translate(656, 112)">
        <rect width="560" height="442" rx="24" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <text x="280" y="42" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="22" fontWeight="900">
          Buruşturulmuş Folyo
        </text>
        <RoughMirrorSurface
          segments={roughSegs.map((s) => ({
            ...s,
            x1: s.x1 - 656,
            x2: s.x2 - 656,
            midX: s.midX - 656,
            y1: s.y1 - 112,
            y2: s.y2 - 112,
            midY: s.midY - 112,
          }))}
          baseY={275}
        />
        {[1, 3, 5].map((si) => {
          const seg = roughSegs[si];
          const mx = seg.midX - 656;
          const my = seg.midY - 112;
          const r = computeReflection(0.14, 0.99, seg.nx, seg.ny);
          return (
            <g key={si}>
              <AnimatedRay x1={mx - 26} y1={105} x2={mx} y2={my} t={rayInT} color={OPTICS_COLORS.yellow} strokeWidth={4.5} arrowAtMid />
              <AnimatedRay x1={mx} y1={my} x2={mx + r.dx * 175} y2={my + r.dy * 175} t={rayOutT} color={OPTICS_COLORS.cyan} strokeWidth={4.5} arrowAtMid />
            </g>
          );
        })}
        <rect x="44" y="356" width="472" height="58" rx="14" fill={OPTICS_COLORS.yellowSoft} stroke={OPTICS_COLORS.danger} strokeWidth="2" />
        <text x="280" y="392" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="20" fontWeight="900">
          Pürüzlü yüzey: Net görüntü yok
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 8 — ÖĞRENCİYE TAHMİN SORUSU (Animasyonla Buruşturulan Folyo) */
export function IyScene08TahminFolyo(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  // 0..0.44: Soru ve 3 sn düşünme süresi; 0.44..0.85: folyo animasyonla buruşur!
  const thinkP = segment(progress, 0.05, 0.44);
  const crumpleT = easeInOutCubic(cueProgress(props, 'pürüzlü hâle', 0.44, 0.78, 1.1));
  const answerRevealed = progress >= 0.44;

  // Düzgün (0) -> buruşturulmuş (crumpleT) arası enterpolasyonlu yüzey yüksekliği
  const baseHeights = [14, -22, 24, -18, 26, -20, 14];
  const currentHeights = baseHeights.map((h) => h * crumpleT);
  const segs = buildRoughSegments(240, 1040, 395, currentHeights);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.yellow} />
        <rect x="160" y="160" width="960" height="400" rx="28" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="3" />
        <text x="640" y="360" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="38" fontWeight="900">
          Düzgün Folyoyu Buruşturursak?
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.yellow} />
      <OpticsHeader
        title="Şimdi Sen Tahmin Et!"
        subtitle="Düzgün folyoyu buruşturursak yansıma nasıl değişir?"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.yellow}
      />

      {/* Dönüşen Folyo Deney Alanı */}
      <g transform="translate(100, 114)">
        <rect width="1080" height="400" rx="24" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <RoughMirrorSurface
          segments={segs.map((s) => ({
            ...s,
            x1: s.x1 - 100,
            x2: s.x2 - 100,
            midX: s.midX - 100,
            y1: s.y1 - 114,
            y2: s.y2 - 114,
            midY: s.midY - 114,
          }))}
          baseY={281}
          label={crumpleT < 0.2 ? 'Düzgün Alüminyum Folyo' : 'Buruşturulmuş Alüminyum Folyo'}
        />

        {[1, 3, 5].map((si) => {
          const seg = segs[si];
          const mx = seg.midX - 100;
          const my = seg.midY - 114;
          const refl = computeReflection(0.22, 0.975, seg.nx, seg.ny);
          return (
            <g key={si}>
              <AnimatedRay x1={mx - 42} y1={75} x2={mx} y2={my} t={1} color={OPTICS_COLORS.yellow} strokeWidth={4.5} arrowAtMid />
              <AnimatedRay
                x1={mx}
                y1={my}
                x2={mx + refl.dx * 210}
                y2={my + refl.dy * 210}
                t={1}
                color={OPTICS_COLORS.cyan}
                strokeWidth={4.5}
                arrowAtMid
              />
            </g>
          );
        })}
      </g>

      {/* Düşünme Sayacı veya Cevap Kutusu */}
      <g transform="translate(100, 536)">
        {!answerRevealed ? (
          <g>
            <rect width="1080" height="114" rx="20" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
            <text x="540" y="48" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="22" fontWeight="900">
              Düşünme Süresi ({Math.max(1, Math.ceil((1 - thinkP) * 3))} sn)
            </text>
            <rect x="240" y="72" width="600" height="14" rx="7" fill={OPTICS_COLORS.panelSoft} />
            <rect x="240" y="72" width={600 * thinkP} height="14" rx="7" fill={OPTICS_COLORS.yellow} />
          </g>
        ) : (
          <g>
            <rect width="1080" height="114" rx="20" fill={OPTICS_COLORS.cyanSoft} stroke={OPTICS_COLORS.cyan} strokeWidth="2.5" />
            <text x="540" y="46" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="22" fontWeight="900">
              Düzgün Yansıma → Dağınık Yansımaya Dönüşür!
            </text>
            <text x="540" y="84" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="18" fontWeight="700">
              Yüzey pürüzlü hâle geldiği için yansıyan ışınlar farklı doğrultulara dağılır.
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}
