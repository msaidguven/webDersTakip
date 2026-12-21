'use client';
import React, { useMemo } from 'react';
import {
  EURASIA_50M_LAKE_RINGS,
  EURASIA_50M_LAND_RINGS,
  EURASIA_50M_NAMED_LAKES,
  EURASIA_50M_PHYSICAL_REGIONS,
  EURASIA_50M_RIVER_LINES,
} from '../../data/geo/eurasiaPhysicalDataset';
import { GEO_DATASET_DOCUMENTATION } from '../../data/geo/geoCatalog';
import {
  TURKEY_10M_COUNTRIES,
  TURKEY_10M_LAKES,
  TURKEY_10M_PROVINCES,
  TURKEY_10M_RIVERS,
} from '../../data/geo/turkeyGeoDataset';
import {
  WORLD_110M_COUNTRIES,
  WORLD_110M_LAKE_RINGS,
  WORLD_110M_LAND_RINGS,
  WORLD_110M_RIVER_LINES,
} from '../../data/geo/worldGeoDataset';
import { GeoDatasetReference } from '../../types/sceneLibraryModels';
import { GeoViewportProjector } from './geoProjectionEngine';

export interface GeoLayerVisibility {
  graticule?: boolean;
  land?: boolean;
  modernPoliticalBorders?: boolean;
  turkeyProvinces?: boolean;
  turkeyRegionsTint?: boolean;
  physicalRegions?: boolean;
  rivers?: boolean;
  lakes?: boolean;
  seaLabels?: boolean;
}

export interface GeoBaseMapStyle {
  oceanFill: string;
  landFill: string;
  neighborFill?: string;
  landStroke: string;
  lakeFill: string;
  lakeStroke: string;
  riverStroke: string;
  mountainFill: string;
  mountainStroke: string;
  borderStroke: string;
  graticuleStroke: string;
  labelInk: string;
}

export const EDITORIAL_ATLAS_MAP_STYLE: GeoBaseMapStyle = {
  oceanFill: '#D4E8F7',
  landFill: '#F4EFE4',
  landStroke: '#8E9AAF',
  lakeFill: '#A7D7F5',
  lakeStroke: '#0284C7',
  riverStroke: '#3B82F6',
  mountainFill: 'rgba(180, 83, 9, 0.14)',
  mountainStroke: '#92400E',
  borderStroke: '#94A3B8',
  graticuleStroke: 'rgba(71, 85, 105, 0.24)',
  labelInk: '#334155',
};

export const DARK_DOCUMENTARY_MAP_STYLE: GeoBaseMapStyle = {
  oceanFill: '#08182B',
  landFill: '#16263B',
  landStroke: '#385170',
  lakeFill: '#0C3B5E',
  lakeStroke: '#38BDF8',
  riverStroke: '#0EA5E9',
  mountainFill: 'rgba(245, 158, 11, 0.14)',
  mountainStroke: '#F59E0B',
  borderStroke: 'rgba(148, 163, 184, 0.42)',
  graticuleStroke: 'rgba(148, 163, 184, 0.16)',
  labelInk: '#94A3B8',
};

const TR_REGION_COLORS: Record<string, string> = {
  Marmara: 'rgba(59, 130, 246, 0.20)',
  Ege: 'rgba(16, 185, 129, 0.20)',
  Akdeniz: 'rgba(245, 158, 11, 0.22)',
  'İç Anadolu': 'rgba(217, 119, 6, 0.16)',
  Karadeniz: 'rgba(5, 150, 105, 0.24)',
  'Doğu Anadolu': 'rgba(139, 92, 246, 0.18)',
  'Güneydoğu Anadolu': 'rgba(239, 68, 68, 0.18)',
};

export interface GeoBaseMapCanvasProps {
  geoDataset: GeoDatasetReference;
  projector: GeoViewportProjector;
  layers?: GeoLayerVisibility;
  stylePalette?: Partial<GeoBaseMapStyle>;
  /** Ülke ISO_A3 -> özel dolgu rengi (ör. nüfus yoğunluğu koroplet veya vurgu haritası için) */
  countryFillOverrides?: Record<string, string>;
  /** Türkiye il adı -> özel dolgu rengi */
  provinceFillOverrides?: Record<string, string>;
  /** Harita üzerindeki özel SVG katmanları (göç okları, dönem sınırları, iklim kuşakları, balonlar) */
  children?: React.ReactNode;
}

/**
 * Natural Earth 110m (Dünya), 50m (Avrasya Fiziki) ve 10m (Türkiye + 81 İl) verilerini
 * bağımsız katmanlarla yöneten yüksek performanslı SVG harita çekirdeği.
 *
 * - Tüm SVG `d` projeksiyonları `useMemo` ile sahne başına tek kez hesaplanır (mobil 60fps dostu).
 * - `boundaryEpoch !== 'modern-political'` olduğunda günümüz ülke sınırları KESİNLİKLE çizilmez.
 */
