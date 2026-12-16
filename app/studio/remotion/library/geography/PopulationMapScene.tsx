'use client';
import React, { useMemo } from 'react';
import { TURKEY_10M_PROVINCES } from '../../../data/geo/turkeyGeoDataset';
import { WORLD_110M_COUNTRIES } from '../../../data/geo/worldGeoDataset';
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

export interface PopulationMapSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

function densityColorScale(density: number): string {
  if (density >= 300) return '#7F1D1D';
  if (density >= 140) return '#DC2626';
  if (density >= 65) return '#F97316';
  if (density >= 25) return '#FBBF24';
  return '#FEF3C7';
}

const HIGH_DENSITY_TR_PROVINCES = new Set(['İstanbul', 'Kocaeli', 'İzmir', 'Yalova', 'Gaziantep', 'Bursa', 'Ankara', 'Hatay', 'Adana']);
const MED_HIGH_TR_PROVINCES = new Set(['Antalya', 'Mersin', 'Sakarya', 'Tekirdağ', 'Samsun', 'Trabzon', 'Diyarbakır', 'Şanlıurfa', 'Manisa', 'Aydın', 'Kayseri', 'Konya', 'Zonguldak', 'Ordu']);
const SPARSE_TR_PROVINCES = new Set(['Tunceli', 'Ardahan', 'Bayburt', 'Erzincan', 'Gümüşhane', 'Artvin', 'Sivas', 'Kars', 'Hakkâri', 'Bingöl']);

export const PopulationMapScene: React.FC<PopulationMapSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: WorldMapSceneConfig =
    scene.componentConfig && scene.componentConfig.kind === 'PopulationMapScene'
      ? scene.componentConfig
      : {
          kind: 'PopulationMapScene',
          geoDataset: {
            datasetId: 'natural-earth-110m-world',
            sourceName: 'Natural Earth 110m Ülke Nüfus Verisi (POP_EST)',
            license: 'Public Domain (CC0)',
            boundaryEpoch: 'modern-political',
            projection: 'equirectangular',
            viewport: { minLon: -165, maxLon: 175, minLat: -54, maxLat: 76 },
          },
          layerType: 'population-density',
          pins: [
            { id: 'pop-asia', label: 'Güney & Doğu Asya · En Yoğun Nüfus Havzası', lon: 104.0, lat: 29.0, category: 'region' },
            { id: 'pop-eur', label: 'Batı Avrupa · Sanayi ve Kentleşme Yoğunluğu', lon: 8.5, lat: 50.0, category: 'region' },
            { id: 'pop-sahara', label: 'Sahra Çölü · İklim Nedeniyle Seyrek Nüfus', lon: 14.0, lat: 23.0, category: 'region' },
          ],
          legendItems: [
            { label: '0–25 kişi/km² (Seyrek)', color: '#FEF3C7' },
            { label: '25–65 kişi/km²', color: '#FBBF24' },
            { label: '65–140 kişi/km² (Orta)', color: '#F97316' },
            { label: '140–300 kişi/km² (Yoğun)', color: '#DC2626' },
            { label: '300+ kişi/km² (Çok Yoğun)', color: '#7F1D1D' },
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

  const isWorld = config.geoDataset.datasetId === 'natural-earth-110m-world';
  const isTurkey = config.geoDataset.datasetId === 'turkey-physical-provinces-v1';

  const countryChoropleth = useMemo(() => {
    if (!isWorld) return undefined;
    const map: Record<string, string> = {};
    for (const c of WORLD_110M_COUNTRIES) {
      map[c.isoA3] = densityColorScale(c.densityPerSqKm);
    }
    return map;
  }, [isWorld]);

  const turkeyChoropleth = useMemo(() => {
    if (!isTurkey) return undefined;
    const map: Record<string, string> = {};
    for (const p of TURKEY_10M_PROVINCES) {
      if (HIGH_DENSITY_TR_PROVINCES.has(p.name)) map[p.name] = '#991B1B';
      else if (MED_HIGH_TR_PROVINCES.has(p.name)) map[p.name] = '#EA580C';
      else if (SPARSE_TR_PROVINCES.has(p.name)) map[p.name] = '#FEF3C7';
      else map[p.name] = '#FBBF24';
    }
    return map;
  }, [isTurkey]);

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="COĞRAFYA · NÜFUS YOĞUNLUĞU VE YERLEŞME DAĞILIŞI"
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
          countryFillOverrides={countryChoropleth}
          provinceFillOverrides={turkeyChoropleth}
          layers={{
            graticule: true,
            land: true,
            modernPoliticalBorders: true,
            turkeyProvinces: isTurkey,
            physicalRegions: false,
            rivers: true,
            lakes: true,
            seaLabels: true,
          }}
        >
          {(config.animatedFlows || []).map((flow, idx) => {
            const pts = flow.waypoints.map(([lon, lat]) => projector.projectPoint(lon, lat));
            const prog = flow.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: flow.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - 0.15 - idx * 0.12) / 0.35));
            return (
              <AnimatedVectorArrow
                key={flow.id}
                waypoints={pts}
                progress={prog}
                color={flow.color || '#1D4ED8'}
                strokeWidth={4}
                travelingBeadCount={4}
                label={flow.label}
              />
            );
          })}

          {(config.pins || []).map((pin, idx) => {
            const pt = projector.projectPoint(pin.lon, pin.lat);
            const prog = pin.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: pin.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - 0.14 - idx * 0.14) / 0.25));

            return (
              <CalloutAnnotation
                key={pin.id}
                anchor={pt}
                title={pin.label}
                badge="NÜFUS ODAĞI"
                offsetX={pin.lon < 25 ? -245 : 165}
                offsetY={idx === 1 ? -95 : 85}
                accentColor="#DC2626"
                progress={prog}
              />
            );
          })}
        </GeoBaseMapCanvas>
      </CinematicCameraRig>

      <MapTitlePlaque
        kicker="KOROPLET NÜFUS YOĞUNLUĞU HARİTASI"
        title={scene.overlays.titleText || scene.title}
        periodOrSubtitle={
          isTurkey ? 'Türkiye İlleri Nüfus Yoğunluğu Dağılışı' : 'Küresel Nüfus Yoğunluğu (kişi/km²)'
        }
        accentColor="#DC2626"
      />

      <MapTimelineOrLegendStrip
        mode="legend"
        geoDataset={config.geoDataset}
        items={(config.legendItems || []).map((it, i) => ({
          id: `pop-leg-${i}`,
          label: it.label,
          color: it.color,
        }))}
      />
    </DocumentaryShell>
  );
};
