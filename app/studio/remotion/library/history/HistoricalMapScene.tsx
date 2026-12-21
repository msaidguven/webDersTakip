'use client';
import React, { useMemo } from 'react';
import { CENTRAL_ASIA_MIGRATION_REFERENCE } from '../../../data/geo/geoCatalog';
import { HistoricalMapSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { DocumentaryShell } from '../../components/DocumentaryShell';
import {
  AnimatedVectorArrow,
  CalloutAnnotation,
  computeTriggerProgressAtSec,
  SvgPathDraw,
  useSceneSyncClock,
} from '../../engine';
import { GeoBaseMapCanvas } from '../../map/GeoBaseMapCanvas';
import { createGeoViewportProjector } from '../../map/geoProjectionEngine';
import { CONCEPT_FLOW_DARK_PALETTE } from '../../theme/lessonTheme';
import { NarrationBand } from '../shared/NarrationBand';

export interface HistoricalMapSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

interface PlacedLabel {
  x: number;
  y: number;
  textAnchor: 'middle' | 'start' | 'end';
}

const FIXED_ANATOLIA_VIEWPORT = {
  minLon: 32,
  maxLon: 46,
  minLat: 35.5,
  maxLat: 42.5,
};

export const HistoricalMapScene: React.FC<HistoricalMapSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress, frame } = useSceneSyncClock(scene);

  const config: HistoricalMapSceneConfig =
    scene.componentConfig?.kind === 'HistoricalMapScene'
      ? scene.componentConfig
      : {
          kind: 'HistoricalMapScene',
          geoDataset: {
            datasetId: 'natural-earth-50m-eurasia',
            sourceName: 'Natural Earth 50m Physical',
            license: 'Public Domain (CC0)',
            boundaryEpoch: 'historical-period-verified',
            historicalPeriodLabel: 'Tarihsel Dönem Atlası',
            projection: 'mercator',
            viewport: FIXED_ANATOLIA_VIEWPORT,
          },
          features: CENTRAL_ASIA_MIGRATION_REFERENCE.landmarks,
          regions: [],
          routes: [],
        };

  const safeGeoDataset = useMemo(
    () => ({
      ...config.geoDataset,
      viewport: FIXED_ANATOLIA_VIEWPORT,
      boundaryEpoch:
        config.geoDataset.boundaryEpoch === 'modern-political'
          ? ('physical-geography-only' as const)
          : config.geoDataset.boundaryEpoch,
    }),
    [config.geoDataset]
  );

  const projector = useMemo(
    () =>
      createGeoViewportProjector(
        FIXED_ANATOLIA_VIEWPORT,
        safeGeoDataset.projection,
        1760,
        700
      ),
    [safeGeoDataset.projection]
  );

  const validRegions = (config.regions || []).filter((r) => r.coordinates.length >= 3);
  const routes = config.routes || [];
  const features = config.features || [];

  const featureStates = features.map((feat, idx) => {
    const pt = projector.projectPoint(feat.lon, feat.lat);
    const prog = feat.trigger
      ? computeTriggerProgressAtSec({
          currentSec,
          trigger: feat.trigger,
          audio: scene.sceneAudio,
          scene,
        }).progress
      : Math.min(1, Math.max(0, (sceneProgress - idx * 0.06) / 0.25));
    return { feat, idx, pt, prog };
  });

  const activeFeatureIndex = featureStates.reduce(
    (latest, item) => (item.prog > 0.1 ? item.idx : latest),
    -1
  );

  const cityStates = featureStates.filter(
    (item) =>
      item.feat.category !== 'sea' &&
      item.feat.category !== 'lake' &&
      item.feat.category !== 'mountain' &&
      item.feat.category !== 'capital' &&
      item.feat.category !== 'battle'
  );

  const visibleCities = cityStates.filter((c) => c.prog > 0.05);
  const allCitiesVisible = cityStates.length > 0 && visibleCities.length === cityStates.length;

  // Çakışmasız şehir etiketi yerleştirme (üst / alt / sağ / sol)
  const placedLabels: PlacedLabel[] = [];
  const cityLabelMap = new Map<string, PlacedLabel>();
  for (const item of visibleCities) {
    const candidates: PlacedLabel[] = [
      { x: item.pt.x, y: item.pt.y - 20, textAnchor: 'middle' },
      { x: item.pt.x, y: item.pt.y + 36, textAnchor: 'middle' },
      { x: item.pt.x + 20, y: item.pt.y + 9, textAnchor: 'start' },
      { x: item.pt.x - 20, y: item.pt.y + 9, textAnchor: 'end' },
    ];
    const chosen =
      candidates.find(
        (cand) =>
          placedLabels.every((prev) => Math.hypot(prev.x - cand.x, prev.y - cand.y) > 62) &&
          visibleCities.every(
            (other) => other.feat.id === item.feat.id || Math.hypot(other.pt.x - cand.x, other.pt.y - cand.y) > 42
          )
      ) ?? candidates[0];
    placedLabels.push(chosen);
    cityLabelMap.set(item.feat.id, chosen);
  }

  // Son şehir göründüğünde şehir kümesinin ALTINA "Vilayet-i Sitte" etiketi
  let regionLabelPos: { x: number; y: number } | null = null;
  if (allCitiesVisible && visibleCities.length > 0) {
    const cx = visibleCities.reduce((s, c) => s + c.pt.x, 0) / visibleCities.length;
    const maxSouthY = Math.max(
      ...visibleCities.map((c) => c.pt.y),
      ...placedLabels.map((l) => l.y)
    );
    const cy = maxSouthY + 48;
    const inBounds = cx > 140 && cx < 1620 && cy > 40 && cy < 665;
    const clear =
      inBounds &&
      visibleCities.every((c) => Math.hypot(c.pt.x - cx, c.pt.y - cy) > 55) &&
      placedLabels.every((l) => Math.hypot(l.x - cx, l.y - cy) > 50);
    if (clear) {
      regionLabelPos = { x: cx, y: cy };
    }
  }

  const rawPeriod = (safeGeoDataset.historicalPeriodLabel || '').trim();
  const periodLabel = rawPeriod
    ? /^şematik\s*harita\s*:?/i.test(rawPeriod)
      ? rawPeriod
      : `Şematik harita: ${rawPeriod}`
    : '';

  const refLabels = [
    { id: 'ref-karadeniz', text: 'Karadeniz', pt: projector.projectPoint(37.5, 41.8) },
    { id: 'ref-akdeniz', text: 'Akdeniz', pt: projector.projectPoint(34.2, 36.1) },
    { id: 'ref-suriye', text: 'Suriye', pt: projector.projectPoint(38.5, 36.1) },
    { id: 'ref-irak', text: 'Irak', pt: projector.projectPoint(43.2, 36.2) },
  ].filter(
    (ref) =>
      ref.pt.x > 80 &&
      ref.pt.x < 1840 &&
      ref.pt.y > 50 &&
      ref.pt.y < 1020 &&
      visibleCities.every((c) => Math.hypot(c.pt.x - ref.pt.x, c.pt.y - ref.pt.y) > 70) &&
      placedLabels.every((lbl) => Math.hypot(lbl.x - ref.pt.x, lbl.y - ref.pt.y) > 70)
  );

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel=""
      accentColor={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke}
      theme="legacy-dark"
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: CONCEPT_FLOW_DARK_PALETTE.backgroundRadial,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
          padding: '76px 80px 210px',
          boxSizing: 'border-box',
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: 56,
            fontWeight: 750,
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            color: CONCEPT_FLOW_DARK_PALETTE.titleText,
            textAlign: 'center',
            maxWidth: 1640,
            flexShrink: 0,
          }}
        >
          {scene.title}
        </h2>

        <div
          style={{
            position: 'relative',
            flex: 1,
            width: '100%',
            borderRadius: 28,
            border: `2px solid ${CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke}`,
            boxShadow: `0 18px 46px ${CONCEPT_FLOW_DARK_PALETTE.accents.cyan.glow}`,
            backgroundColor: '#0B1830',
            overflow: 'hidden',
          }}
        >
          <GeoBaseMapCanvas
            geoDataset={safeGeoDataset}
            projector={projector}
            layers={{
              graticule: true,
              land: true,
              modernPoliticalBorders: true,
              physicalRegions: false,
              rivers: false,
              lakes: true,
              seaLabels: false,
            }}
            stylePalette={{
              oceanFill: '#0B1830',
              landFill: '#2A3D5C',
              neighborFill: '#182844',
              landStroke: 'rgba(186, 230, 253, 0.6)',
              borderStroke: 'rgba(186, 230, 253, 0.65)',
              lakeFill: '#0B1830',
              lakeStroke: 'rgba(186, 230, 253, 0.5)',
              graticuleStroke: 'rgba(148, 163, 184, 0.08)',
            }}
          >
            {/* 1. Tarihî Bölge / Hâkimiyet Havzaları */}
            {validRegions.map((reg, idx) => {
              const pathD = projector.ringToPathD(reg.coordinates, true);
              const prog = reg.trigger
                ? computeTriggerProgressAtSec({
                    currentSec,
                    trigger: reg.trigger,
                    audio: scene.sceneAudio,
                    scene,
                  }).progress
                : Math.min(1, Math.max(0, (sceneProgress - idx * 0.12) / 0.35));

              const centerPt = projector.projectPoint(
                reg.coordinates.reduce((s, c) => s + c[0], 0) / reg.coordinates.length,
                reg.coordinates.reduce((s, c) => s + c[1], 0) / reg.coordinates.length
              );

              return (
                <g key={reg.id}>
                  <SvgPathDraw
                    d={pathD}
                    progress={prog}
                    stroke={reg.strokeColor || '#FBBF24'}
                    strokeWidth={3}
                    fill={reg.fillColor || '#FBBF24'}
                    fillOpacityAfterDraw={0.14}
                  />
                  {prog > 0.65 && (
                    <text
                      x={centerPt.x}
                      y={centerPt.y}
                      textAnchor="middle"
                      fill="#FBBF24"
                      fontSize={22}
                      fontWeight={800}
                      letterSpacing="0.06em"
                      opacity={Math.min(1, (prog - 0.65) / 0.35)}
                    >
                      {reg.label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* 2. Rotalar */}
            {routes.map((rt, idx) => {
              const pts = rt.waypoints.map(([lon, lat]) => projector.projectPoint(lon, lat));
              const prog = rt.trigger
                ? computeTriggerProgressAtSec({
                    currentSec,
                    trigger: rt.trigger,
                    audio: scene.sceneAudio,
                    scene,
                  }).progress
                : Math.min(1, Math.max(0, (sceneProgress - 0.15 - idx * 0.12) / 0.45));

              return (
                <AnimatedVectorArrow
                  key={rt.id}
                  waypoints={pts}
                  progress={prog}
                  color={rt.color || '#22D3EE'}
                  strokeWidth={4}
                  dashed={true}
                  travelingBeadCount={3}
                  label={rt.label}
                />
              );
            })}

            {/* 3. Coğrafi Unsurlar ve Şehirler */}
            {featureStates.map(({ feat, idx, pt, prog }) => {
              const isActive = idx === activeFeatureIndex;
              if (feat.category === 'capital' || feat.category === 'battle') {
                return (
                  <CalloutAnnotation
                    key={feat.id}
                    anchor={pt}
                    title={feat.label}
                    badge={feat.category === 'capital' ? 'TARİHÎ MERKEZ' : 'ÖNEMLİ NOKTA'}
                    offsetX={idx % 2 === 0 ? 150 : -150}
                    offsetY={idx % 3 === 0 ? -78 : 74}
                    accentColor={feat.category === 'battle' ? '#F87171' : '#FBBF24'}
                    progress={prog}
                  />
                );
              }

              if (feat.category === 'sea' || feat.category === 'lake' || feat.category === 'mountain') {
                return null;
              }

              if (prog <= 0.05) return null;
              const labelPos = cityLabelMap.get(feat.id) ?? {
                x: pt.x,
                y: pt.y - 20,
                textAnchor: 'middle' as const,
              };
              const burstProgress = Math.min(1, prog / 0.75);
              const burstRadius = 12 + burstProgress * 24;
              const burstOpacity = prog < 0.75 ? (1 - burstProgress) * 0.8 : 0;

              return (
                <g key={feat.id} opacity={Math.min(1, prog * 1.4)}>
                  {burstOpacity > 0.01 && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={burstRadius}
                      fill="none"
                      stroke="#FBBF24"
                      strokeWidth={2.5}
                      opacity={burstOpacity}
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={15}
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth={1.8}
                    opacity={0.45}
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={8}
                    fill="#FBBF24"
                    stroke="#050B18"
                    strokeWidth={2.5}
                    style={{ filter: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.55))' }}
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    textAnchor={labelPos.textAnchor}
                    fill="#F8FAFC"
                    stroke="#050B18"
                    strokeWidth={6}
                    paintOrder="stroke"
                    fontSize={28}
                    fontWeight={800}
                  >
                    {feat.label}
                  </text>
                </g>
              );
            })}

            {regionLabelPos && (
              <text
                x={regionLabelPos.x}
                y={regionLabelPos.y}
                textAnchor="middle"
                fill="#FBBF24"
                stroke="#050B18"
                strokeWidth={7}
                paintOrder="stroke"
                fontSize={34}
                fontWeight={800}
              >
                Vilayet-i Sitte
              </text>
            )}

            {refLabels.map((ref) => (
              <text
                key={ref.id}
                x={ref.pt.x}
                y={ref.pt.y}
                textAnchor="middle"
                fill="rgba(203, 213, 225, 0.4)"
                fontSize={24}
                fontWeight={600}
              >
                {ref.text}
              </text>
            ))}
          </GeoBaseMapCanvas>

          {periodLabel && (
            <div
              style={{
                position: 'absolute',
                left: 24,
                bottom: 18,
                fontSize: 20,
                fontWeight: 500,
                color: 'rgba(203, 213, 225, 0.72)',
                pointerEvents: 'none',
              }}
            >
              {periodLabel}
            </div>
          )}
        </div>

        <NarrationBand
          scene={scene}
          accentColor={CONCEPT_FLOW_DARK_PALETTE.accents.cyan.stroke}
        />
      </div>
    </DocumentaryShell>
  );
};
