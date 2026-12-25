'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AngleArc,
  AnimatedRay,
  FlatMirrorSurface,
  NormalLine,
  OPTICS_COLORS,
  OpticsHeader,
  OpticsLabBg,
} from './shared';

/** SAHNE 9 — YANSIMANIN GEOMETRİSİ (Önce yüzey, sonra normal, sonra gelen, sonra yansıyan) */
export function IyScene09YansimaGeometrisi(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  // Sıralı öğretim: 1. Normal çizilir -> 2. Gelen ışın -> 3. Yansıyan ışın
  const normT = easeOutCubic(segment(progress, 0.08, 0.34));
  const incT = easeInOutCubic(cueProgress(props, 'gelen ışın', 0.32, 0.6, 1.0));
  const refT = easeInOutCubic(cueProgress(props, 'yansıyan ışın', 0.58, 0.88, 1.0));

  const cx = 640;
  const cy = 480;
  const rayLen = 290;
  const theta = (42 * Math.PI) / 180;
  const inX = Number((cx - rayLen * Math.sin(theta)).toFixed(2));
  const inY = Number((cy - rayLen * Math.cos(theta)).toFixed(2));
  const outX = Number((cx + rayLen * Math.sin(theta)).toFixed(2));
  const outY = Number((cy - rayLen * Math.cos(theta)).toFixed(2));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.sky} />
        <FlatMirrorSurface x1={220} x2={1060} y={480} />
        <NormalLine x={640} y={480} height={260} t={1} label="N" />
        <AnimatedRay x1={420} y1={220} x2={640} y2={480} t={1} color={OPTICS_COLORS.yellow} strokeWidth={5} />
        <AnimatedRay x1={640} y1={480} x2={860} y2={220} t={1} color={OPTICS_COLORS.cyan} strokeWidth={5} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.sky} />
      <OpticsHeader
        title="Yansımanın Geometrisi"
        subtitle="Gelen ışın, yansıyan ışın ve yüzey normali (N)"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.sky}
      />

      <FlatMirrorSurface x1={220} x2={1060} y={cy} label="Düz Ayna Yüzeyi" />

      {/* Çarpma noktası */}
      <circle cx={cx} cy={cy} r="9" fill={OPTICS_COLORS.yellow} stroke={OPTICS_COLORS.white} strokeWidth="2.5" />

      {/* 1. Yüzey normali (N) */}
      <NormalLine x={cx} y={cy} height={265} t={normT} label="N" showRightAngle />
      {normT > 0.65 && (
        <g transform={`translate(${cx}, 152)`}>
          <rect x="-112" y="-20" width="224" height="40" rx="12" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.white} strokeWidth="2" />
          <text y="6" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="16" fontWeight="800">
            Yüzey normali (N)
          </text>
        </g>
      )}

      {/* 2. Gelen ışın */}
      <AnimatedRay x1={inX} y1={inY} x2={cx} y2={cy} t={incT} color={OPTICS_COLORS.yellow} strokeWidth={5.5} arrowAtMid />
      {incT > 0.45 && (
        <g transform={`translate(${inX - 24}, ${inY + 42})`}>
          <rect x="-78" y="-20" width="156" height="40" rx="12" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="2.2" />
          <text y="6" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="17" fontWeight="800">
            Gelen ışın
          </text>
        </g>
      )}

      {/* 3. Yansıyan ışın */}
      <AnimatedRay x1={cx} y1={cy} x2={outX} y2={outY} t={refT} color={OPTICS_COLORS.cyan} strokeWidth={5.5} arrowAtMid />
      {refT > 0.45 && (
        <g transform={`translate(${outX + 24}, ${outY + 42})`}>
          <rect x="-86" y="-20" width="172" height="40" rx="12" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.cyan} strokeWidth="2.2" />
          <text y="6" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="17" fontWeight="800">
            Yansıyan ışın
          </text>
        </g>
      )}

      {/* Alt not */}
      <g transform="translate(190, 574)">
        <rect width="900" height="72" rx="18" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.sky} strokeWidth="2.5" />
        <text x="450" y="45" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="20" fontWeight="800">
          Yüzey normali (N), ışının çarptığı noktadan yüzeye dik çizilen hayalî çizgidir.
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 10 — GELME VE YANSIMA AÇISI */
export function IyScene10GelmeYansimaAcisi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const arcIT = easeOutCubic(cueProgress(props, 'gelme açısı', 0.08, 0.38, 0.9));
  const arcRT = easeOutCubic(cueProgress(props, 'yansıma açısı', 0.35, 0.65, 0.9));
  const warnIn = easeOutBack(cueProgress(props, 'normal çizgisine', 0.62, 0.88, 0.8));

  const cx = 540;
  const cy = 485;
  const rayLen = 290;
  const rad = (45 * Math.PI) / 180;
  const inX = Number((cx - rayLen * Math.sin(rad)).toFixed(2));
  const inY = Number((cy - rayLen * Math.cos(rad)).toFixed(2));
  const outX = Number((cx + rayLen * Math.sin(rad)).toFixed(2));
  const outY = Number((cy - rayLen * Math.cos(rad)).toFixed(2));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.yellow} />
        <FlatMirrorSurface x1={220} x2={1060} y={490} />
        <NormalLine x={640} y={490} height={270} t={1} label="N" />
        <AngleArc cx={640} cy={490} radius={95} angleDeg={45} side="left" color={OPTICS_COLORS.yellow} t={1} label="Gelme" />
        <AngleArc cx={640} cy={490} radius={95} angleDeg={45} side="right" color={OPTICS_COLORS.cyan} t={1} label="Yansıma" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.yellow} />
      <OpticsHeader
        title="Gelme ve Yansıma Açısı"
        subtitle="Açılar yüzeyle değil, yüzey normaliyle ölçülür"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.yellow}
      />

      {/* Optik düzenek */}
      <g>
        <FlatMirrorSurface x1={150} x2={930} y={cy} label="Ayna Yüzeyi" />
        <NormalLine x={cx} y={cy} height={285} t={1} label="N" showRightAngle />

        <AngleArc cx={cx} cy={cy} radius={96} angleDeg={45} side="left" color={OPTICS_COLORS.yellow} t={arcIT} label="Gelme" />
        <AngleArc cx={cx} cy={cy} radius={96} angleDeg={45} side="right" color={OPTICS_COLORS.cyan} t={arcRT} label="Yansıma" />

        <AnimatedRay x1={inX} y1={inY} x2={cx} y2={cy} t={1} color={OPTICS_COLORS.yellow} strokeWidth={5} arrowAtMid />
        <AnimatedRay x1={cx} y1={cy} x2={outX} y2={outY} t={1} color={OPTICS_COLORS.cyan} strokeWidth={5} arrowAtMid />

        {warnIn > 0.1 && (
          <g opacity={warnIn}>
            <path
              d={`M ${cx - 135} ${cy} A 135 135 0 0 1 ${Number((cx - 135 * Math.sin(rad)).toFixed(2))} ${Number((cy - 135 * Math.cos(rad)).toFixed(2))}`}
              fill="none"
              stroke={OPTICS_COLORS.danger}
              strokeWidth="3"
              strokeDasharray="5 5"
            />
            <text x={cx - 195} y={cy - 44} fill={OPTICS_COLORS.danger} fontSize="16" fontWeight="900">
              ✕ Yüzeyle değil!
            </text>
          </g>
        )}
      </g>

      {/* Sağdaki Net Kartlar */}
      <g transform="translate(860, 140)">
        <rect width="356" height="122" rx="18" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <text x="22" y="38" fill={OPTICS_COLORS.yellow} fontSize="19" fontWeight="900">Gelme Açısı</text>
        <foreignObject x="22" y="50" width="312" height="60">
          <div style={{ color: OPTICS_COLORS.white, fontSize: '16px', lineHeight: 1.35, fontFamily: 'system-ui, sans-serif' }}>
            Gelen ışın ile yüzey normali (N) arasındaki açıdır.
          </div>
        </foreignObject>
      </g>

      <g transform="translate(860, 282)">
        <rect width="356" height="122" rx="18" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.cyan} strokeWidth="2.5" />
        <text x="22" y="38" fill={OPTICS_COLORS.cyan} fontSize="19" fontWeight="900">Yansıma Açısı</text>
        <foreignObject x="22" y="50" width="312" height="60">
          <div style={{ color: OPTICS_COLORS.white, fontSize: '16px', lineHeight: 1.35, fontFamily: 'system-ui, sans-serif' }}>
            Yansıyan ışın ile yüzey normali (N) arasındaki açıdır.
          </div>
        </foreignObject>
      </g>

      {/* Alt Uyarı Şeridi */}
      <g transform="translate(240, 574)">
        <rect width="800" height="72" rx="18" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.danger} strokeWidth="2.5" />
        <text x="400" y="45" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="24" fontWeight="900">
          Açılar normalden ölçülür!
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 11 — YANSIMA KANUNU: 50 DERECE */
export function IyScene11Kanun50Derece(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const incT = easeInOutCubic(segment(progress, 0.06, 0.36));
  const refAngle = lerp(15, 50, easeInOutCubic(cueProgress(props, 'elli', 0.32, 0.72, 1.0)));

  const cx = 480;
  const cy = 480;
  const rayLen = 290;
  const rad50 = (50 * Math.PI) / 180;
  const radRef = (refAngle * Math.PI) / 180;

  const inX = Number((cx - rayLen * Math.sin(rad50)).toFixed(2));
  const inY = Number((cy - rayLen * Math.cos(rad50)).toFixed(2));
  const outX = Number((cx + rayLen * Math.sin(radRef)).toFixed(2));
  const outY = Number((cy - rayLen * Math.cos(radRef)).toFixed(2));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.cyan} />
        <FlatMirrorSurface x1={220} x2={1060} y={490} />
        <NormalLine x={640} y={490} height={270} t={1} label="N" />
        <AngleArc cx={640} cy={490} radius={95} angleDeg={50} side="left" color={OPTICS_COLORS.yellow} t={1} label="50°" />
        <AngleArc cx={640} cy={490} radius={95} angleDeg={50} side="right" color={OPTICS_COLORS.cyan} t={1} label="50°" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.cyan} />
      <OpticsHeader
        title="Yansıma Kanunu: 50 Derece"
        subtitle="Gelme açısı her zaman yansıma açısına eşittir"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.cyan}
      />

      <g>
        <FlatMirrorSurface x1={130} x2={830} y={cy} label="Düz Ayna" />
        <NormalLine x={cx} y={cy} height={285} t={1} label="N" showRightAngle />

        <AngleArc cx={cx} cy={cy} radius={95} angleDeg={50} side="left" color={OPTICS_COLORS.yellow} t={incT} label="50°" />
        <AngleArc
          cx={cx}
          cy={cy}
          radius={95}
          angleDeg={refAngle}
          side="right"
          color={OPTICS_COLORS.cyan}
          t={1}
          label={`${Math.round(refAngle)}°`}
        />

        <AnimatedRay x1={inX} y1={inY} x2={cx} y2={cy} t={incT} color={OPTICS_COLORS.yellow} strokeWidth={5.5} arrowAtMid />
        <AnimatedRay x1={cx} y1={cy} x2={outX} y2={outY} t={1} color={OPTICS_COLORS.cyan} strokeWidth={5.5} arrowAtMid />
      </g>

      {/* Sağ Yansıma Kanunu Kartları */}
      <g transform="translate(860, 145)">
        <rect width="356" height="175" rx="20" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <text x="178" y="46" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="18" fontWeight="900">
          1. YANSIMA KANUNU
        </text>
        <text x="178" y="98" textAnchor="middle" fill={OPTICS_COLORS.white} fontSize="24" fontWeight="900">
          Gelme açısı = Yansıma açısı
        </text>
        <text x="178" y="138" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="20" fontWeight="800">
          50° = 50°
        </text>
      </g>

      <g transform="translate(860, 344)">
        <rect width="356" height="142" rx="20" fill={OPTICS_COLORS.panel} stroke={OPTICS_COLORS.cyan} strokeWidth="2.5" />
        <text x="178" y="42" textAnchor="middle" fill={OPTICS_COLORS.cyan} fontSize="18" fontWeight="900">
          2. YANSIMA KANUNU
        </text>
        <foreignObject x="22" y="56" width="312" height="72">
          <div style={{ color: OPTICS_COLORS.white, fontSize: '16.5px', lineHeight: 1.4, textAlign: 'center', fontWeight: 700, fontFamily: 'system-ui, sans-serif' }}>
            Gelen ışın, yansıyan ışın ve yüzey normali aynı düzlemdedir.
          </div>
        </foreignObject>
      </g>
    </svg>
  );
}

