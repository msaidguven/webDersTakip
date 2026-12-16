'use client';
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';
import { SyncTrigger } from '../../types/sceneLibraryModels';
import { Point2D } from '../../utils/physicsMath';
import { useSyncedTrigger } from './syncTimelineEngine';

export interface SafeCalloutBoxRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Açıklama balonunun 1920×1080 yayın güvenli alanı dışına taşmasını kesin olarak engeller.
 */
export function clampCalloutBoxToSafeViewport(params: {
  anchor: Point2D;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  stageWidth?: number;
  stageHeight?: number;
  marginX?: number;
  marginY?: number;
}): SafeCalloutBoxRect {
  const {
    anchor,
    offsetX,
    offsetY,
    width,
    height,
    stageWidth = 1920,
    stageHeight = 1080,
    marginX = 64,
    marginY = 56,
  } = params;

  const rawX = anchor.x + offsetX - width / 2;
  const rawY = anchor.y + offsetY - height / 2;

  const minX = marginX;
  const maxX = Math.max(minX, stageWidth - marginX - width);
  const minY = marginY;
  const maxY = Math.max(minY, stageHeight - marginY - height);

  return {
    x: Number(Math.max(minX, Math.min(maxX, rawX)).toFixed(1)),
    y: Number(Math.max(minY, Math.min(maxY, rawY)).toFixed(1)),
    width,
    height,
  };
}

export interface CalloutAnnotationProps {
  /** İşaretlenen nesne, açı, organel veya coğrafi konumun SVG koordinatı */
  anchor: Point2D;
  title: string;
  subtitle?: string;
  badge?: string;
  /** Balon merkezinin `anchor` noktasına göre tercih edilen ofseti (taşarsa otomatik güvenli alana çekilir) */
  offsetX?: number;
  offsetY?: number;
  accentColor?: string;
  theme?: 'dark' | 'light';
  showTargetPulse?: boolean;
  targetRadius?: number;
  /** Doğrudan 0..1 ilerleme veya `scene` + `trigger` ile ses senkronu */
  progress?: number;
  scene?: SceneDefinition;
  trigger?: SyncTrigger;
}

/**
 * Harita şehirleri, deney düzenekleri, açı yayları, organeller ve cümle ögeleri için
 * hedef halkası + kılavuz çizgi + yüksek okunabilirlikli açıklama balonu bileşeni.
 */
