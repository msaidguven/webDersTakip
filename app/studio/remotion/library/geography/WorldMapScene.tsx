'use client';
import React, { useMemo } from 'react';
import { WorldMapSceneConfig } from '../../../types/sceneLibraryModels';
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

export interface WorldMapSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const CompassRoseSvg: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx={0} cy={0} r={44} fill="rgba(255,255,255,0.94)" stroke="#0F172A" strokeWidth={1.8} />
    <circle cx={0} cy={0} r={37} fill="none" stroke="#CBD5E1" strokeWidth={1} strokeDasharray="3 3" />
    <polygon points="0,-32 -7,-6 0,-12 7,-6" fill="#DC2626" />
    <polygon points="0,32 -7,6 0,12 7,6" fill="#334155" />
    <polygon points="32,0 6,-7 12,0 6,7" fill="#334155" />
    <polygon points="-32,0 -6,-7 -12,0 -6,7" fill="#334155" />
    <text x={0} y={-35} textAnchor="middle" fill="#DC2626" fontSize={12} fontWeight={900}>K</text>
    <text x={0} y={43} textAnchor="middle" fill="#0F172A" fontSize={11} fontWeight={800}>G</text>
    <text x={39} y={4} textAnchor="middle" fill="#0F172A" fontSize={11} fontWeight={800}>D</text>
    <text x={-39} y={4} textAnchor="middle" fill="#0F172A" fontSize={11} fontWeight={800}>B</text>
  </g>
);

export const WorldMapScene: React.FC<WorldMapSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: WorldMapSceneConfig =
    scene.componentConfig && scene.componentConfig.kind === 'WorldMapScene'
      ? scene.componentConfig
      : {
          kind: 'WorldMapScene',
          geoDataset: {
            datasetId: 'turkey-physical-provinces-v1',
            sourceName: 'Natural Earth 10m Türkiye & 81 İl',
            license: 'Public Domain (CC0)',
            boundaryEpoch: 'modern-political',
            projection: 'anatolia-conic',
            viewport: { minLon: 25.4, maxLon: 45.2, minLat: 35.4, maxLat: 42.4 },
          },
          layerType: 'political',
          pins: [
            { id: 'ankara', label: 'Ankara (Başkent)', lon: 32.86, lat: 39.93, category: 'capital' },
            { id: 'istanbul', label: 'İstanbul (Boğazlar)', lon: 28.98, lat: 41.01, category: 'city' },
            { id: 'mersin', label: 'Mersin (Akdeniz Kıyısı)', lon: 34.64, lat: 36.8, category: 'city' },
            { id: 'erzurum', label: 'Erzurum (Doğu Anadolu)', lon: 41.27, lat: 39.9, category: 'city' },
          ],
          legendItems: [
            { label: 'Marmara', color: '#3B82F6' },
            { label: 'Ege', color: '#10B981' },
            { label: 'Akdeniz', color: '#F59E0B' },
            { label: 'İç Anadolu', color: '#D97706' },
            { label: 'Karadeniz', color: '#059669' },
            { label: 'Doğu Anadolu', color: '#8B5CF6' },
            { label: 'Güneydoğu', color: '#EF4444' },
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

  const isPolitical = config.layerType === 'political';
  const isTurkey = config.geoDataset.datasetId === 'turkey-physical-provinces-v1';

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel={
        isTurkey
          ? 'COĞRAFYA · TÜRKİYE FİZİKİ VE İDARİ HARİTA KATMANI'
          : 'COĞRAFYA · KÜRESEL HARİTA VE KONUM ANALİZİ'
      }
      accentColor="#0284C7"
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
        accentColor="#0284C7"
        theme="light"
      >
        <GeoBaseMapCanvas
          geoDataset={config.geoDataset}
          projector={projector}
          layers={{
            graticule: true,
            land: true,
            modernPoliticalBorders: isPolitical,
            turkeyProvinces: isTurkey && isPolitical,
            turkeyRegionsTint: isTurkey && isPolitical,
            physicalRegions: !isPolitical,
            rivers: true,
            lakes: true,
            seaLabels: true,
          }}
        >
          {/* Vurgulanan Bölgeler */}
          {(config.regions || []).map((reg, idx) => {
            if (reg.coordinates.length < 3) return null;
            const pathD = projector.ringToPathD(reg.coordinates, true);
            const prog = reg.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: reg.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - idx * 0.1) / 0.3));
            return (
              <SvgPathDraw
                key={reg.id}
                d={pathD}
                progress={prog}
                stroke={reg.strokeColor || '#0284C7'}
                strokeWidth={3}
                fill={reg.fillColor || '#0284C7'}
                fillOpacityAfterDraw={0.2}
              />
            );
          })}

          {/* Yön / Mesafe / Akım Okları */}
          {(config.animatedFlows || []).map((fl, idx) => {
            const pts = fl.waypoints.map(([lon, lat]) => projector.projectPoint(lon, lat));
            const prog = fl.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: fl.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - 0.18 - idx * 0.12) / 0.35));
            return (
              <AnimatedVectorArrow
                key={fl.id}
                waypoints={pts}
                progress={prog}
                color={fl.color || '#0284C7'}
                strokeWidth={4}
                dashed={true}
                label={fl.label}
              />
            );
          })}

          {/* Konum İşaretleri ve Açıklama Balonları */}
          {(config.pins || []).map((pin, idx) => {
            const pt = projector.projectPoint(pin.lon, pin.lat);
            const prog = pin.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: pin.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - idx * 0.08) / 0.25));

            return (
              <CalloutAnnotation
                key={pin.id}
                anchor={pt}
                title={pin.label}
                subtitle={`${pin.lat.toFixed(1)}°K · ${pin.lon.toFixed(1)}°D`}
                badge={pin.category === 'capital' ? 'BAŞKENT' : 'KONUM'}
                offsetX={idx % 2 === 0 ? 155 : -155}
                offsetY={idx % 2 === 0 ? -82 : 76}
                accentColor={pin.category === 'capital' ? '#DC2626' : '#0284C7'}
                progress={prog}
              />
            );
          })}

          {/* Pusula Gülü (Yön Oku) */}
          <CompassRoseSvg x={1812} y={138} />
        </GeoBaseMapCanvas>
      </CinematicCameraRig>

      <MapTitlePlaque
        kicker={isPolitical ? 'SİYASİ VE İDARİ HARİTA KATMANI' : 'FİZİKİ HARİTA KATMANI'}
        title={scene.overlays.titleText || scene.title}
        periodOrSubtitle={
          isTurkey ? '81 İl ve 7 Coğrafi Bölge · Gerçek Koordinatlar' : 'Küresel Konum ve Kıtalar'
        }
        accentColor="#0284C7"
      />

      <MapTimelineOrLegendStrip
        mode="legend"
        geoDataset={config.geoDataset}
        items={(config.legendItems || []).map((it, i) => ({
          id: `leg-${i}`,
          label: it.valueText ? `${it.label} (${it.valueText})` : it.label,
          color: it.color,
        }))}
      />
    </DocumentaryShell>
  );
};
