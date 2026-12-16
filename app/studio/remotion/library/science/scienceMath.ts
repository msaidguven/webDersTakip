import { Point2D } from '../../../utils/physicsMath';

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

export interface RefractionGeometry {
  hitPoint: Point2D;
  incidentStart: Point2D;
  refractedEnd: Point2D;
  normalTop: Point2D;
  normalBottom: Point2D;
  incidenceAngleDeg: number;
  refractedAngleDeg: number;
  isTotalInternalReflection: boolean;
  incidentArcPath: string;
  refractedArcPath: string;
  incidentLabelPos: Point2D;
  refractedLabelPos: Point2D;
  speedRatio: number; // v2 / v1 = n1 / n2
}

/**
 * Snell Yasası (n1 * sin(theta1) = n2 * sin(theta2)) ile kırılma geometrisi hesaplar.
 * Tam iç yansıma durumunda (sin(theta2) > 1) kırılan ışın yerine yansıyan ışın döner.
 */
export function computeRefractionGeometry(params: {
  hitX: number;
  hitY: number;
  incidenceAngleDeg: number;
  n1: number;
  n2: number;
  rayLength?: number;
  normalLength?: number;
  arcRadius?: number;
}): RefractionGeometry {
  const {
    hitX,
    hitY,
    incidenceAngleDeg,
    n1,
    n2,
    rayLength = 300,
    normalLength = 270,
    arcRadius = 88,
  } = params;

  const clampedInc = Math.max(0, Math.min(82, incidenceAngleDeg));
  const theta1 = clampedInc * DEG_TO_RAD;
  const sinTheta2 = (n1 / Math.max(1, n2)) * Math.sin(theta1);
  const isTotalInternalReflection = sinTheta2 > 1;
  const theta2 = isTotalInternalReflection ? theta1 : Math.asin(Math.max(-1, Math.min(1, sinTheta2)));
  const refractedAngleDeg = Number((theta2 * RAD_TO_DEG).toFixed(1));

  const hitPoint: Point2D = { x: hitX, y: hitY };
  // Gelen ışın üst sol bölgeden gelir
  const incidentStart: Point2D = {
    x: hitX - Math.sin(theta1) * rayLength,
    y: hitY - Math.cos(theta1) * rayLength,
  };

  // Kırılan ışın alt sağ bölgeye gider (veya tam iç yansımada üst sağa yansır)
  const refractedEnd: Point2D = isTotalInternalReflection
    ? {
        x: hitX + Math.sin(theta1) * rayLength,
        y: hitY - Math.cos(theta1) * rayLength,
      }
    : {
        x: hitX + Math.sin(theta2) * rayLength,
        y: hitY + Math.cos(theta2) * rayLength,
      };

  const normalTop: Point2D = { x: hitX, y: hitY - normalLength };
  const normalBottom: Point2D = { x: hitX, y: hitY + normalLength };

  const incNormPt: Point2D = { x: hitX, y: hitY - arcRadius };
  const incRayPt: Point2D = {
    x: hitX - Math.sin(theta1) * arcRadius,
    y: hitY - Math.cos(theta1) * arcRadius,
  };
  const incidentArcPath =
    clampedInc > 0.5
      ? `M ${incRayPt.x.toFixed(2)} ${incRayPt.y.toFixed(2)} A ${arcRadius} ${arcRadius} 0 0 1 ${incNormPt.x.toFixed(2)} ${incNormPt.y.toFixed(2)}`
      : '';

  let refractedArcPath = '';
  let refractedLabelPos: Point2D;
  if (isTotalInternalReflection) {
    const refRayPt: Point2D = {
      x: hitX + Math.sin(theta1) * arcRadius,
      y: hitY - Math.cos(theta1) * arcRadius,
    };
    refractedArcPath =
      clampedInc > 0.5
        ? `M ${incNormPt.x.toFixed(2)} ${incNormPt.y.toFixed(2)} A ${arcRadius} ${arcRadius} 0 0 1 ${refRayPt.x.toFixed(2)} ${refRayPt.y.toFixed(2)}`
        : '';
    refractedLabelPos = {
      x: hitX + Math.sin(theta1 / 2) * (arcRadius + 38),
      y: hitY - Math.cos(theta1 / 2) * (arcRadius + 38),
    };
  } else {
    const refNormPt: Point2D = { x: hitX, y: hitY + arcRadius };
    const refRayPt: Point2D = {
      x: hitX + Math.sin(theta2) * arcRadius,
      y: hitY + Math.cos(theta2) * arcRadius,
    };
    refractedArcPath =
      refractedAngleDeg > 0.5
        ? `M ${refNormPt.x.toFixed(2)} ${refNormPt.y.toFixed(2)} A ${arcRadius} ${arcRadius} 0 0 0 ${refRayPt.x.toFixed(2)} ${refRayPt.y.toFixed(2)}`
        : '';
    refractedLabelPos = {
      x: hitX + Math.sin(theta2 / 2) * (arcRadius + 40),
      y: hitY + Math.cos(theta2 / 2) * (arcRadius + 40),
    };
  }

  const incidentLabelPos: Point2D = {
    x: hitX - Math.sin(theta1 / 2) * (arcRadius + 38),
    y: hitY - Math.cos(theta1 / 2) * (arcRadius + 38),
  };

  return {
    hitPoint,
    incidentStart,
    refractedEnd,
    normalTop,
    normalBottom,
    incidenceAngleDeg: clampedInc,
    refractedAngleDeg,
    isTotalInternalReflection,
    incidentArcPath,
    refractedArcPath,
    incidentLabelPos,
    refractedLabelPos,
    speedRatio: Number((n1 / Math.max(1, n2)).toFixed(2)),
  };
}

