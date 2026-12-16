'use client';
import React, { useMemo } from 'react';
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

export interface ClimateMapSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

// Türkiye illerinin baskın iklim tipleri (MEB Coğrafya / Sosyal Bilgiler müfredatına uyumlu)
function classifyTurkeyProvinceClimate(provName: string, region: string): string {
  if (region === 'Karadeniz' && !['Çorum', 'Amasya', 'Tokat', 'Bayburt', 'Gümüşhane'].includes(provName)) {
    return 'rgba(5, 150, 105, 0.42)'; // Karadeniz İklimi (Her mevsim yağışlı, ılıman)
  }
  if (
    region === 'Akdeniz' ||
    ['İzmir', 'Aydın', 'Muğla', 'Manisa', 'Çanakkale', 'Balıkesir', 'Bursa', 'Yalova', 'İstanbul', 'Tekirdağ', 'Kocaeli'].includes(provName)
  ) {
    return 'rgba(245, 158, 11, 0.42)'; // Akdeniz & Marmara Geçiş İklimi
  }
  if (region === 'Doğu Anadolu' && ['Erzurum', 'Kars', 'Ardahan', 'Ağrı', 'Hakkâri'].includes(provName)) {
    return 'rgba(99, 102, 241, 0.40)'; // Sert Karasal İklim
  }
  return 'rgba(217, 119, 6, 0.28)'; // İç ve Güneydoğu Karasal İklim
}

