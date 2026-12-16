'use client';
import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { interpolate, Sequence, useCurrentFrame } from 'remotion';
import * as THREE from 'three';
import { SceneDefinition } from '../../../../types/scenePlan';
import { LibrarySceneFrame } from '../../shared/LibrarySceneFrame';

const SUN = { x: -10, radius: 2.5 };
const MOON = { x: 0, radius: 0.5 };
const EARTH = { x: 2.6, radius: 0.62 };
const SUN_MOON_DISTANCE = MOON.x - SUN.x;
const EARTH_NEAR_SURFACE_X = EARTH.x - EARTH.radius;
const SHADOW_DISTANCE = EARTH_NEAR_SURFACE_X - MOON.x;

const EclipseModel: React.FC<{ frame: number }> = ({ frame }) => {
  const moonY = interpolate(frame, [0, 45, 75, 120], [1.2, 0, 0, -1.2], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const phase = interpolate(frame, [0, 45, 75, 120], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const umbraTipRadius = Math.max(0.004, MOON.radius - (SHADOW_DISTANCE * (SUN.radius - MOON.radius)) / SUN_MOON_DISTANCE);
  const coneGeometry = React.useMemo(() => {
    // After the +90deg rotation, CylinderGeometry's +Y/top end maps to the Moon at x=0.
    const geometry = new THREE.CylinderGeometry(MOON.radius, umbraTipRadius, SHADOW_DISTANCE, 48, 1, true);
    geometry.translate(0, -SHADOW_DISTANCE / 2, 0);
    geometry.rotateZ(Math.PI / 2);
    return geometry;
  }, [umbraTipRadius]);
  const penumbraGeometry = React.useMemo(() => {
    const length = SHADOW_DISTANCE;
    const geometry = new THREE.CylinderGeometry(MOON.radius + length * (SUN.radius + MOON.radius) / SUN_MOON_DISTANCE, MOON.radius, length, 48, 1, true);
    geometry.translate(0, -length / 2, 0);
    geometry.rotateZ(Math.PI / 2);
    return geometry;
  }, []);
  const shadowOffset = Math.abs(moonY);
  const shadowX = EARTH.x - Math.sqrt(Math.max(0, EARTH.radius ** 2 - Math.min(shadowOffset, EARTH.radius) ** 2));
  const shadowOpacity = interpolate(shadowOffset, [0, 0.55, 1.2], [1, 0.35, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return <>
    <ambientLight intensity={0.7} />
    <pointLight position={[SUN.x, 0, 0]} intensity={190} color="#fff1bd" distance={80} />
    <mesh position={[SUN.x, 0, 0]}><sphereGeometry args={[SUN.radius, 64, 48]} /><meshBasicMaterial color="#ffb52e" /></mesh>
    <mesh position={[EARTH.x, 0, 0]}><sphereGeometry args={[EARTH.radius, 64, 48]} /><meshStandardMaterial color="#1261bd" roughness={0.82} /></mesh>
    <mesh geometry={penumbraGeometry} position={[MOON.x, moonY, 0]}><meshBasicMaterial color="#d8b4fe" transparent opacity={0.075 * phase} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    <mesh geometry={coneGeometry} position={[MOON.x, moonY, 0]}><meshBasicMaterial color="#05070d" transparent opacity={0.76 * phase} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    <mesh position={[MOON.x, moonY, 0]}><sphereGeometry args={[MOON.radius, 48, 32]} /><meshStandardMaterial color="#8993a4" roughness={1} /></mesh>
    <mesh position={[shadowX, moonY, 0]}><sphereGeometry args={[0.048, 24, 16]} /><meshBasicMaterial color="#02040a" transparent opacity={shadowOpacity * phase} depthWrite={false} /></mesh>
    {[ -0.22, -0.1, 0.1, 0.22 ].map((offset, index) => {
      const travel = interpolate(frame + index * 7, [0, 120], [0.18, 0.88], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
      const endX = SUN.x + SUN.radius + travel * (MOON.x - MOON.radius - (SUN.x + SUN.radius));
      const rayProgress = (endX - (SUN.x + SUN.radius)) / (MOON.x - MOON.radius - (SUN.x + SUN.radius));
      const endY = interpolate(rayProgress, [0, 1], [offset, moonY + offset * 0.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
      const points = [new THREE.Vector3(SUN.x + SUN.radius, offset, 0.04), new THREE.Vector3(endX, endY, 0.04)];
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      return <primitive key={index} object={new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: '#ffe28a', transparent: true, opacity: 0.8 }))} />;
    })}
  </>;
};

const projectedLabel = (x: number, y: number, label: string) => {
  const cameraCenterX = -3.7;
  const zoom = 110;
  return { label, left: 960 + (x - cameraCenterX) * zoom, top: 540 - y * zoom };
};

const IntroThreeBodiesModel: React.FC<{ progress: number }> = ({ progress }) => {
  const angle = interpolate(progress, [0, 1], [-0.9, Math.PI * 0.9]);
  const orbitR = 1.65;
  const moonX = EARTH.x + Math.cos(angle) * orbitR;
  const moonY = Math.sin(angle) * 0.72;
  const moonZ = Math.sin(angle) * orbitR * 0.45;
  return <>
    <ambientLight intensity={0.75} />
    <pointLight position={[SUN.x, 0, 0]} intensity={190} color="#fff1bd" distance={80} />
    <mesh position={[SUN.x, 0, 0]}><sphereGeometry args={[SUN.radius, 64, 48]} /><meshBasicMaterial color="#ffb52e" /></mesh>
    <mesh position={[EARTH.x, 0, 0]} rotation={[0, progress * Math.PI * 2, 0]}><sphereGeometry args={[EARTH.radius, 64, 48]} /><meshStandardMaterial color="#1261bd" roughness={0.8} /></mesh>
    <mesh position={[moonX, moonY, moonZ]}><sphereGeometry args={[MOON.radius * 0.65, 48, 32]} /><meshStandardMaterial color="#94a3b8" roughness={1} /></mesh>
  </>;
};

export const SolarEclipseScene3D: React.FC<{ scene: SceneDefinition; chapterIndex?: number; totalChapters?: number }> = ({ scene, chapterIndex = 1, totalChapters = 1 }) => {
  const frame = useCurrentFrame();
  const isIntro = scene.id === 'sahne-01';
  const totalFrames = Math.max(120, Math.round((scene.duration || 5) * 30));
  const progress = interpolate(frame, [0, totalFrames], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const animationFrame = isIntro ? frame : interpolate(progress, [0, 1], [0, 120]);
  const moonY = isIntro
    ? Math.sin(interpolate(progress, [0, 1], [-0.9, Math.PI * 0.9])) * 0.72
    : interpolate(animationFrame, [0, 45, 75, 120], [1.2, 0, 0, -1.2], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const moonXPos = isIntro
    ? EARTH.x + Math.cos(interpolate(progress, [0, 1], [-0.9, Math.PI * 0.9])) * 1.65
    : MOON.x;
  const sunLabel = projectedLabel(SUN.x, SUN.radius + 0.35, 'GÜNEŞ');
  const moonLabel = projectedLabel(moonXPos, moonY + MOON.radius + 0.28, 'AY');
  const earthLabel = projectedLabel(EARTH.x, EARTH.radius + 0.35, 'DÜNYA');
  const labels = [sunLabel, moonLabel, earthLabel];
  return <Sequence from={isIntro ? 0 : -18}>
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel={isIntro ? 'FEN BİLİMLERİ · UZAYDA ÜÇ GÖK CİSMİ' : 'FEN BİLİMLERİ · GÜNEŞ TUTULMASI'}
      accentColor="#FBBF24"
      theme="dark"
      eyebrow={isIntro ? '3B UZAY MODELİ' : '3B GÖLGE GEOMETRİSİ'}
      title={scene.title || 'Güneş Tutulması'}
      subtitle={isIntro ? 'Güneş, Dünya ve Ay hareketi' : "Ay'ın gölge konisi"}
      bottomBanner={isIntro ? 'Güneş ışık kaynağıdır; Ay Dünya çevresinde dolanır. Model şematik, ölçekli değildir.' : "Ay'ın umbra konisi Dünya'ya doğru daralır. Model şematik, ölçekli değildir."}
    >
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 48%, #10213f, #030712 76%)' }}>
        <ThreeCanvas width={1920} height={1080} orthographic camera={{ position: [-3.7, 0, 15], zoom: 110, near: 0.1, far: 100 }}>
          {isIntro ? <IntroThreeBodiesModel progress={progress} /> : <EclipseModel frame={animationFrame} />}
        </ThreeCanvas>
        {labels.map(({ label, left, top }) => <div key={label} style={{ position: 'absolute', left, top: Math.max(112, top), transform: 'translate(-50%, -100%)', color: '#f8fafc', font: '800 19px sans-serif', letterSpacing: 2, textShadow: '0 2px 8px #020617', pointerEvents: 'none' }}>{label}</div>)}
      </div>
    </LibrarySceneFrame>
  </Sequence>;
};
