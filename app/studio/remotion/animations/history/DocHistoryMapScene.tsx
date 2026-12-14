'use client';
import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  EURASIA_LAKE_PATHS,
  EURASIA_LAND_PATHS,
  EURASIA_MAJOR_LAKES,
  EURASIA_RIVER_PATHS,
  projectLonLat,
} from '../../../data/eurasiaGeoData';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

function coordsToPath(coords: [number, number][], close = false): string {
  const parts = coords.map(([lon, lat], i) => {
    const [x, y] = projectLonLat(lon, lat);
    return `${i === 0 ? 'M' : 'L'}${x},${y}`;
  });
  if (close) parts.push('Z');
  return parts.join(' ');
}

const TURKISTAN_HOMELAND_PATH = coordsToPath(
  [
    [53.5, 46.5],
    [60.0, 50.5],
    [73.0, 53.0],
    [88.0, 53.5],
    [104.0, 52.8],
    [116.0, 50.8],
    [121.5, 47.0],
    [119.5, 42.2],
    [108.0, 40.5],
    [94.0, 39.8],
    [80.0, 39.2],
    [68.0, 38.5],
    [57.5, 39.2],
    [53.5, 42.5],
  ],
  true
);

const HUN_DOMAIN_PATH = coordsToPath(
  [
    [76.0, 47.5],
    [88.0, 51.8],
    [104.0, 52.2],
    [118.5, 49.5],
    [119.5, 43.0],
    [108.5, 40.8],
    [95.0, 40.5],
    [83.0, 42.0],
    [75.5, 44.2],
  ],
  true
);

const GOKTURK_DOMAIN_PATH = coordsToPath(
  [
    [54.5, 46.0],
    [64.0, 50.2],
    [80.0, 52.6],
    [102.0, 52.4],
    [117.5, 49.8],
    [119.0, 43.2],
    [105.0, 41.0],
    [88.0, 40.2],
    [72.0, 39.5],
    [60.0, 40.2],
    [54.0, 42.8],
  ],
  true
);

const UYGHUR_DOMAIN_PATH = coordsToPath(
  [
    [81.0, 44.0],
    [90.5, 50.2],
    [104.5, 51.4],
    [114.0, 48.8],
    [113.0, 43.2],
    [101.0, 41.2],
    [88.5, 40.6],
    [79.5, 41.5],
  ],
  true
);

const ALTAY_RIDGE = coordsToPath([
  [83.5, 50.2],
  [87.5, 49.0],
  [91.5, 47.6],
  [96.0, 45.8],
]);
const TANRI_RIDGE = coordsToPath([
  [71.5, 41.2],
  [76.5, 42.2],
  [82.0, 42.8],
  [88.5, 43.3],
]);
const KINGAN_RIDGE = coordsToPath([
  [123.5, 51.8],
  [121.8, 48.2],
  [120.2, 45.0],
  [118.2, 42.2],
]);

const SILK_ROAD_NORTH = coordsToPath([
  [110.5, 34.8],
  [102.5, 37.8],
  [94.7, 40.1],
  [89.2, 42.9],
  [76.0, 39.5],
  [66.9, 39.6],
  [61.8, 37.6],
  [52.5, 36.2],
]);

const ATLAS_ERAS = [
  { id: 'homeland', year: 'ANA YURT', label: 'Türkistan Coğrafyası', color: '#B45309' },
  { id: 'hun', year: 'MÖ 220', label: 'Asya Hun (Yaklaşık)', color: '#D97706' },
  { id: 'gokturk', year: '552–744', label: 'Göktürkler (Yaklaşık)', color: '#0369A1' },
  { id: 'uyghur', year: '744–840', label: 'Uygurlar (Yaklaşık)', color: '#047857' },
];