export const ClimateMapScene: React.FC<ClimateMapSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: WorldMapSceneConfig =
    scene.componentConfig && scene.componentConfig.kind === 'ClimateMapScene'
      ? scene.componentConfig
      : {
          kind: 'ClimateMapScene',
          geoDataset: {
            datasetId: 'turkey-physical-provinces-v1',
            sourceName: 'Natural Earth 10m Türkiye İklim Kuşakları',
            license: 'Public Domain (CC0)',
            boundaryEpoch: 'modern-political',
            projection: 'anatolia-conic',
            viewport: { minLon: 25.4, maxLon: 45.2, minLat: 35.4, maxLat: 42.4 },
          },
          layerType: 'climate-zones',
          animatedFlows: [
            {
              id: 'wind-karayel-poyraz',
              label: 'Kuzeyden Nemli Hava & Poyraz',
              color: '#0284C7',
              style: 'wind-current',
              waypoints: [
                [31.0, 43.0],
                [34.0, 41.8],
                [37.2, 41.1],
              ],
            },
            {
              id: 'wind-lodos-akdeniz',
              label: 'Akdeniz Ilıman Denizel Etki',
              color: '#EA580C',
              style: 'wind-current',
              waypoints: [
                [31.2, 35.85],
                [33.8, 36.25],
                [36.1, 36.75],
              ],
            },
          ],
          pins: [
            { id: 'rize-rain', label: 'Rize · ~2200 mm Yıllık Yağış', lon: 40.52, lat: 41.02, category: 'city' },
            { id: 'antalya-warm', label: 'Antalya · Yazları Sıcak, Kışları Ilık', lon: 30.71, lat: 36.9, category: 'city' },
            { id: 'konya-dry', label: 'Konya · Karasal Step İklimi', lon: 32.48, lat: 37.87, category: 'city' },
          ],
          legendItems: [
            { label: 'Karadeniz İklimi', color: '#059669' },
            { label: 'Akdeniz İklimi', color: '#F59E0B' },
            { label: 'Step Karasal İklim', color: '#D97706' },
            { label: 'Sert Karasal İklim', color: '#6366F1' },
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

  const turkeyClimateFills = useMemo(() => {
    if (!isTurkey) return undefined;
    const map: Record<string, string> = {};
    for (const p of TURKEY_10M_PROVINCES) {
      map[p.name] = classifyTurkeyProvinceClimate(p.name, p.region);
    }
    return map;
  }, [isTurkey]);

  const worldClimateBands = useMemo(() => {
    if (!isWorld) return [];
    const bands = [
      { id: 'polar-n', minLat: 60, maxLat: 82, color: 'rgba(56, 189, 248, 0.22)', label: 'Kutup & Subarktik Kuşak' },
      { id: 'temp-n', minLat: 30, maxLat: 60, color: 'rgba(16, 185, 129, 0.18)', label: 'Kuzey Ilıman Kuşak' },
      { id: 'trop', minLat: -23.5, maxLat: 23.5, color: 'rgba(239, 68, 68, 0.18)', label: 'Ekvatoral & Tropikal Kuşak' },
      { id: 'temp-s', minLat: -55, maxLat: -23.5, color: 'rgba(16, 185, 129, 0.18)', label: 'Güney Ilıman Kuşak' },
    ];
    return bands.map((b) => {
      const [, yTop] = projector.project(0, b.maxLat);
      const [, yBot] = projector.project(0, b.minLat);
      return { ...b, y: Math.min(yTop, yBot), h: Math.abs(yBot - yTop) };
    });
  }, [isWorld, projector]);

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="COĞRAFYA · İKLİM BÖLGELERİ VE ATMOSFERİK HAVA HAREKETLERİ"
      accentColor="#059669"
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
        accentColor="#059669"
        theme="light"
      >
        <GeoBaseMapCanvas
          geoDataset={config.geoDataset}
          projector={projector}
          provinceFillOverrides={turkeyClimateFills}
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
          {/* Küresel İklim Kuşakları Şeritleri */}
          {worldClimateBands.map((b) => (
            <g key={b.id}>
              <rect x={0} y={b.y} width={1920} height={b.h} fill={b.color} />
              <text
                x={1860}
                y={b.y + 22}
                textAnchor="end"
                fill="#0F172A"
                fontSize={13}
                fontWeight={800}
              >
                {b.label}
              </text>
            </g>
          ))}

          {/* Animasyonlu Hava Kütleleri ve Rüzgâr Akımları */}
          {(config.animatedFlows || []).map((wind, idx) => {
            const pts = wind.waypoints.map(([lon, lat]) => projector.projectPoint(lon, lat));
            const prog = wind.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: wind.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - 0.1 - idx * 0.15) / 0.35));
            return (
              <AnimatedVectorArrow
                key={wind.id}
                waypoints={pts}
                smoothRoute={true}
                progress={prog}
                color={wind.color || '#0284C7'}
                strokeWidth={4.5}
                travelingBeadCount={5}
                beadColor="#E0F2FE"
                label={wind.label}
              />
            );
          })}

          {/* İklim Gözlem İstasyonu Balonları */}
          {(config.pins || []).map((pin, idx) => {
            const pt = projector.projectPoint(pin.lon, pin.lat);
            const prog = pin.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: pin.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - 0.2 - idx * 0.12) / 0.25));

            return (
              <CalloutAnnotation
                key={pin.id}
                anchor={pt}
                title={pin.label}
                badge="İKLİM VERİSİ"
                offsetX={idx % 2 === 0 ? 150 : -150}
                offsetY={idx === 0 ? -75 : 75}
                accentColor="#059669"
                progress={prog}
              />
            );
          })}
        </GeoBaseMapCanvas>
      </CinematicCameraRig>

      <MapTitlePlaque
        kicker="İKLİM BÖLGELERİ, YAĞIŞ VE RÜZGÂR SİSTEMLERİ"
        title={scene.overlays.titleText || scene.title}
        periodOrSubtitle={isTurkey ? 'Türkiye İklim Tipleri ve Denizellik Etkisi' : 'Küresel İklim Kuşakları'}
        accentColor="#059669"
      />

      <MapTimelineOrLegendStrip
        mode="legend"
        geoDataset={config.geoDataset}
        items={(config.legendItems || []).map((it, i) => ({
          id: `clim-${i}`,
          label: it.label,
          color: it.color,
        }))}
      />
    </DocumentaryShell>
  );
};