export const CalloutAnnotation: React.FC<CalloutAnnotationProps> = ({
  anchor,
  title,
  subtitle,
  badge,
  offsetX = 165,
  offsetY = -95,
  accentColor = '#0284C7',
  theme = 'light',
  showTargetPulse = true,
  targetRadius = 9,
  progress,
  scene,
  trigger,
}) => {
  const frame = useCurrentFrame();
  const synced = useSyncedTrigger(
    scene || ({ duration: 10, scenes: [] } as unknown as SceneDefinition),
    trigger || { mode: 'time-sec', atSec: 0, durationSec: 0.55 },
    { useSpringPhysics: Boolean(scene && trigger) }
  );

  const rawP = typeof progress === 'number' ? progress : scene && trigger ? synced.progress : 1;
  const clamped = Math.max(0, Math.min(1, rawP));
  if (clamped <= 0.01) return null;

  const titleFontSize = title.length > 34 ? 18 : 20;
  const charPx = title.length > 34 ? 10.6 : 11.6;
  const maxChars = Math.max(title.length, subtitle ? Math.ceil(subtitle.length * 0.78) : 0);
  const boxWidth = Math.max(210, Math.min(530, maxChars * charPx + 48));
  const boxHeight = (subtitle ? 82 : 54) + (badge ? 24 : 0);

  const box = clampCalloutBoxToSafeViewport({
    anchor,
    offsetX,
    offsetY,
    width: boxWidth,
    height: boxHeight,
  });

  const boxCenterX = box.x + box.width / 2;
  const boxCenterY = box.y + box.height / 2;
  const lineEndX = anchor.x + (boxCenterX - anchor.x) * clamped;
  const lineEndY = anchor.y + (boxCenterY - anchor.y) * clamped;

  const pulseR = targetRadius + 7 + Math.sin(frame * 0.16) * 4;
  const isLight = theme === 'light';
  const bgFill = isLight ? '#FFFFFF' : 'rgba(15, 23, 42, 0.94)';
  const titleFill = isLight ? '#0F172A' : '#F8FAFC';
  const subFill = isLight ? '#475569' : '#CBD5E1';

  return (
    <g opacity={clamped}>
      {/* Kılavuz bağlantı çizgisi */}
      <line
        x1={anchor.x}
        y1={anchor.y}
        x2={lineEndX}
        y2={lineEndY}
        stroke={accentColor}
        strokeWidth={2.4}
        strokeDasharray="6 4"
      />

      {/* Hedef noktası vurgu halkası */}
      {showTargetPulse && (
        <circle
          cx={anchor.x}
          cy={anchor.y}
          r={pulseR}
          fill={accentColor}
          fillOpacity={0.2}
        />
      )}
      <circle
        cx={anchor.x}
        cy={anchor.y}
        r={targetRadius}
        fill={accentColor}
        stroke="#FFFFFF"
        strokeWidth={2.5}
      />

      {/* Açıklama balonu */}
      <g
        transform={`translate(${box.x}, ${box.y}) scale(${(0.92 + clamped * 0.08).toFixed(3)})`}
      >
        <rect
          x={0}
          y={0}
          width={box.width}
          height={box.height}
          rx={14}
          fill={bgFill}
          stroke={accentColor}
          strokeWidth={2.2}
        />
        {badge && (
          <text
            x={18}
            y={23}
            fill={accentColor}
            fontSize={12}
            fontWeight={900}
            letterSpacing="0.08em"
          >
            {badge.toLocaleUpperCase('tr-TR')}
          </text>
        )}
        <text
          x={18}
          y={badge ? 48 : 34}
          fill={titleFill}
          fontSize={titleFontSize}
          fontWeight={800}
        >
          {title}
        </text>
        {subtitle && (
          <text
            x={18}
            y={badge ? 72 : 58}
            fill={subFill}
            fontSize={15}
            fontWeight={600}
          >
            {subtitle.length > 48 ? `${subtitle.slice(0, 46)}…` : subtitle}
          </text>
        )}
      </g>
    </g>
  );
};

export interface RegionHighlightSpotlightProps {
  center: Point2D;
  rx: number;
  ry?: number;
  color?: string;
  label?: string;
  progress?: number;
  scene?: SceneDefinition;
  trigger?: SyncTrigger;
}

/**
 * Harita bölgeleri, denklem terimleri veya diyagram odak alanları için yumuşak bölge vurgulama halkası.
 */
export const RegionHighlightSpotlight: React.FC<RegionHighlightSpotlightProps> = ({
  center,
  rx,
  ry,
  color = '#F59E0B',
  label,
  progress,
  scene,
  trigger,
}) => {
  const frame = useCurrentFrame();
  const synced = useSyncedTrigger(
    scene || ({ duration: 10, scenes: [] } as unknown as SceneDefinition),
    trigger || { mode: 'time-sec', atSec: 0, durationSec: 0.6 }
  );

  const p = typeof progress === 'number' ? progress : scene && trigger ? synced.progress : 1;
  const clamped = Math.max(0, Math.min(1, p));
  if (clamped <= 0.01) return null;

  const radiusY = ry ?? rx;
  const breathe = 1 + Math.sin(frame * 0.12) * 0.035;

  return (
    <g opacity={clamped}>
      <ellipse
        cx={center.x}
        cy={center.y}
        rx={rx * breathe}
        ry={radiusY * breathe}
        fill={color}
        fillOpacity={0.14}
        stroke={color}
        strokeWidth={3}
        strokeDasharray="10 6"
      />
      {label && (
        <text
          x={center.x}
          y={center.y - radiusY - 12}
          textAnchor="middle"
          fill={color}
          fontSize={18}
          fontWeight={900}
        >
          {label}
        </text>
      )}
    </g>
  );
};