export const GeoBaseMapCanvas: React.FC<GeoBaseMapCanvasProps> = ({
  geoDataset,
  projector,
  layers,
  stylePalette,
  countryFillOverrides,
  provinceFillOverrides,
  children,
}) => {
  const palette: GeoBaseMapStyle = { ...EDITORIAL_ATLAS_MAP_STYLE, ...stylePalette };
  const vis: Required<GeoLayerVisibility> = {
    graticule: layers?.graticule ?? true,
    land: layers?.land ?? true,
    // Tarihî haritalarda günümüz siyasi sınırlarının çizilmesi veri seviyesinde yasaktır!
    modernPoliticalBorders:
      geoDataset.boundaryEpoch === 'modern-political' &&
      (layers?.modernPoliticalBorders ?? true),
    turkeyProvinces:
      geoDataset.datasetId === 'turkey-physical-provinces-v1' &&
      (layers?.turkeyProvinces ?? false),
    turkeyRegionsTint: layers?.turkeyRegionsTint ?? false,
    physicalRegions: layers?.physicalRegions ?? true,
    rivers: layers?.rivers ?? true,
    lakes: layers?.lakes ?? true,
    seaLabels: layers?.seaLabels ?? true,
  };

  const isWorld = geoDataset.datasetId === 'natural-earth-110m-world';
  const isTurkey = geoDataset.datasetId === 'turkey-physical-provinces-v1';

  const projectedGeometry = useMemo(() => {
    const lonSpan = projector.effectiveBounds.maxLon - projector.effectiveBounds.minLon;
    const lonStep = lonSpan > 160 ? 30 : lonSpan > 60 ? 15 : lonSpan > 25 ? 5 : 2;
    const latStep = lonSpan > 160 ? 20 : lonSpan > 60 ? 10 : lonSpan > 25 ? 5 : 2;
    const graticule = projector.buildGraticule(lonStep, latStep);

    if (isWorld) {
      return {
        graticule,
        landPath: projector.ringsToPathD(WORLD_110M_LAND_RINGS, true),
        countries: WORLD_110M_COUNTRIES.map((c) => ({
          isoA3: c.isoA3,
          nameTr: c.nameTr,
          d: projector.ringsToPathD(c.rings, true),
        })),
        turkeyNeighbors: [],
        turkeyProvinces: [],
        lakesPath: projector.ringsToPathD(WORLD_110M_LAKE_RINGS, true),
        namedLakes: [],
        riversPath: projector.ringsToPathD(WORLD_110M_RIVER_LINES, false),
        physicalRegions: [],
      };
    }

    if (isTurkey) {
      return {
        graticule,
        landPath: projector.ringsToPathD(
          TURKEY_10M_COUNTRIES.flatMap((c) => c.rings),
          true
        ),
        countries: [],
        turkeyNeighbors: TURKEY_10M_COUNTRIES.map((c) => ({
          isoA3: c.isoA3,
          nameTr: c.nameTr,
          isTurkey: c.isTurkey,
          d: projector.ringsToPathD(c.rings, true),
        })),
        turkeyProvinces: TURKEY_10M_PROVINCES.map((p) => ({
          name: p.name,
          region: p.region,
          centroidPx: projector.project(p.centroid[0], p.centroid[1]),
          d: projector.ringsToPathD(p.rings, true),
        })),
        lakesPath: projector.ringsToPathD(
          TURKEY_10M_LAKES.flatMap((l) => l.rings),
          true
        ),
        namedLakes: [],
        riversPath: projector.ringsToPathD(
          TURKEY_10M_RIVERS.flatMap((r) => r.lines),
          false
        ),
        physicalRegions: [],
      };
    }

    // Eurasia & Historical 50m Physical
    return {
      graticule,
      landPath: projector.ringsToPathD(EURASIA_50M_LAND_RINGS, true),
      countries: [],
      turkeyNeighbors: [],
      turkeyProvinces: [],
      lakesPath: projector.ringsToPathD(EURASIA_50M_LAKE_RINGS, true),
      namedLakes: EURASIA_50M_NAMED_LAKES.map((l) => ({
        nameTr: l.nameTr,
        centroidPx: projector.project(l.centroid[0], l.centroid[1]),
        d: projector.ringsToPathD(l.rings, true),
      })),
      riversPath: projector.ringsToPathD(EURASIA_50M_RIVER_LINES, false),
      physicalRegions: EURASIA_50M_PHYSICAL_REGIONS.map((reg) => ({
        id: reg.id,
        nameTr: reg.nameTr,
        kind: reg.kind,
        centroidPx: projector.project(reg.centroid[0], reg.centroid[1]),
        d: projector.ringsToPathD(reg.rings, true),
      })),
    };
  }, [projector, isWorld, isTurkey]);

  const seaWaterLabels = useMemo(() => {
    if (!vis.seaLabels) return [];
    const candidates: { label: string; lon: number; lat: number; size: number }[] = isWorld
      ? [
          { label: 'ATLAS OKYANUSU', lon: -34, lat: 22, size: 17 },
          { label: 'BÜYÜK OKYANUS', lon: -135, lat: 8, size: 17 },
          { label: 'HİNT OKYANUSU', lon: 78, lat: -18, size: 17 },
          { label: 'AKDENİZ', lon: 18, lat: 35, size: 13 },
        ]
      : isTurkey
        ? [
            { label: 'KARADENİZ', lon: 34.8, lat: 42.35, size: 19 },
            { label: 'AKDENİZ', lon: 31.2, lat: 35.4, size: 19 },
            { label: 'EGE DENİZİ', lon: 25.4, lat: 38.7, size: 17 },
            { label: 'MARMARA DENİZİ', lon: 28.05, lat: 40.72, size: 13 },
          ]
        : [
            { label: 'KARADENİZ', lon: 34.5, lat: 43.2, size: 15 },
            { label: 'AKDENİZ', lon: 24.0, lat: 34.6, size: 16 },
          ];

    const eb = projector.effectiveBounds;
    return candidates
      .filter(
        (c) =>
          c.lon >= eb.minLon + 1 &&
          c.lon <= eb.maxLon - 1 &&
          c.lat >= eb.minLat + 0.8 &&
          c.lat <= eb.maxLat - 0.8
      )
      .map((c) => ({
        ...c,
        pos: projector.project(c.lon, c.lat),
      }));
  }, [vis.seaLabels, isWorld, isTurkey, projector]);

  const doc = GEO_DATASET_DOCUMENTATION[geoDataset.datasetId];

  return (
    <svg
      width={projector.width}
      height={projector.height}
      viewBox={`0 0 ${projector.width} ${projector.height}`}
      style={{ position: 'absolute', inset: 0 }}
      data-geo-dataset={geoDataset.datasetId}
      data-geo-license={doc?.license || geoDataset.license}
    >
      {/* 1. Okyanus ve Deniz Altlığı */}
      <rect width={projector.width} height={projector.height} fill={palette.oceanFill} />

      {/* 2. Coğrafi Enlem / Boylam Ağ Çizgileri (Graticule) */}
      {vis.graticule && (
        <g>
          {projectedGeometry.graticule.meridians.map((m) => (
            <g key={`mer-${m.lon}`}>
              <line
                x1={m.x}
                y1={0}
                x2={m.x}
                y2={projector.height}
                stroke={palette.graticuleStroke}
                strokeWidth={1}
                strokeDasharray="4 6"
              />
              <text
                x={m.x + 5}
                y={projector.height - 16}
                fill={palette.labelInk}
                fillOpacity={0.68}
                fontSize={12}
                fontFamily="monospace"
                fontWeight={700}
              >
                {m.label}
              </text>
            </g>
          ))}
          {projectedGeometry.graticule.parallels.map((p) => (
            <g key={`par-${p.lat}`}>
              <line
                x1={0}
                y1={p.y}
                x2={projector.width}
                y2={p.y}
                stroke={palette.graticuleStroke}
                strokeWidth={p.lat === 0 ? 1.8 : 1}
                strokeDasharray={p.lat === 0 ? '8 4' : '4 6'}
              />
              <text
                x={16}
                y={p.y - 6}
                fill={palette.labelInk}
                fillOpacity={0.68}
                fontSize={12}
                fontFamily="monospace"
                fontWeight={700}
              >
                {p.label}
              </text>
            </g>
          ))}
        </g>
      )}

      {/* 3. Kara Kütleleri (Natural Earth Land — fillRule="evenodd" ile Hazar vb. iç deniz oyukları korunur) */}
      {vis.land && !isWorld && !isTurkey && (
        <path
          d={projectedGeometry.landPath}
          fill={palette.landFill}
          fillRule="evenodd"
          stroke={palette.landStroke}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
      )}

      {/* 3b. Dünya Ülkeleri / Kara Katmanı */}
      {vis.land && isWorld && (
        <g>
          {vis.modernPoliticalBorders || countryFillOverrides ? (
            projectedGeometry.countries.map((c) => (
              <path
                key={c.isoA3 + c.nameTr}
                d={c.d}
                fill={countryFillOverrides?.[c.isoA3] || palette.landFill}
                fillRule="evenodd"
                stroke={vis.modernPoliticalBorders ? palette.borderStroke : palette.landStroke}
                strokeWidth={vis.modernPoliticalBorders ? 0.9 : 0.6}
                strokeLinejoin="round"
              />
            ))
          ) : (
            <path
              d={projectedGeometry.landPath}
              fill={palette.landFill}
              fillRule="evenodd"
              stroke={palette.landStroke}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
          )}
        </g>
      )}

      {/* 3c. Türkiye ve Komşu Kara Kütleleri + 81 İl Katmanı */}
      {vis.land && isTurkey && (
        <g>
          {projectedGeometry.turkeyNeighbors.map((c) => (
            <path
              key={c.isoA3 + c.nameTr}
              d={c.d}
              fill={c.isTurkey ? palette.landFill : (palette.neighborFill ?? '#E7E3D8')}
              fillRule="evenodd"
              stroke={vis.modernPoliticalBorders ? palette.landStroke : 'rgba(148,163,184,0.45)'}
              strokeWidth={c.isTurkey ? 1.8 : 1.0}
              strokeLinejoin="round"
            />
          ))}

          {(vis.turkeyProvinces || vis.turkeyRegionsTint || provinceFillOverrides) &&
            projectedGeometry.turkeyProvinces.map((prov) => {
              const fill =
                provinceFillOverrides?.[prov.name] ||
                (vis.turkeyRegionsTint
                  ? TR_REGION_COLORS[prov.region] || 'transparent'
                  : 'transparent');
              return (
                <path
                  key={prov.name}
                  d={prov.d}
                  fill={fill}
                  stroke={vis.turkeyProvinces ? 'rgba(71, 85, 105, 0.45)' : 'rgba(71, 85, 105, 0.2)'}
                  strokeWidth={vis.turkeyProvinces ? 0.9 : 0.5}
                  strokeLinejoin="round"
                />
              );
            })}
        </g>
      )}

      {/* 4. Fiziki Coğrafya Bölgeleri (Sıradağlar, Platolar, Bozkırlar, Çöller — Natural Earth 50m) */}
      {vis.physicalRegions && projectedGeometry.physicalRegions.length > 0 && (
        <g>
          {projectedGeometry.physicalRegions.map((reg) => {
            const isMtn = reg.kind === 'mountain';
            const isDesert = reg.kind === 'desert';
            const fill = isMtn
              ? palette.mountainFill
              : isDesert
                ? 'rgba(234, 179, 8, 0.13)'
                : reg.kind === 'steppe'
                  ? 'rgba(16, 185, 129, 0.08)'
                  : 'rgba(100, 116, 139, 0.08)';
            return (
              <g key={reg.id}>
                <path
                  d={reg.d}
                  fill={fill}
                  stroke={isMtn ? palette.mountainStroke : 'none'}
                  strokeWidth={isMtn ? 1.2 : 0}
                  strokeOpacity={0.35}
                  strokeDasharray={isMtn ? '5 5' : undefined}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* 5. Nehirler */}
      {vis.rivers && projectedGeometry.riversPath && (
        <path
          d={projectedGeometry.riversPath}
          fill="none"
          stroke={palette.riverStroke}
          strokeWidth={isTurkey ? 1.6 : 1.25}
          strokeOpacity={0.78}
          strokeLinecap="round"
        />
      )}

      {/* 6. Göller ve İç Denizler */}
      {vis.lakes && (
        <g>
          {projectedGeometry.lakesPath && (
            <path
              d={projectedGeometry.lakesPath}
              fill={palette.lakeFill}
              stroke={palette.lakeStroke}
              strokeWidth={1.0}
            />
          )}
          {projectedGeometry.namedLakes.map((lk, idx) => (
            <path
              key={`${lk.nameTr}-${idx}`}
              d={lk.d}
              fill={palette.lakeFill}
              stroke={palette.lakeStroke}
              strokeWidth={1.7}
            />
          ))}
        </g>
      )}

      {/* 7. Deniz ve İç Deniz Yazıları */}
      {seaWaterLabels.map((s) => (
        <text
          key={s.label}
          x={s.pos[0]}
          y={s.pos[1]}
          textAnchor="middle"
          fill="#0369A1"
          fillOpacity={0.72}
          fontSize={s.size}
          fontWeight={800}
          fontStyle="italic"
          letterSpacing="0.16em"
        >
          {s.label}
        </text>
      ))}

      {/* 8. Sahneye Özel Tematik Hareketli Katmanlar (Rotalar, Sınırlar, İklim Kuşakları, Balonlar) */}
      {children}
    </svg>
  );
};