export interface PlanetData {
  id: string;
  nameTr: string;
  orbitRadiusPx: number;
  visualRadiusPx: number;
  relativeDiameterEarth: number;
  distanceAu: number;
  orbitalPeriodDays: number;
  color: string;
  ringColor?: string;
  category: 'Karasal' | 'Gaz Devi' | 'Buz Devi';
  fact: string;
}

export const SOLAR_SYSTEM_BODIES: PlanetData[] = [
  {
    id: 'merkur',
    nameTr: 'Merkür',
    orbitRadiusPx: 120,
    visualRadiusPx: 9,
    relativeDiameterEarth: 0.38,
    distanceAu: 0.39,
    orbitalPeriodDays: 88,
    color: '#94A3B8',
    category: 'Karasal',
    fact: 'Güneş’e en yakın ve en küçük gezegen (88 günde dolanır).',
  },
  {
    id: 'venus',
    nameTr: 'Venüs',
    orbitRadiusPx: 168,
    visualRadiusPx: 14,
    relativeDiameterEarth: 0.95,
    distanceAu: 0.72,
    orbitalPeriodDays: 225,
    color: '#FBBF24',
    category: 'Karasal',
    fact: 'Yoğun sera atmosferi nedeniyle en sıcak gezegendir.',
  },
  {
    id: 'dunya',
    nameTr: 'Dünya',
    orbitRadiusPx: 222,
    visualRadiusPx: 15,
    relativeDiameterEarth: 1.0,
    distanceAu: 1.0,
    orbitalPeriodDays: 365,
    color: '#38BDF8',
    category: 'Karasal',
    fact: 'Yüzeyinde sıvı su ve yaşam barındıran tek gezegen.',
  },
  {
    id: 'mars',
    nameTr: 'Mars',
    orbitRadiusPx: 276,
    visualRadiusPx: 11,
    relativeDiameterEarth: 0.53,
    distanceAu: 1.52,
    orbitalPeriodDays: 687,
    color: '#EF4444',
    category: 'Karasal',
    fact: 'Demir oksit yüzeyi nedeniyle Kızıl Gezegen olarak bilinir.',
  },
  {
    id: 'jupiter',
    nameTr: 'Jüpiter',
    orbitRadiusPx: 356,
    visualRadiusPx: 32,
    relativeDiameterEarth: 11.2,
    distanceAu: 5.2,
    orbitalPeriodDays: 4333,
    color: '#F59E0B',
    category: 'Gaz Devi',
    fact: 'Güneş sisteminin en büyük gezegeni (Dünya’nın ~11 katı çap).',
  },
  {
    id: 'saturn',
    nameTr: 'Satürn',
    orbitRadiusPx: 436,
    visualRadiusPx: 26,
    relativeDiameterEarth: 9.45,
    distanceAu: 9.58,
    orbitalPeriodDays: 10759,
    color: '#FDE68A',
    ringColor: '#D97706',
    category: 'Gaz Devi',
    fact: 'Buz ve kaya parçalarından oluşan belirgin halkalara sahiptir.',
  },
  {
    id: 'uranus',
    nameTr: 'Uranüs',
    orbitRadiusPx: 504,
    visualRadiusPx: 19,
    relativeDiameterEarth: 4.01,
    distanceAu: 19.2,
    orbitalPeriodDays: 30687,
    color: '#22D3EE',
    ringColor: '#0EA5E9',
    category: 'Buz Devi',
    fact: 'Eksen eğikliği 98° olduğu için yörüngesinde yuvarlanır gibi döner.',
  },
  {
    id: 'neptun',
    nameTr: 'Neptün',
    orbitRadiusPx: 564,
    visualRadiusPx: 18,
    relativeDiameterEarth: 3.88,
    distanceAu: 30.05,
    orbitalPeriodDays: 60190,
    color: '#3B82F6',
    category: 'Buz Devi',
    fact: 'Güneş’e en uzak ve en şiddetli rüzgârlara sahip gezegen.',
  },
];

export function computeCircuitMetrics(params: {
  topology: 'simple-loop' | 'series' | 'parallel';
  batteryVolts: number;
  bulbCount: number;
  isSwitchClosed: boolean;
}) {
  const { topology, batteryVolts, bulbCount, isSwitchClosed } = params;
  if (!isSwitchClosed || bulbCount <= 0) {
    return {
      isLit: false,
      totalCurrentAmps: 0,
      bulbBrightness: 0,
      bulbVoltage: 0,
    };
  }
  const bulbResistance = 6; // Ohm per standard lab bulb
  if (topology === 'parallel') {
    const branchCurrent = batteryVolts / bulbResistance;
    return {
      isLit: true,
      totalCurrentAmps: Number((branchCurrent * bulbCount).toFixed(2)),
      bulbBrightness: Math.min(1, batteryVolts / 9),
      bulbVoltage: Number(batteryVolts.toFixed(1)),
    };
  }
  // simple-loop or series
  const totalResistance = bulbResistance * bulbCount;
  const current = batteryVolts / totalResistance;
  const bulbVoltage = batteryVolts / bulbCount;
  return {
    isLit: true,
    totalCurrentAmps: Number(current.toFixed(2)),
    bulbBrightness: Math.min(1, bulbVoltage / 9),
    bulbVoltage: Number(bulbVoltage.toFixed(1)),
  };
}
