'use client';
import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  CameraKeyframeConfig,
  MultiCameraKeyframe,
  SceneAudioAsset,
  SceneDefinition,
  SceneTransitionType,
} from '../../types/scenePlan';
import { Point2D } from '../../utils/physicsMath';
import { evaluateCameraAtSec } from '../engine/cameraMath';

interface CinematicCameraRigProps {
  camera?: CameraKeyframeConfig;
  /** v2: Çoklu keyframe kamera hareketleri (verilmezse klasik `camera` birebir aynı çalışır) */
  keyframes?: MultiCameraKeyframe[];
  audio?: SceneAudioAsset;
  scene?: Pick<SceneDefinition, 'duration' | 'syncCues'>;
  lonLatProjector?: (lon: number, lat: number) => [number, number];
  objectPositionResolver?: (objectId: string) => Point2D | undefined;
  clampToStageBounds?: boolean;
  transitionIn?: SceneTransitionType;
  transitionOut?: SceneTransitionType;
  accentColor?: string;
  theme?: 'dark' | 'light' | 'balanced' | 'documentary' | 'legacy-dark' | 'legacy-light' | 'legacy-balanced';
  children: React.ReactNode;
}

function getEasingFn(easing?: CameraKeyframeConfig['easing']) {
  switch (easing) {
    case 'ease-out':
      return Easing.out(Easing.cubic);
    case 'cinematic-drift':
      return Easing.bezier(0.25, 0.1, 0.25, 1);
    case 'spring':
      return Easing.bezier(0.22, 1, 0.36, 1);
    case 'ease-in-out':
    default:
      return Easing.inOut(Easing.cubic);
  }
}

export const CinematicCameraRig: React.FC<CinematicCameraRigProps> = ({
  camera,
  keyframes,
  audio,
  scene,
  lonLatProjector,
  objectPositionResolver,
  clampToStageBounds = false,
  transitionIn = 'crossfade',
  transitionOut = 'crossfade',
  accentColor = '#22D3EE',
  theme = 'dark',
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const safeFps = Math.max(1, fps);

  const hasMultiKeyframes = Array.isArray(keyframes) && keyframes.length > 0;

  const cam: CameraKeyframeConfig = camera ?? {
    startX: 0,
    startY: 0,
    startZoom: 1.0,
    endX: 0,
    endY: 0,
    endZoom: 1.05,
    tiltX: 0,
    tiltY: 0,
    easing: 'ease-in-out',
  };

  let x: number;
  let y: number;
  let zoom: number;
  let tiltX: number;
  let tiltY: number;

  if (hasMultiKeyframes) {
    const evaluated = evaluateCameraAtSec({
      currentSec: frame / safeFps,
      sceneDurationSec: Math.max(1, durationInFrames - 1) / safeFps,
      legacyCamera: camera,
      keyframes,
      audio,
      scene,
      lonLatProjector,
      objectPositionResolver,
      clampToStageBounds,
    });
    x = evaluated.x;
    y = evaluated.y;
    zoom = evaluated.zoom;
    tiltX = evaluated.tiltX;
    tiltY = evaluated.tiltY;
  } else {
    const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: getEasingFn(cam.easing),
    });

    x = interpolate(progress, [0, 1], [cam.startX, cam.endX]);
    y = interpolate(progress, [0, 1], [cam.startY, cam.endY]);
    zoom = interpolate(progress, [0, 1], [cam.startZoom, cam.endZoom]);
    tiltX = interpolate(progress, [0, 1], [(cam.tiltX ?? 0) * 0.4, cam.tiltX ?? 0]);
    tiltY = interpolate(progress, [0, 1], [(cam.tiltY ?? 0) * 0.4, cam.tiltY ?? 0]);
  }

  // Smooth cinematic transitions (16 frames in, 14 frames out)
  const inFrames = 18;
  const outFrames = 14;
  const inP = interpolate(frame, [0, inFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const outP = interpolate(
    frame,
    [Math.max(0, durationInFrames - outFrames), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.cubic),
    }
  );

  let opacity = inP * outP;
  let extraScale = 1;
  let clipPath: string | undefined;

  if (transitionIn === 'zoom-through') {
    extraScale *= interpolate(inP, [0, 1], [1.08, 1]);
  } else if (transitionIn === 'cinema-wipe') {
    const wipePct = interpolate(inP, [0, 1], [100, 0]);
    clipPath = `inset(0 ${wipePct}% 0 0)`;
    opacity = outP;
  } else if (transitionIn === 'iris-glow') {
    extraScale *= interpolate(inP, [0, 1], [0.97, 1]);
  }

  if (transitionOut === 'zoom-through') {
    extraScale *= interpolate(outP, [0, 1], [1.06, 1]);
  }

  // Subtle iris light flare during iris-glow entrance
  const flareOpacity =
    transitionIn === 'iris-glow'
      ? interpolate(frame, [0, 8, 22], [0, 0.35, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor:
          theme === 'light' ? '#F7F6F2' : theme === 'balanced' ? '#E4EAF1' : '#040A18',
        overflow: 'hidden',
        opacity,
        clipPath,
        perspective: 1400,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(${x}px, ${y}px, 0) scale(${zoom * extraScale}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transformOrigin: '50% 50%',
          willChange: 'transform',
        }}
      >
        {children}
      </div>

      {/* Subtle cinema vignette (dark mode only; light editorial stays clean & crisp) */}
      {theme === 'dark' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              'radial-gradient(ellipse at 50% 48%, rgba(4,10,24,0) 52%, rgba(2,6,16,0.72) 100%)',
          }}
        />
      )}

      {/* Iris transition light sweep */}
      {flareOpacity > 0.005 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: flareOpacity,
            background: `radial-gradient(circle at 50% 50%, ${accentColor} 0%, transparent 62%)`,
            mixBlendMode: 'screen',
          }}
        />
      )}
    </div>
  );
};
