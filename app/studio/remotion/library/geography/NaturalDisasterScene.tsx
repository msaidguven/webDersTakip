'use client';
import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import { TURKEY_10M_PROVINCES } from '../../../data/geo/turkeyGeoDataset';
import { WorldMapSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';
import {
  AnimatedVectorArrow,
  CalloutAnnotation,
  computeTriggerProgressAtSec,
  useSceneSyncClock,
} from '../../engine';
import { GeoBaseMapCanvas } from '../../map/GeoBaseMapCanvas';
import { createGeoViewportProjector } from '../../map/geoProjectionEngine';
import { MapTimelineOrLegendStrip, MapTitlePlaque } from '../../map/MapHudOverlays';

export interface NaturalDisasterSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

function classifyTurkeyHazardFill(name: string, region: string): string {
  if (
    [
      'İstanbul',
      'Kocaeli',
      'Sakarya',
      'Düzce',
      'Bolu',
      'Erzincan',
      'Bingöl',
      'Hatay',
      'Kahramanmaraş',
      'Malatya',
      'Elazığ',
      'İzmir',
    ].includes(name)
  ) {
    return 'rgba(220, 38, 38, 0.34)';
  }
  if (region === 'Karadeniz') return 'rgba(2, 132, 199, 0.28)';
  if (region === 'İç Anadolu') return 'rgba(217, 119, 6, 0.24)';
  return 'rgba(241, 245, 249, 0.65)';
}

/**
 * Doğal Afet Oluşum ve Korunma Simülasyonu:
 * Gerçek Natural Earth 10m Türkiye haritası üzerinde Kuzey Anadolu ve Doğu Anadolu
 * fay hatlarını, heyelan/sel/erozyon risk kuşaklarını ve korunma noktalarını gösterir.
 */
export const NaturalDisasterScene: React.FC<NaturalDisasterSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: WorldMapSceneConfig =
    scene.componentConfig && scene.componentConfig.kind === 'NaturalDisasterScene'
      ? scene.componentConfig
      : {
          kind: 'NaturalDisasterScene',
          geoDataset: {
            datasetId: 'turkey-physical-provinces-v1',
            sourceName: 'Natural Earth 10m Türkiye Afet ve Fay Hatları',
            license: 'Public Domain (CC0)',
            boundaryEpoch: 'modern-political',
            projection: 'anatolia-conic',
            viewport: { minLon: 25.4, maxLon: 45.2, minLat: 35.4, maxLat: 42.4 },
          },
          layerType: 'natural-hazard',
          animatedFlows: [
            {
              id: 'kaf-fayi',
              label: 'Kuzey Anadolu Fay Hattı (KAF)',
              color: '#DC2626',
              style: 'migration-arrow',
              waypoints: [
                [26.5, 40.4],
                [30.5, 40.7],
                [35.2, 40.8],
                [40.8, 39.6],
              ],
            },
            {
              id: 'daf-fayi',
              label: 'Doğu Anadolu Fay Hattı (DAF)',
              color: '#EA580C',
              style: 'migration-arrow',
              waypoints: [
                [36.2, 36.2],
                [38.3, 38.3],
                [40.8, 39.4],
              ],
            },
          ],
          pins: [
            { id: 'marmara-risk', label: 'Deprem Hazırlığı & Sağlam Yapı', lon: 29.0, lat: 40.95, category: 'milestone' },
            { id: 'rize-sel', label: 'Karadeniz: Heyelan & Sel Riski', lon: 40.5, lat: 41.0, category: 'region' },
            { id: 'konya-erozyon', label: 'İç Anadolu: Erozyonla Ağaçlandırma', lon: 33.2, lat: 37.9, category: 'region' },
          ],
          legendItems: [
            { label: '1. Derece Deprem Kuşağı (KAF/DAF)', color: '#DC2626' },
            { label: 'Heyelan ve Sel Risk Alanları', color: '#0284C7' },
            { label: 'Erozyon Riski ve Ağaçlandırma', color: '#D97706' },
          ],
        };

  const projector = useMemo(
    () =>
      createGeoViewportProjector(
        config.geoDataset.viewport,
        config.geoDataset.projection,
        1920,
        1080
      ),
    [config.geoDataset]
  );

  const isTurkey = config.geoDataset.datasetId === 'turkey-physical-provinces-v1';

  const turkeyHazardFills = useMemo(() => {
    if (!isTurkey) return undefined;
    const map: Record<string, string> = {};
    for (const p of TURKEY_10M_PROVINCES) {
      map[p.name] = classifyTurkeyHazardFill(p.name, p.region);
    }
    return map;
  }, [isTurkey]);

  const flows = config.animatedFlows || [];
  const pins = config.pins || [];

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="COĞRAFYA & SOSYAL · DOĞAL AFETLER"
      accentColor="#DC2626"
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
        accentColor="#DC2626"
        theme="light"
      >
        <GeoBaseMapCanvas
          geoDataset={config.geoDataset}
          projector={projector}
          provinceFillOverrides={turkeyHazardFills}
          layers={{
            graticule: true,
            land: true,
            modernPoliticalBorders: true,
            turkeyProvinces: isTurkey,
            physicalRegions: !isTurkey,
            rivers: true,
            lakes: true,
            seaLabels: true,
          }}
        >
          {flows.map((flow, idx) => {
            const p = flow.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: flow.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : interpolate(sceneProgress, [0.1 + idx * 0.16, 0.62 + idx * 0.14], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                });

            const pts = flow.waypoints.map(([lon, lat]) => projector.projectPoint(lon, lat));
            return (
              <AnimatedVectorArrow
                key={flow.id}
                waypoints={pts}
                smoothRoute={true}
                progress={p}
                color={flow.color || '#DC2626'}
                strokeWidth={6}
                label={flow.label}
                travelingBeadCount={2}
              />
            );
          })}

          {pins.map((pin, idx) => {
            const p = pin.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: pin.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : interpolate(sceneProgress, [0.22 + idx * 0.14, 0.42 + idx * 0.14], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
            const pt = projector.projectPoint(pin.lon, pin.lat);
            return (
              <CalloutAnnotation
                key={pin.id}
                anchor={pt}
                title={pin.label}
                badge="AFET RİSKİ"
                progress={p}
                accentColor="#DC2626"
                offsetX={idx % 2 === 0 ? 150 : -150}
                offsetY={idx === 0 ? -75 : 75}
              />
            );
          })}
        </GeoBaseMapCanvas>
      </CinematicCameraRig>

      <MapTitlePlaque
        kicker="NATURAL EARTH 10m · AFET RİSKİ VE KORUNMA"
        title={scene.overlays.titleText || 'Türkiye Doğal Afetler ve Fay Hatları'}
        periodOrSubtitle={
          scene.overlays.explanationText || 'Deprem, heyelan, sel ve erozyon bölgeleri ile alınacak önlemler'
        }
        accentColor="#DC2626"
      />

      <MapTimelineOrLegendStrip
        mode="legend"
        items={(config.legendItems || []).map((l, i) => ({
          id: `leg-${i}`,
          label: l.label,
          color: l.color,
          active: true,
        }))}
      />
    </DocumentaryShell>
  );
};