/** SAHNE 12 — IŞIK DİK GELİRSE NE OLUR? (0° = 0°) */
export function IyScene12DikGelme(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  const downT = easeInOutCubic(segment(progress, 0.08, 0.45));
  const upT = easeInOutCubic(segment(progress, 0.45, 0.82));

  const cx = 640;
  const cy = 485;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <OpticsLabBg accent={OPTICS_COLORS.sky} />
        <FlatMirrorSurface x1={260} x2={1020} y={485} />
        <AnimatedRay x1={632} y1={170} x2={632} y2={485} t={1} color={OPTICS_COLORS.yellow} strokeWidth={5} />
        <AnimatedRay x1={648} y1={485} x2={648} y2={170} t={1} color={OPTICS_COLORS.cyan} strokeWidth={5} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <OpticsLabBg accent={OPTICS_COLORS.sky} />
      <OpticsHeader
        title="Işık Dik Gelirse Ne Olur?"
        subtitle="Normal doğrultusunda gelen ışın kendi üzerinden geri döner"
        thumbnail={thumbnail}
        accent={OPTICS_COLORS.sky}
      />

      <FlatMirrorSurface x1={240} x2={1040} y={cy} label="Ayna Yüzeyi" />
      <NormalLine x={cx} y={cy} height={310} t={1} label="N" showRightAngle />

      <AnimatedRay x1={cx - 6} y1={175} x2={cx - 6} y2={cy} t={downT} color={OPTICS_COLORS.yellow} strokeWidth={5} arrowAtMid />
      <AnimatedRay x1={cx + 6} y1={cy} x2={cx + 6} y2={175} t={upT} color={OPTICS_COLORS.cyan} strokeWidth={5} arrowAtMid />

      {/* 0° = 0° Vurgusu */}
      <g transform="translate(340, 566)">
        <rect width="600" height="78" rx="18" fill={OPTICS_COLORS.navy} stroke={OPTICS_COLORS.yellow} strokeWidth="2.5" />
        <text x="300" y="49" textAnchor="middle" fill={OPTICS_COLORS.yellow} fontSize="28" fontWeight="900">
          0° = 0° (Kendi üzerinden geri yansır)
        </text>
      </g>
    </svg>
  );
}
