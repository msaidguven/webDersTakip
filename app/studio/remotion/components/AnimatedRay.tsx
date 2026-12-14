'use client';
import React from 'react';
import { lerpPoint, Point2D, vectorAngleDeg } from '../../utils/physicsMath';

interface AnimatedRayProps {
  from: Point2D;
  to: Point2D;
  progress: number; // 0..1
  color: string;
  strokeWidth?: number;
  glow?: boolean;
  dashed?: boolean;
  pulsePhase?: number; // 0..1 for moving photon bead along completed ray
  showArrow?: boolean;
  arrowAtEnd?: boolean; // if false, arrow rides the leading tip
}

export const AnimatedRay: React.FC<AnimatedRayProps> = ({
  from,
  to,
  progress,
  color,
  strokeWidth = 5,
  glow = true,
  dashed = false,
  pulsePhase,
  showArrow = true,
  arrowAtEnd = false,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0.01) return null;

  const tip = lerpPoint(from, to, clamped);
  const angle = vectorAngleDeg(from, to);

  // Place arrow slightly before tip or at mid-ray once drawn
  const arrowPos = arrowAtEnd && clamped >= 0.99 ? lerpPoint(from, to, 0.56) : tip;

  const photonPos =
    pulsePhase !== undefined && clamped > 0.25
      ? lerpPoint(from, tip, pulsePhase % 1)
      : null;

  return (
    <g>
      {glow && (
        <line
          x1={from.x}
          y1={from.y}
          x2={tip.x}
          y2={tip.y}
          stroke={color}
          strokeWidth={strokeWidth * 2.6}
          strokeOpacity={0.2}
          strokeLinecap="round"
        />
      )}
      <line
        x1={from.x}
        y1={from.y}
        x2={tip.x}
        y2={tip.y}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? '10 8' : undefined}
      />
      {photonPos && (
        <circle
          cx={photonPos.x}
          cy={photonPos.y}
          r={strokeWidth * 1.15}
          fill="#FFFFFF"
          fillOpacity={0.85}
        />
      )}
      {showArrow && (
        <g transform={`translate(${arrowPos.x}, ${arrowPos.y}) rotate(${angle})`}>
          <polygon
            points="-18,-9 2,0 -18,9 -13,0"
            fill={color}
            stroke="#060B18"
            strokeWidth={1.2}
          />
        </g>
      )}
    </g>
  );
};
