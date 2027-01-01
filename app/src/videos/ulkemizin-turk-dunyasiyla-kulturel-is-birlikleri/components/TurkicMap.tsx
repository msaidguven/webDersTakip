'use client';

import React, { useMemo } from 'react';
import { WORLD_110M_COUNTRIES } from '@/app/studio/data/geo/worldGeoDataset';

export interface GeoBounds {
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

export const EURASIA_BOUNDS: GeoBounds = {
  minLon: 12,
  maxLon: 112,
  minLat: 26,
  maxLat: 63,
};

export const BTK_BOUNDS: GeoBounds = {
  minLon: 26,
  maxLon: 68,
  minLat: 34,
  maxLat: 47,
};

export const INDEPENDENT_TURKIC_NAMES = new Set([
  'Turkey',
  'Azerbaijan',
  'Kazakhstan',
  'Kyrgyzstan',
  'Uzbekistan',
  'Turkmenistan',
  'Turkish Republic of Northern Cyprus',
]);

export const TDT_FOUNDING_NAMES = new Set([
  'Turkey',
  'Azerbaijan',
  'Kazakhstan',
  'Kyrgyzstan',
  'Uzbekistan',
]);

export const OTHER_STATE_TURKIC_NAMES = new Set([
  'Bulgaria',
  'Greece',
  'Kosovo',
  'Iraq',
  'Iran',
]);

export const AUTONOMOUS_TURKIC_POINTS: Array<{
  name: string;
  lon: number;
  lat: number;
  labelDx: number;
  labelDy: number;
}> = [
  { name: 'Gagavuz Yeri', lon: 28.65, lat: 46.3, labelDx: -12, labelDy: -18 },
  { name: 'Tataristan', lon: 50.8, lat: 55.4, labelDx: -10, labelDy: -20 },
  { name: 'Başkurdistan', lon: 56.5, lat: 54.0, labelDx: 66, labelDy: -4 },
  { name: 'Altay', lon: 86.2, lat: 50.8, labelDx: 0, labelDy: -20 },
  { name: 'Sincan Uygur', lon: 85.2, lat: 41.2, labelDx: 0, labelDy: 24 },
];

export function projectGeo(
  lon: number,
  lat: number,
  bounds: GeoBounds,
  width: number,
  height: number,
): [number, number] {
  const x = ((lon - bounds.minLon) / (bounds.maxLon - bounds.minLon)) * width;
  const y = ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * height;
  return [x, y];
}

export function ringToSvgPath(
  ring: [number, number][],
  bounds: GeoBounds,
  width: number,
  height: number,
): string {
  if (!ring.length) return '';
  let d = '';
  for (let i = 0; i < ring.length; i++) {
    const [x, y] = projectGeo(ring[i][0], ring[i][1], bounds, width, height);
    d += i === 0 ? `M${x.toFixed(1)},${y.toFixed(1)}` : `L${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

export function useProjectedCountries(
  bounds: GeoBounds,
  width: number,
  height: number,
) {
  return useMemo(() => {
    const pad = 12;
    return WORLD_110M_COUNTRIES.filter((c) => {
      const [lon, lat] = c.centroid;
      return (
        lon >= bounds.minLon - pad &&
        lon <= bounds.maxLon + pad &&
        lat >= bounds.minLat - pad &&
        lat <= bounds.maxLat + pad
      );
    }).map((c) => ({
      id: `${c.isoA3}-${c.nameEn}`,
      isoA3: c.isoA3,
      nameEn: c.nameEn,
      nameTr: c.nameTr,
      centroid: projectGeo(c.centroid[0], c.centroid[1], bounds, width, height),
      d: c.rings
        .map((ring) => ringToSvgPath(ring, bounds, width, height))
        .filter(Boolean)
        .join(' '),
    }));
  }, [bounds, width, height]);
}
