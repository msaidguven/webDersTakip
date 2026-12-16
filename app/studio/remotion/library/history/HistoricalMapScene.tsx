'use client';
import React, { useMemo } from 'react';
import { CENTRAL_ASIA_MIGRATION_REFERENCE, verifyHistoricalMapIntegrity } from '../../../data/geo/geoCatalog';
import { HistoricalMapSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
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
import { MapTimelineOrLegendStrip, MapTitlePlaque } from '../../map/MapHudOverlays';

export interface HistoricalMapSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

export const HistoricalMapScene: React.FC<HistoricalMapSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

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
            viewport: { minLon: 24, maxLon: 126, minLat: 24, maxLat: 58 },
          },
          features: CENTRAL_ASIA_MIGRATION_REFERENCE.landmarks,
          regions: [],
          routes: [],
        };

  const integrity = useMemo(
    () =>
      verifyHistoricalMapIntegrity({
        geoDataset: config.geoDataset,
        regions: config.regions,
        requirePeriodBoundaries: false,
      }),
    [config.geoDataset, config.regions]
  );

  // Tarihî haritada modern siyasi sınır asla gösterilmez
  const safeGeoDataset = useMemo(
    () => ({
      ...config.geoDataset,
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
        safeGeoDataset.viewport,
        safeGeoDataset.projection,
        1920,
        1080
      ),
    [safeGeoDataset]
  );

  const validRegions = (config.regions || []).filter((r) => r.coordinates.length >= 3);
  const routes = config.routes || [];
  const features = config.features || [];
  const eras = useMemo(() => config.eraTimeline || [], [config.eraTimeline]);

  const activeEraIndex = useMemo(() => {
    if (eras.length === 0) return -1;
    for (let i = eras.length - 1; i >= 0; i--) {
      const tr = eras[i].activeTrigger;
      if (tr) {
        const p = computeTriggerProgressAtSec({
          currentSec,
          trigger: tr,
          audio: scene.sceneAudio,
          scene,
        });
        if (p.progress > 0) return i;
      }
    }
    return Math.min(eras.length - 1, Math.floor(sceneProgress * eras.length));
  }, [eras, currentSec, sceneProgress, scene]);

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="TARİH HARİTASI · FİZİKİ VE DÖNEMSEL ATLAS"
      accentColor="#B45309"
      theme="light"
    >
      <CinematicCameraRig
        camera={scene.camera}
        keyframes={scene.cameraTimeline}
        audio={scene.sceneAudio}
        scene={scene}
        lonLatProjector={projector.project}
        clampToStageBounds={true}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor="#B45309"
        theme="light"
      >
        <GeoBaseMapCanvas
          geoDataset={safeGeoDataset}
          projector={projector}
          layers={{
            graticule: true,
            land: true,
            modernPoliticalBorders: false,
            physicalRegions: true,
            rivers: true,
            lakes: true,
            seaLabels: true,
          }}
        >
          {/* 1. Doğrulanmış Tarihî Bölge / Hâkimiyet Havzaları */}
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
                  stroke={reg.strokeColor || '#B45309'}
                  strokeWidth={3}
                  fill={reg.fillColor || '#D97706'}
                  fillOpacityAfterDraw={0.18}
                />
                {prog > 0.65 && (
                  <text
                    x={centerPt.x}
                    y={centerPt.y}
                    textAnchor="middle"
                    fill={reg.strokeColor || '#78350F'}
                    fontSize={18}
                    fontWeight={900}
                    letterSpacing="0.08em"
                    opacity={Math.min(1, (prog - 0.65) / 0.35)}
                  >
                    {reg.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* 2. Hareketli Ticaret / Sefer Güzergâhları */}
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
                color={rt.color || '#B45309'}
                strokeWidth={4}
                dashed={rt.style === 'trade-route'}
                travelingBeadCount={3}
                label={rt.label}
              />
            );
          })}

          {/* 3. Doğrulanmış Coğrafi Unsurlar ve Tarihî Merkezler */}
          {features.map((feat, idx) => {
            const pt = projector.projectPoint(feat.lon, feat.lat);
            const prog = feat.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: feat.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - idx * 0.06) / 0.25));

            if (feat.category === 'capital' || feat.category === 'battle') {
              return (
                <CalloutAnnotation
                  key={feat.id}
                  anchor={pt}
                  title={feat.label}
                  badge={feat.category === 'capital' ? 'TARİHÎ MERKEZ' : 'ÖNEMLİ NOKTA'}
                  offsetX={idx % 2 === 0 ? 150 : -150}
                  offsetY={idx % 3 === 0 ? -78 : 74}
                  accentColor={feat.category === 'battle' ? '#DC2626' : '#B45309'}
                  progress={prog}
                />
              );
            }

            const isWater = feat.category === 'sea' || feat.category === 'lake';
            const isMtn = feat.category === 'mountain';
            return (
              <g key={feat.id} opacity={prog}>
                {!isWater && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isMtn ? 5 : 6}
                    fill={isMtn ? '#78350F' : '#1E293B'}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                )}
                <text
                  x={pt.x}
                  y={pt.y - (isWater ? 0 : 12)}
                  textAnchor="middle"
                  fill={isWater ? '#0369A1' : isMtn ? '#78350F' : '#0F172A'}
                  fontSize={isWater ? 17 : 15}
                  fontWeight={800}
                  fontStyle={isWater ? 'italic' : 'normal'}
                >
                  {feat.label}
                </text>
              </g>
            );
          })}
        </GeoBaseMapCanvas>
      </CinematicCameraRig>

      <MapTitlePlaque
        kicker="DOĞRULANMIŞ FİZİKİ & TARİHÎ COĞRAFYA"
        title={scene.overlays.titleText || scene.title}
        periodOrSubtitle={safeGeoDataset.historicalPeriodLabel}
        accentColor="#B45309"
        missingBoundaryNotice={integrity.missingBoundaryNotice}
      />

      <MapTimelineOrLegendStrip
        mode="timeline"
        geoDataset={safeGeoDataset}
        items={eras.map((e, idx) => ({
          id: e.id,
          topLabel: e.period,
          label: e.label,
          color: '#B45309',
          active: idx === activeEraIndex,
        }))}
      />
    </DocumentaryShell>
  );
};
