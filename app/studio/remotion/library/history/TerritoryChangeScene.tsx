'use client';
import React, { useMemo } from 'react';
import { verifyHistoricalMapIntegrity } from '../../../data/geo/geoCatalog';
import { TerritoryChangeSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';
import {
  CalloutAnnotation,
  computeTriggerProgressAtSec,
  ShapeMorph,
  useSceneSyncClock,
} from '../../engine';
import { GeoBaseMapCanvas } from '../../map/GeoBaseMapCanvas';
import { createGeoViewportProjector } from '../../map/geoProjectionEngine';
import { MapTimelineOrLegendStrip, MapTitlePlaque } from '../../map/MapHudOverlays';

export interface TerritoryChangeSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const SNAPSHOT_COLORS = ['#D97706', '#0369A1', '#047857', '#7C3AED'];

export const TerritoryChangeScene: React.FC<TerritoryChangeSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: TerritoryChangeSceneConfig =
    scene.componentConfig?.kind === 'TerritoryChangeScene'
      ? scene.componentConfig
      : {
          kind: 'TerritoryChangeScene',
          geoDataset: {
            datasetId: 'natural-earth-50m-eurasia',
            sourceName: 'Natural Earth 50m Physical',
            license: 'Public Domain (CC0)',
            boundaryEpoch: 'historical-period-verified',
            historicalPeriodLabel: 'MÖ 220 – MS 840',
            projection: 'mercator',
            viewport: { minLon: 44, maxLon: 130, minLat: 30, maxLat: 58 },
          },
          snapshots: [
            {
              id: 'snap-hun',
              periodLabel: 'MÖ 220 – MS 216',
              polityName: 'Asya Hun Devleti (Yaklaşık Havza)',
              capital: { id: 'cap-otuken-1', label: 'Ötüken', lon: 102.6, lat: 47.4, category: 'capital' },
              territory: {
                id: 'poly-hun',
                label: 'Asya Hun',
                approximateBoundary: true,
                coordinates: [
                  [76.0, 47.5],
                  [88.0, 51.8],
                  [104.0, 52.2],
                  [118.5, 49.5],
                  [119.5, 43.0],
                  [108.5, 40.8],
                  [95.0, 40.5],
                  [83.0, 42.0],
                ],
              },
            },
            {
              id: 'snap-gokturk',
              periodLabel: 'MS 552 – 744',
              polityName: 'Göktürk Devleti (Yaklaşık Havza)',
              capital: { id: 'cap-otuken-2', label: 'Ötüken', lon: 102.6, lat: 47.4, category: 'capital' },
              territory: {
                id: 'poly-gokturk',
                label: 'Göktürkler',
                approximateBoundary: true,
                coordinates: [
                  [54.5, 46.0],
                  [64.0, 50.2],
                  [80.0, 52.6],
                  [102.0, 52.4],
                  [117.5, 49.8],
                  [119.0, 43.2],
                  [105.0, 41.0],
                  [88.0, 40.2],
                  [72.0, 39.5],
                  [58.0, 41.5],
                ],
              },
            },
            {
              id: 'snap-uyghur',
              periodLabel: 'MS 744 – 840',
              polityName: 'Uygur Devleti (Yaklaşık Havza)',
              capital: { id: 'cap-karabal', label: 'Karabalgasun', lon: 102.4, lat: 46.8, category: 'capital' },
              territory: {
                id: 'poly-uyghur',
                label: 'Uygurlar',
                approximateBoundary: true,
                coordinates: [
                  [81.0, 44.0],
                  [90.5, 50.2],
                  [104.5, 51.4],
                  [114.0, 48.8],
                  [113.0, 43.2],
                  [101.0, 41.2],
                  [88.5, 40.6],
                ],
              },
            },
          ],
        };

  const integrity = useMemo(
    () =>
      verifyHistoricalMapIntegrity({
        geoDataset: config.geoDataset,
        regions: config.snapshots.map((s) => s.territory),
        requirePeriodBoundaries: true,
      }),
    [config.geoDataset, config.snapshots]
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

  const validSnapshots = config.snapshots.filter((s) => s.territory.coordinates.length >= 3);

  // Hangi snapshot çifti arasında morph yapıldığını hesapla
  const morphState = useMemo(() => {
    if (validSnapshots.length === 0) {
      return { fromIdx: 0, toIdx: 0, localT: 0, activeIdx: 0 };
    }
    if (validSnapshots.length === 1) {
      return { fromIdx: 0, toIdx: 0, localT: 0, activeIdx: 0 };
    }

    // Trigger tanımlıysa trigger'a göre, yoksa sahne ilerlemesine göre geçiş
    const hasTriggers = validSnapshots.some((s) => Boolean(s.trigger));
    if (hasTriggers) {
      let currentIdx = 0;
      let localT = 0;
      for (let i = 1; i < validSnapshots.length; i++) {
        const tr = validSnapshots[i].trigger;
        if (!tr) continue;
        const p = computeTriggerProgressAtSec({
          currentSec,
          trigger: tr,
          audio: scene.sceneAudio,
          scene,
        });
        if (p.progress > 0) {
          currentIdx = i - 1;
          localT = p.progress;
          if (p.progress >= 0.999) {
            currentIdx = i;
            localT = 0;
          }
        }
      }
      const toIdx = Math.min(validSnapshots.length - 1, localT > 0 ? currentIdx + 1 : currentIdx);
      return {
        fromIdx: currentIdx,
        toIdx,
        localT,
        activeIdx: localT > 0.5 ? toIdx : currentIdx,
      };
    }

    const scaled = Math.max(0, Math.min(0.9999, sceneProgress)) * validSnapshots.length;
    const segIdx = Math.min(validSnapshots.length - 1, Math.floor(scaled));
    const frac = scaled - segIdx;
    // Segmentin ilk %65'inde sabit incelenir, son %35'inde bir sonraki döneme morph olur
    if (segIdx < validSnapshots.length - 1 && frac > 0.65) {
      const morphT = (frac - 0.65) / 0.35;
      return {
        fromIdx: segIdx,
        toIdx: segIdx + 1,
        localT: morphT,
        activeIdx: morphT > 0.5 ? segIdx + 1 : segIdx,
      };
    }
    return {
      fromIdx: segIdx,
      toIdx: segIdx,
      localT: 0,
      activeIdx: segIdx,
    };
  }, [validSnapshots, currentSec, sceneProgress, scene]);

  const activeSnap = validSnapshots[morphState.activeIdx];
  const activeColor = SNAPSHOT_COLORS[morphState.activeIdx % SNAPSHOT_COLORS.length];

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="TARİHSEL HÂKİMİYET VE DÖNEMSEL ALAN DEĞİŞİMİ"
      accentColor={activeColor}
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
        accentColor={activeColor}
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
          {validSnapshots.length > 0 && (
            <>
              <ShapeMorph
                fromPoints={validSnapshots[morphState.fromIdx].territory.coordinates.map(
                  ([lon, lat]) => projector.projectPoint(lon, lat)
                )}
                toPoints={validSnapshots[morphState.toIdx].territory.coordinates.map(
                  ([lon, lat]) => projector.projectPoint(lon, lat)
                )}
                progress={morphState.localT}
                fromStroke={SNAPSHOT_COLORS[morphState.fromIdx % SNAPSHOT_COLORS.length]}
                toStroke={SNAPSHOT_COLORS[morphState.toIdx % SNAPSHOT_COLORS.length]}
                fromFill={SNAPSHOT_COLORS[morphState.fromIdx % SNAPSHOT_COLORS.length]}
                toFill={SNAPSHOT_COLORS[morphState.toIdx % SNAPSHOT_COLORS.length]}
                fillOpacity={0.22}
                strokeWidth={3.5}
              />

              {activeSnap?.capital && (
                <CalloutAnnotation
                  anchor={projector.projectPoint(activeSnap.capital.lon, activeSnap.capital.lat)}
                  title={activeSnap.capital.label}
                  subtitle={activeSnap.polityName}
                  badge={`MERKEZ · ${activeSnap.periodLabel}`}
                  offsetX={160}
                  offsetY={-86}
                  accentColor={activeColor}
                  progress={1}
                />
              )}
            </>
          )}
        </GeoBaseMapCanvas>
      </CinematicCameraRig>

      <MapTitlePlaque
        kicker="DÖNEMSEL HÂKİMİYET DEĞİŞİMİ"
        title={activeSnap ? activeSnap.polityName : scene.overlays.titleText}
        periodOrSubtitle={activeSnap?.periodLabel || safeGeoDataset.historicalPeriodLabel}
        accentColor={activeColor}
        missingBoundaryNotice={integrity.missingBoundaryNotice}
      />

      <MapTimelineOrLegendStrip
        mode="timeline"
        geoDataset={safeGeoDataset}
        items={validSnapshots.map((s, idx) => ({
          id: s.id,
          topLabel: s.periodLabel,
          label: s.polityName,
          color: SNAPSHOT_COLORS[idx % SNAPSHOT_COLORS.length],
          active: idx === morphState.activeIdx,
        }))}
      />
    </DocumentaryShell>
  );
};
