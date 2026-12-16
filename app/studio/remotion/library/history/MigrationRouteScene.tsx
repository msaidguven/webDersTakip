'use client';
import React, { useMemo } from 'react';
import {
  CENTRAL_ASIA_MIGRATION_REFERENCE,
  verifyHistoricalMapIntegrity,
} from '../../../data/geo/geoCatalog';
import { MigrationRouteSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';
import {
  AnimatedVectorArrow,
  CalloutAnnotation,
  computeTriggerProgressAtSec,
  RegionHighlightSpotlight,
  SvgPathDraw,
  useSceneSyncClock,
} from '../../engine';
import { GeoBaseMapCanvas } from '../../map/GeoBaseMapCanvas';
import { createGeoViewportProjector } from '../../map/geoProjectionEngine';
import { MapTimelineOrLegendStrip, MapTitlePlaque } from '../../map/MapHudOverlays';

export interface MigrationRouteSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

export const MigrationRouteScene: React.FC<MigrationRouteSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: MigrationRouteSceneConfig =
    scene.componentConfig?.kind === 'MigrationRouteScene'
      ? scene.componentConfig
      : {
          kind: 'MigrationRouteScene',
          geoDataset: {
            datasetId: 'natural-earth-50m-eurasia',
            sourceName: 'Natural Earth 50m Physical',
            license: 'Public Domain (CC0)',
            boundaryEpoch: 'physical-geography-only',
            historicalPeriodLabel: 'MÖ II. Binyıl – MS XI. Yüzyıl',
            projection: 'mercator',
            viewport: { minLon: 20, maxLon: 128, minLat: 22, maxLat: 60 },
          },
          homelandRegion: CENTRAL_ASIA_MIGRATION_REFERENCE.homeland,
          physicalLandmarks: CENTRAL_ASIA_MIGRATION_REFERENCE.landmarks,
          migrationRoutes: CENTRAL_ASIA_MIGRATION_REFERENCE.routes,
          eraTimeline: [
            { id: 'era-1', period: 'ANA YURT', label: 'Orta Asya Bozkırları' },
            { id: 'era-2', period: 'IV. YÜZYIL', label: 'Kuzey Kol & Kavimler Göçü' },
            { id: 'era-3', period: 'X–XI. YÜZYIL', label: 'Batı Kol & Anadolu' },
          ],
        };

  const integrity = useMemo(
    () =>
      verifyHistoricalMapIntegrity({
        geoDataset: config.geoDataset,
        regions: [config.homelandRegion],
        requirePeriodBoundaries: true,
      }),
    [config.geoDataset, config.homelandRegion]
  );

  const safeGeoDataset = useMemo(
    () => ({
      ...config.geoDataset,
      boundaryEpoch: 'physical-geography-only' as const,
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

  const homelandValid = config.homelandRegion.coordinates.length >= 3;
  const homelandPathD = useMemo(
    () => (homelandValid ? projector.ringToPathD(config.homelandRegion.coordinates, true) : ''),
    [homelandValid, projector, config.homelandRegion.coordinates]
  );

  const homelandCenter = useMemo(() => {
    if (!homelandValid) return projector.projectPoint(85, 46);
    const coords = config.homelandRegion.coordinates;
    const lon = coords.reduce((s, c) => s + c[0], 0) / coords.length;
    const lat = coords.reduce((s, c) => s + c[1], 0) / coords.length;
    return projector.projectPoint(lon, lat);
  }, [homelandValid, config.homelandRegion.coordinates, projector]);

  const homelandProgress = config.homelandRegion.trigger
    ? computeTriggerProgressAtSec({
        currentSec,
        trigger: config.homelandRegion.trigger,
        audio: scene.sceneAudio,
        scene,
      }).progress
    : Math.min(1, sceneProgress / 0.24);

  const activeEraIdx = useMemo(() => {
    const eras = config.eraTimeline;
    if (eras.length === 0) return 0;
    for (let i = eras.length - 1; i >= 0; i--) {
      const tr = eras[i].trigger;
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
  }, [config.eraTimeline, currentSec, sceneProgress, scene]);

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="TARİH BELGESELİ · GÖÇ GÜZERGÂHLARI VE COĞRAFİ HAVZA"
      accentColor="#D97706"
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
        accentColor="#D97706"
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
          {/* 1. Ana Yurt Bölge Vurgusu */}
          {homelandValid && (
            <>
              <SvgPathDraw
                d={homelandPathD}
                progress={homelandProgress}
                stroke={config.homelandRegion.strokeColor || '#B45309'}
                strokeWidth={3.2}
                fill={config.homelandRegion.fillColor || '#D97706'}
                fillOpacityAfterDraw={0.17}
              />
              <RegionHighlightSpotlight
                center={homelandCenter}
                rx={175}
                ry={85}
                color="#B45309"
                label={config.homelandRegion.label}
                progress={homelandProgress}
              />
            </>
          )}

          {/* 2. Coğrafi Unsurlar (Hazar Denizi, Aral Gölü, Altay, Tanrı, Kingan, Ötüken) */}
          {config.physicalLandmarks.map((lm, idx) => {
            const pt = projector.projectPoint(lm.lon, lm.lat);
            const prog = lm.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: lm.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - idx * 0.03) / 0.18));

            if (lm.category === 'capital') {
              return (
                <CalloutAnnotation
                  key={lm.id}
                  anchor={pt}
                  title={lm.label}
                  subtitle="Ana Yurt Merkezi"
                  badge="MERKEZ"
                  offsetX={145}
                  offsetY={-85}
                  accentColor="#B45309"
                  progress={prog}
                />
              );
            }

            const isWater = lm.category === 'sea' || lm.category === 'lake';
            const isMtn = lm.category === 'mountain';
            return (
              <g key={lm.id} opacity={prog}>
                {isMtn && (
                  <polygon
                    points={`${pt.x},${pt.y - 9} ${pt.x - 9},${pt.y + 7} ${pt.x + 9},${pt.y + 7}`}
                    fill="#92400E"
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />
                )}
                <rect
                  x={pt.x - (lm.label.length * 4.8 + 12)}
                  y={pt.y + (isMtn ? 11 : -12)}
                  width={lm.label.length * 9.6 + 24}
                  height={24}
                  rx={6}
                  fill={isWater ? 'rgba(255, 255, 255, 0.88)' : 'rgba(254, 243, 199, 0.92)'}
                  stroke={isWater ? '#0284C7' : '#B45309'}
                  strokeWidth={1.2}
                />
                <text
                  x={pt.x}
                  y={pt.y + (isMtn ? 27 : 5)}
                  textAnchor="middle"
                  fill={isWater ? '#0369A1' : '#78350F'}
                  fontSize={14}
                  fontWeight={800}
                >
                  {lm.label}
                </text>
              </g>
            );
          })}

          {/* 3. Hareketli Göç Güzergâhı Okları ve Göç Eden Topluluk İşaretleri */}
          {config.migrationRoutes.map((route, idx) => {
            const pts = route.waypoints.map(([lon, lat]) => projector.projectPoint(lon, lat));
            const routeStart = 0.22 + idx * (0.55 / Math.max(1, config.migrationRoutes.length));
            const prog = route.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: route.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - routeStart) / 0.26));

            return (
              <AnimatedVectorArrow
                key={route.id}
                waypoints={pts}
                smoothRoute={true}
                progress={prog}
                color={route.color || '#D97706'}
                strokeWidth={5}
                softGlow={true}
                travelingBeadCount={4}
                beadColor="#FEF3C7"
                label={route.label}
              />
            );
          })}
        </GeoBaseMapCanvas>
      </CinematicCameraRig>

      {/* Üst Sol Göç Nedenleri Bilgi Kutuları (Varsa — Kuzeydoğu Sibirya rotasıyla çakışmaz) */}
      {config.causesCallouts && config.causesCallouts.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 86,
            left: 56,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            maxWidth: 390,
            zIndex: 28,
            pointerEvents: 'none',
          }}
        >
          {config.causesCallouts.map((c, idx) => {
            const prog = c.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: c.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - 0.14 - idx * 0.15) / 0.2));
            if (prog <= 0.02) return null;
            return (
              <div
                key={c.id}
                style={{
                  opacity: prog,
                  transform: `translateX(${-(1 - prog) * 20}px)`,
                  padding: '10px 16px',
                  borderRadius: 12,
                  background: 'rgba(255, 255, 255, 0.94)',
                  borderLeft: '4px solid #D97706',
                  boxShadow: '0 8px 22px rgba(15, 23, 42, 0.1)',
                  fontSize: 15,
                  fontWeight: 700,
                  color: '#0F172A',
                }}
              >
                {c.text}
              </div>
            );
          })}
        </div>
      )}

      <MapTitlePlaque
        kicker="TARİHSEL GÖÇ HARİTASI"
        title={scene.overlays.titleText || scene.title}
        periodOrSubtitle={safeGeoDataset.historicalPeriodLabel}
        accentColor="#D97706"
        missingBoundaryNotice={integrity.missingBoundaryNotice}
      />

      <MapTimelineOrLegendStrip
        mode="timeline"
        geoDataset={safeGeoDataset}
        items={config.eraTimeline.map((e, idx) => ({
          id: e.id,
          topLabel: e.period,
          label: e.label,
          color: '#D97706',
          active: idx === activeEraIdx,
        }))}
      />
    </DocumentaryShell>
  );
};
