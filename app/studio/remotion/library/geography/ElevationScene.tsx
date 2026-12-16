'use client';
import React, { useMemo } from 'react';
import { TURKEY_10M_PROVINCES } from '../../../data/geo/turkeyGeoDataset';
import { WorldMapSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';
import {
  CalloutAnnotation,
  computeTriggerProgressAtSec,
  SvgPathDraw,
  useSceneSyncClock,
} from '../../engine';
import { GeoBaseMapCanvas } from '../../map/GeoBaseMapCanvas';
import { createGeoViewportProjector } from '../../map/geoProjectionEngine';
import { MapTimelineOrLegendStrip, MapTitlePlaque } from '../../map/MapHudOverlays';

export interface ElevationSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

// MEB Fiziki Harita Renk Basamakları (Hipsometrik Renklendirme: Yeşil -> Sarı -> Turuncu -> Kahverengi)
function hypsometricProvinceTint(provName: string, region: string, lon: number): string {
  const coastalLow = new Set([
    'İstanbul', 'Tekirdağ', 'Edirne', 'Kırklareli', 'Kocaeli', 'Yalova', 'Sakarya',
    'İzmir', 'Aydın', 'Adana', 'Samsun', 'Sinop', 'Bartın', 'Zonguldak', 'Düzce',
  ]);
  const highMountainEast = new Set([
    'Erzurum', 'Kars', 'Ardahan', 'Ağrı', 'Hakkâri', 'Van', 'Bitlis', 'Muş',
    'Bingöl', 'Tunceli', 'Erzincan', 'Bayburt', 'Gümüşhane', 'Sivas',
  ]);
  if (coastalLow.has(provName)) return 'rgba(34, 197, 94, 0.42)'; // 0–500 m (Yeşil)
  if (highMountainEast.has(provName) || lon >= 40.5) return 'rgba(146, 64, 14, 0.48)'; // 1500+ m (Kahverengi)
  if (region === 'İç Anadolu' || lon >= 33.5) return 'rgba(234, 88, 12, 0.36)'; // 1000–1500 m (Turuncu)
  return 'rgba(234, 179, 8, 0.36)'; // 500–1000 m (Sarı)
}

export const ElevationScene: React.FC<ElevationSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: WorldMapSceneConfig =
    scene.componentConfig && scene.componentConfig.kind === 'ElevationScene'
      ? scene.componentConfig
      : {
          kind: 'ElevationScene',
          geoDataset: {
            datasetId: 'turkey-physical-provinces-v1',
            sourceName: 'Natural Earth 10m Türkiye Fiziki Yükselti Basamakları',
            license: 'Public Domain (CC0)',
            boundaryEpoch: 'physical-geography-only',
            projection: 'anatolia-conic',
            viewport: { minLon: 25.4, maxLon: 45.2, minLat: 35.2, maxLat: 42.6 },
          },
          layerType: 'elevation-contours',
          pins: [
            { id: 'ege-kiyisi', label: 'Ege Kıyı Ovaları (0–500 m)', lon: 27.2, lat: 38.5, category: 'region' },
            { id: 'ic-anadolu', label: 'İç Anadolu Platosu (~1000 m)', lon: 33.2, lat: 39.0, category: 'region' },
            { id: 'agri-dagi', label: 'Ağrı Dağı (5137 m · Zirve)', lon: 44.3, lat: 39.7, category: 'mountain' },
          ],
          legendItems: [
            { label: '0–500 m (Yeşil)', color: '#22C55E' },
            { label: '500–1000 m (Sarı)', color: '#EAB308' },
            { label: '1000–1500 m (Turuncu)', color: '#EA580C' },
            { label: '1500+ m (Kahverengi)', color: '#92400E' },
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

  const elevationFills = useMemo(() => {
    if (!isTurkey) return undefined;
    const map: Record<string, string> = {};
    for (const p of TURKEY_10M_PROVINCES) {
      map[p.name] = hypsometricProvinceTint(p.name, p.region, p.centroid[0]);
    }
    return map;
  }, [isTurkey]);

  const crossSectionProgress = Math.min(1, Math.max(0, (sceneProgress - 0.12) / 0.55));

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="COĞRAFYA · FİZİKİ HARİTA YÜKSELTİ BASAMAKLARI VE YER ŞEKİLLERİ"
      accentColor="#92400E"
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
        accentColor="#92400E"
        theme="light"
      >
        <GeoBaseMapCanvas
          geoDataset={{
            ...config.geoDataset,
            boundaryEpoch: 'physical-geography-only',
          }}
          projector={projector}
          provinceFillOverrides={elevationFills}
          layers={{
            graticule: true,
            land: true,
            modernPoliticalBorders: false,
            turkeyProvinces: false,
            physicalRegions: true,
            rivers: true,
            lakes: true,
            seaLabels: true,
          }}
        >
          {/* Batı → Doğu Kesit Hattı İşaretçisi (Kesikli Kartografik Profil Ekseni) */}
          {isTurkey &&
            crossSectionProgress > 0.01 &&
            (() => {
              const [sx, sy] = projector.project(26.5, 39.4);
              const [ex, ey] = projector.project(44.3, 39.7);
              const cx = sx + (ex - sx) * crossSectionProgress;
              const cy = sy + (ey - sy) * crossSectionProgress;
              return (
                <line
                  x1={sx}
                  y1={sy}
                  x2={cx}
                  y2={cy}
                  stroke="#78350F"
                  strokeOpacity={0.5}
                  strokeWidth={2.2}
                  strokeDasharray="10 8"
                  strokeLinecap="round"
                />
              );
            })()}

          {(config.pins || []).map((pin, idx) => {
            const pt = projector.projectPoint(pin.lon, pin.lat);
            const rawProg = pin.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: pin.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : Math.min(1, Math.max(0, (sceneProgress - 0.1 - idx * 0.16) / 0.25));
            // Kamera doğuya odaklandığında batı kenarda yarım kalabilecek Ege balonunu yumuşakça söndür
            const eastFocusFade =
              isTurkey && pin.lon < 30 && sceneProgress > 0.48
                ? Math.max(0, 1 - (sceneProgress - 0.48) / 0.14)
                : 1;
            const prog = rawProg * eastFocusFade;

            return (
              <CalloutAnnotation
                key={pin.id}
                anchor={pt}
                title={pin.label}
                badge={pin.category === 'mountain' ? 'ZİRVE NOKTASI' : 'YÜKSELTİ KUŞAĞI'}
                offsetX={idx === 2 ? -175 : 145}
                offsetY={idx === 1 ? 82 : -82}
                accentColor="#92400E"
                progress={prog}
              />
            );
          })}
        </GeoBaseMapCanvas>
      </CinematicCameraRig>

      {/* Sağ Üst Batı → Doğu Aşamalı Yükselti Profili Diyagramı */}
      {isTurkey && (
        <div
          style={{
            position: 'absolute',
            top: 86,
            right: 56,
            width: 450,
            padding: '14px 18px',
            borderRadius: 16,
            background: 'rgba(255, 255, 255, 0.95)',
            border: '1.5px solid #D97706',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.12)',
            zIndex: 28,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: '0.08em',
              color: '#92400E',
              marginBottom: 6,
            }}
          >
            BATI → DOĞU YÜKSELTİ KESİTİ (39.5°K PARALELİ)
          </div>
          <svg width={414} height={116} viewBox="0 0 414 116">
            <line x1={12} y1={96} x2={402} y2={96} stroke="#94A3B8" strokeWidth={1.5} />
            <SvgPathDraw
              d="M 16 94 L 58 86 L 110 74 L 185 64 L 255 58 L 325 38 L 372 16 L 398 32"
              progress={crossSectionProgress}
              stroke="#92400E"
              strokeWidth={3.5}
              fill="#D97706"
              fillOpacityAfterDraw={0.24}
            />
            <text x={24} y={111} fill="#15803D" fontSize={11} fontWeight={800}>Batı (Ege 0m)</text>
            <text x={165} y={111} fill="#B45309" fontSize={11} fontWeight={800}>İç Anadolu (1000m)</text>
            <text x={305} y={111} fill="#78350F" fontSize={11} fontWeight={800}>Doğu (2000m+)</text>
          </svg>
        </div>
      )}

      <MapTitlePlaque
        kicker="FİZİKİ COĞRAFYA VE HİPSOMETRİK YÜKSELTİ"
        title={scene.overlays.titleText || scene.title}
        periodOrSubtitle={
          isTurkey
            ? 'Türkiye’de Batıdan Doğuya Doğru Artan Yükselti'
            : 'Yükselti Basamakları ve Sıradağlar'
        }
        accentColor="#92400E"
      />

      <MapTimelineOrLegendStrip
        mode="legend"
        geoDataset={config.geoDataset}
        items={(config.legendItems || []).map((it, i) => ({
          id: `elev-${i}`,
          label: it.label,
          color: it.color,
        }))}
      />
    </DocumentaryShell>
  );
};