export const DocHistoryMapScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const viewMode = scene.params.mapViewMode || 'atlas';
  const layer = (kind: string) => scene.layers?.find((l) => l.kind === kind);
  const isVisible = (kind: string) => layer(kind)?.visible ?? true;
  const layerOpacity = (kind: string) => layer(kind)?.opacity ?? 1;

  const tNorm = frame / Math.max(1, durationInFrames);
  const activeEraIdx = tNorm < 0.28 ? 0 : tNorm < 0.54 ? 1 : tNorm < 0.78 ? 2 : 3;

  const hunOpacity = interpolate(tNorm, [0.24, 0.34, 0.52, 0.58], [0, 1, 1, 0.14], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const gokturkOpacity = interpolate(tNorm, [0.5, 0.58, 0.76, 0.82], [0, 1, 1, 0.14], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const uyghurOpacity = interpolate(tNorm, [0.74, 0.82, 1], [0, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const borderDraw = interpolate(frame, [16, 95], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const silkRoadDraw = interpolate(frame, [24, 145], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const silkRoadFlowOffset = -(frame * 1.4);

  const otukenPop = spring({ frame: Math.max(0, frame - 65), fps, config: { damping: 16, stiffness: 110 } });
  const karabalPop = spring({ frame: Math.max(0, frame - 105), fps, config: { damping: 16, stiffness: 110 } });

  const [anatoliaX, anatoliaY] = projectLonLat(34.5, 39.2);
  const [blackSeaX, blackSeaY] = projectLonLat(34.5, 43.2);
  const [caspianX, caspianY] = projectLonLat(50.8, 41.8);
  const [aralX, aralY] = projectLonLat(59.8, 45.2);
  const [baikalX, baikalY] = projectLonLat(108.0, 53.6);
  const [otukenX, otukenY] = projectLonLat(102.6, 47.4);
  const [karabalX, karabalY] = projectLonLat(102.4, 46.8);
  const [samarkandX, samarkandY] = projectLonLat(66.9, 39.6);
  const [kashgarX, kashgarY] = projectLonLat(76.0, 39.5);
  const [altayX, altayY] = projectLonLat(89.5, 48.8);
  const [tanriX, tanriY] = projectLonLat(80.5, 41.4);
  const [kinganX, kinganY] = projectLonLat(122.4, 46.8);
  const [westTurkX, westTurkY] = projectLonLat(67.5, 44.2);
  const [eastTurkX, eastTurkY] = projectLonLat(88.5, 40.2);
  const [steppeX, steppeY] = projectLonLat(72.5, 49.4);
  const [spanStartX, spanStartY] = projectLonLat(52.5, 55.6);
  const [spanEndX, spanEndY] = projectLonLat(121.5, 55.6);

  const spanProgress = interpolate(frame, [28, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={2}
      totalChapters={6}
      chapterLabel={viewMode === 'atlas' ? 'GERÇEK COĞRAFİ TARİH ATLASI' : 'ŞEMATİK HARİTA'}
      accentColor={ATLAS_ERAS[activeEraIdx].color}
      theme="light"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor={ATLAS_ERAS[activeEraIdx].color}
        theme="light"
      >
        {/* Crisp Editorial Light Ocean Base */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: isVisible('seas') ? '#D7EAF8' : '#F4F2EC',
            opacity: layerOpacity('seas'),
          }}
        />

        {viewMode === 'schematic' ? (
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <rect width="1920" height="1080" fill="#F7F6F2" />
            <path
              d="M 160 320 Q 520 220 960 220 Q 1400 220 1760 320 L 1780 740 Q 1400 840 960 840 Q 520 840 160 740 Z"
              fill="#EFECE2"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            <path
              d="M 355 485 Q 520 355 920 325 Q 1280 305 1565 425 Q 1575 610 1320 690 Q 950 735 570 675 Q 380 635 355 485 Z"
              fill="rgba(180, 83, 9, 0.14)"
              stroke="#B45309"
              strokeWidth="3.2"
            />
            <ellipse cx="290" cy="510" rx="48" ry="125" fill="#93C5FD" stroke="#0369A1" strokeWidth="2.5" />
            <text x="290" y="680" textAnchor="middle" fill="#0369A1" fontSize="22" fontWeight="800">HAZAR DENİZİ</text>
            <text x="1635" y="595" textAnchor="middle" fill="#334155" fontSize="22" fontWeight="800">KİNGAN DAĞLARI</text>
            <circle cx="1230" cy="450" r="11" fill="#B45309" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="1255" y="458" fill="#92400E" fontSize="22" fontWeight="800">ÖTÜKEN</text>
            <circle cx="1155" cy="560" r="10" fill="#047857" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="1180" y="568" fill="#065F46" fontSize="22" fontWeight="800">KARABALGASUN</text>
          </svg>
        ) : (
          /* LIGHT ACADEMIC HISTORICAL ATLAS (NATIONAL GEOGRAPHIC / TEXTBOOK QUALITY) */
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <linearGradient id="lightLandGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F6F3EB" />
                <stop offset="55%" stopColor="#EFEBE0" />
                <stop offset="100%" stopColor="#E8E2D4" />
              </linearGradient>
            </defs>

            {/* Real Latitude / Longitude Graticule */}
            <g opacity={0.32}>
              {[30, 40, 50, 60].map((lat) => {
                const [, y] = projectLonLat(60, lat);
                return (
                  <g key={`lat-${lat}`}>
                    <line x1="0" y1={y} x2="1920" y2={y} stroke="#94A3B8" strokeWidth="0.9" strokeDasharray="4 6" />
                    <text x="18" y={y - 6} fill="#64748B" fontSize="12" fontFamily="monospace">{lat}°K</text>
                  </g>
                );
              })}
              {[40, 60, 80, 100, 120].map((lon) => {
                const [x] = projectLonLat(lon, 40);
                return (
                  <g key={`lon-${lon}`}>
                    <line x1={x} y1="0" x2={x} y2="1080" stroke="#94A3B8" strokeWidth="0.9" strokeDasharray="4 6" />
                    <text x={x + 6} y="1062" fill="#64748B" fontSize="12" fontFamily="monospace">{lon}°D</text>
                  </g>
                );
              })}
            </g>

            {/* LAYER 1: PHYSICAL TERRAIN (NATURAL EARTH 50m LAND) */}
            {isVisible('terrain') && (
              <g opacity={layerOpacity('terrain')}>
                {EURASIA_LAND_PATHS.map((d, idx) => (
                  <path
                    key={`land-${idx}`}
                    d={d}
                    fill="url(#lightLandGrad)"
                    fillRule="evenodd"
                    stroke="#94A3B8"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                ))}
              </g>
            )}

            {/* LAYER 2: RIVERS & LAKES */}
            {isVisible('rivers') && (
              <g opacity={layerOpacity('rivers')}>
                {EURASIA_RIVER_PATHS.map((d, idx) => (
                  <path
                    key={`riv-${idx}`}
                    d={d}
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                ))}
                {EURASIA_LAKE_PATHS.map((d, idx) => (
                  <path key={`lake-${idx}`} d={d} fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.1" />
                ))}
                {EURASIA_MAJOR_LAKES.map((lake, idx) => (
                  <path key={`mlake-${idx}`} d={lake.d} fill="#93C5FD" stroke="#0369A1" strokeWidth="2.0" />
                ))}
              </g>
            )}

            {/* LAYER 3: MOUNTAINS */}
            {isVisible('mountains') && (
              <g opacity={layerOpacity('mountains')}>
                <path d={ALTAY_RIDGE} fill="none" stroke="rgba(180, 83, 9, 0.22)" strokeWidth="24" strokeLinecap="round" />
                <path d={ALTAY_RIDGE} fill="none" stroke="#92400E" strokeWidth="2.6" strokeDasharray="8 6" strokeLinecap="round" />

                <path d={TANRI_RIDGE} fill="none" stroke="rgba(180, 83, 9, 0.22)" strokeWidth="22" strokeLinecap="round" />
                <path d={TANRI_RIDGE} fill="none" stroke="#92400E" strokeWidth="2.6" strokeDasharray="8 6" strokeLinecap="round" />

                <path d={KINGAN_RIDGE} fill="none" stroke="rgba(71, 85, 105, 0.22)" strokeWidth="26" strokeLinecap="round" />
                <path d={KINGAN_RIDGE} fill="none" stroke="#334155" strokeWidth="2.8" strokeDasharray="8 6" strokeLinecap="round" />
              </g>
            )}

            {/* LAYER 4: HISTORICAL REGIONS */}
            {isVisible('historical-regions') && isVisible('borders') && (
              <g opacity={layerOpacity('historical-regions')}>
                <path d={TURKISTAN_HOMELAND_PATH} fill="rgba(217, 119, 6, 0.08)" />
                <path
                  d={TURKISTAN_HOMELAND_PATH}
                  fill="none"
                  stroke="#B45309"
                  strokeWidth="2.2"
                  strokeDasharray="10 8"
                  strokeDashoffset={3400 * borderDraw}
                />
                <line
                  x1={spanStartX}
                  y1={spanStartY}
                  x2={spanStartX + (spanEndX - spanStartX) * spanProgress}
                  y2={spanEndY}
                  stroke="#B45309"
                  strokeWidth="2.4"
                  strokeDasharray="9 7"
                />
                <circle cx={spanStartX} cy={spanStartY} r="5.5" fill="#0369A1" />
                <circle cx={spanStartX + (spanEndX - spanStartX) * spanProgress} cy={spanEndY} r="5.5" fill="#B45309" />
              </g>
            )}

            {/* LAYER 5: APPROXIMATE HISTORICAL EMPIRE DOMAINS */}
            {isVisible('empire-domains') && (
              <g opacity={layerOpacity('empire-domains')}>
                {hunOpacity > 0.01 && (
                  <path d={HUN_DOMAIN_PATH} fill="rgba(217, 119, 6, 0.22)" stroke="#B45309" strokeWidth="3.2" opacity={hunOpacity} />
                )}
                {gokturkOpacity > 0.01 && (
                  <path d={GOKTURK_DOMAIN_PATH} fill="rgba(3, 105, 161, 0.18)" stroke="#0369A1" strokeWidth="3.2" opacity={gokturkOpacity} />
                )}
                {uyghurOpacity > 0.01 && (
                  <path d={UYGHUR_DOMAIN_PATH} fill="rgba(4, 120, 87, 0.22)" stroke="#047857" strokeWidth="3.2" opacity={uyghurOpacity} />
                )}
              </g>
            )}

            {/* LAYER 6: SILK ROAD TRADE ROUTES */}
            {isVisible('trade-routes') && (
              <g opacity={layerOpacity('trade-routes')}>
                <path
                  d={SILK_ROAD_NORTH}
                  fill="none"
                  stroke="rgba(180, 83, 9, 0.28)"
                  strokeWidth="5"
                  strokeDasharray="2400"
                  strokeDashoffset={2400 * silkRoadDraw}
                />
                <path
                  d={SILK_ROAD_NORTH}
                  fill="none"
                  stroke="#B45309"
                  strokeWidth="2.4"
                  strokeDasharray="12 10"
                  strokeDashoffset={silkRoadFlowOffset}
                />
                <circle cx={samarkandX} cy={samarkandY} r="4.5" fill="#92400E" />
                <text x={samarkandX} y={samarkandY + 18} textAnchor="middle" fill="#78350F" fontSize="14" fontWeight="800">
                  Semerkant
                </text>
                <circle cx={kashgarX} cy={kashgarY} r="4.5" fill="#92400E" />
                <text x={kashgarX} y={kashgarY + 18} textAnchor="middle" fill="#78350F" fontSize="14" fontWeight="800">
                  Kaşgar · İpek Yolu
                </text>
              </g>
            )}

            {/* LAYER 7: HISTORICAL CENTERS */}
            {isVisible('cities') && (
              <g opacity={layerOpacity('cities')}>
                <g transform={`translate(${otukenX}, ${otukenY}) scale(${otukenPop})`}>
                  <circle r="9" fill="#B45309" stroke="#FFFFFF" strokeWidth="2.8" />
                  <line x1="8" y1="-8" x2="34" y2="-46" stroke="#B45309" strokeWidth="2" />
                  <rect x="34" y="-82" width="265" height="64" rx="10" fill="#FFFFFF" stroke="#B45309" strokeWidth="2" />
                  <text x="48" y="-56" fill="#92400E" fontSize="20" fontWeight="900">ÖTÜKEN</text>
                  <text x="48" y="-33" fill="#475569" fontSize="14" fontWeight="700">Asya Hun &amp; Göktürk Merkezi</text>
                </g>

                <g transform={`translate(${karabalX}, ${karabalY}) scale(${karabalPop})`}>
                  <circle r="8" fill="#047857" stroke="#FFFFFF" strokeWidth="2.6" />
                  <line x1="6" y1="8" x2="28" y2="48" stroke="#047857" strokeWidth="2" />
                  <rect x="28" y="32" width="272" height="64" rx="10" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
                  <text x="42" y="58" fill="#065F46" fontSize="20" fontWeight="900">KARABALGASUN</text>
                  <text x="42" y="81" fill="#475569" fontSize="14" fontWeight="700">Uygur Devleti Başkenti</text>
                </g>
              </g>
            )}

            {/* LAYER 8: CRISP DARK-INK CARTOGRAPHIC LABELS */}
            {isVisible('typography') && (
              <g opacity={layerOpacity('typography')}>
                <text x={anatoliaX} y={anatoliaY} textAnchor="middle" fill="#475569" fontSize="16" fontWeight="800" letterSpacing="2">ANADOLU</text>
                <text x={blackSeaX} y={blackSeaY} textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="700">Karadeniz</text>

                <text x={caspianX} y={caspianY + 95} textAnchor="middle" fill="#0369A1" fontSize="21" fontWeight="900">HAZAR DENİZİ</text>
                <text x={caspianX} y={caspianY + 116} textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">Batı Sınırı</text>

                <text x={aralX} y={aralY + 34} textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">Aral Gölü</text>
                <text x={baikalX + 18} y={baikalY - 14} textAnchor="start" fill="#0369A1" fontSize="15" fontWeight="800">Baykal Gölü</text>

                <text x={westTurkX} y={westTurkY} textAnchor="middle" fill="#334155" fontSize="16" fontWeight="700" fontStyle="italic">
                  Batı Türkistan
                </text>
                <text x={eastTurkX} y={eastTurkY} textAnchor="middle" fill="#334155" fontSize="16" fontWeight="700" fontStyle="italic">
                  Doğu Türkistan
                </text>
                <text x={steppeX} y={steppeY} textAnchor="middle" fill="#92400E" fontSize="17" fontWeight="800" letterSpacing="3">
                  ORTA ASYA BOZKIRLARI
                </text>

                <text x={altayX} y={altayY - 18} textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="800">Altay Dağları</text>
                <text x={tanriX} y={tanriY - 20} textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="800">Tanrı Dağları</text>

                <text x={kinganX - 18} y={kinganY - 122} textAnchor="end" fill="#0F172A" fontSize="19" fontWeight="900">KİNGAN DAĞLARI</text>
                <text x={kinganX - 18} y={kinganY - 100} textAnchor="end" fill="#475569" fontSize="14" fontWeight="700">Doğu Sınırı</text>

                <text x={(spanStartX + spanEndX) / 2} y={spanStartY - 14} textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="900" letterSpacing="2">
                  HAZAR DENİZİ ↔ KİNGAN DAĞLARI · İLK TÜRK DEVLETLERİNİN ANA YURDU
                </text>
              </g>
            )}
          </svg>
        )}
      </CinematicCameraRig>

      {/* Fixed Bottom-Left Light Editorial Atlas Card */}
      <div
        style={{
          position: 'absolute',
          left: 64,
          bottom: 42,
          padding: '14px 24px',
          borderRadius: 14,
          background: 'rgba(255, 255, 255, 0.96)',
          border: `1.5px solid ${ATLAS_ERAS[activeEraIdx].color}`,
          boxShadow: '0 10px 28px rgba(15, 23, 42, 0.1)',
          zIndex: 25,
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.14em', color: ATLAS_ERAS[activeEraIdx].color }}>
          NATURAL EARTH 50M · YAKLAŞIK TARİHÎ HÂKİMİYET ATLASI
        </div>
        <div style={{ fontSize: 25, fontWeight: 900, color: '#0F172A', marginTop: 4 }}>
          {scene.overlays.titleText}
        </div>
      </div>

      {/* Fixed Bottom-Right Light Era Timeline Strip */}
      {viewMode === 'atlas' && (
        <div
          style={{
            position: 'absolute',
            right: 64,
            bottom: 42,
            display: 'flex',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 14,
            background: 'rgba(255, 255, 255, 0.96)',
            border: '1px solid #CBD5E1',
            boxShadow: '0 10px 28px rgba(15, 23, 42, 0.1)',
            zIndex: 25,
          }}
        >
          {ATLAS_ERAS.map((era, idx) => {
            const active = idx === activeEraIdx;
            return (
              <div
                key={era.id}
                style={{
                  padding: '8px 14px',
                  borderRadius: 10,
                  background: active ? `${era.color}16` : 'transparent',
                  border: active ? `1.5px solid ${era.color}` : '1px solid transparent',
                  opacity: active ? 1 : 0.55,
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 800, color: era.color, letterSpacing: '0.06em' }}>
                  {era.year}
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#0F172A', marginTop: 2 }}>
                  {era.label}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DocumentaryShell>
  );
};
