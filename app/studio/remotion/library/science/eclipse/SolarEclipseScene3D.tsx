'use client';
import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import { SceneDefinition } from '../../../../types/scenePlan';
import { LibrarySceneFrame } from '../../shared/LibrarySceneFrame';

const SUN = { x: -10.2, radius: 2.55 };

// Deterministic procedural textures (no external network requests, 100% safe for Remotion MP4 render)
function createSunTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 512, 256);
  grad.addColorStop(0, '#ff9a1f');
  grad.addColorStop(0.5, '#ffcc33');
  grad.addColorStop(1, '#ff7b00');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Solar granulation & sunspots
  for (let i = 0; i < 420; i++) {
    const x = (i * 137) % 512;
    const y = (i * 89) % 256;
    const r = 2 + (i % 7);
    ctx.fillStyle = i % 9 === 0 ? 'rgba(180, 55, 5, 0.45)' : 'rgba(255, 244, 179, 0.25)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createEarthTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Deep ocean
  const ocean = ctx.createLinearGradient(0, 0, 0, 256);
  ocean.addColorStop(0, '#1e40af');
  ocean.addColorStop(0.5, '#0369a1');
  ocean.addColorStop(1, '#1d4ed8');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, 512, 256);

  // Stylized continents
  ctx.fillStyle = '#22c55e';
  const landmasses: Array<[number, number, number, number]> = [
    [95, 85, 42, 32],
    [130, 145, 28, 44],
    [255, 72, 54, 34],
    [275, 130, 34, 48],
    [355, 82, 68, 38],
    [405, 158, 32, 24],
  ];
  for (const [cx, cy, rx, ry] of landmasses) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0.25, 0, Math.PI * 2);
    ctx.fill();
  }

  // Polar ice caps
  ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
  ctx.fillRect(0, 0, 512, 16);
  ctx.fillRect(0, 240, 512, 16);

  // Soft cloud wisps
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  for (let i = 0; i < 45; i++) {
    ctx.beginPath();
    ctx.ellipse((i * 73) % 512, 25 + ((i * 41) % 205), 26, 6, 0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createMoonTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(0, 0, 256, 128);

  // Maria (dark basaltic plains)
  ctx.fillStyle = 'rgba(100, 116, 139, 0.45)';
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.ellipse((i * 53) % 256, 20 + ((i * 37) % 88), 18, 12, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Craters
  for (let i = 0; i < 40; i++) {
    const x = (i * 43 + 11) % 256;
    const y = (i * 29 + 7) % 128;
    const r = 2 + (i % 5);
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const Starfield3D: React.FC = () => {
  const geometry = React.useMemo(() => {
    const positions = new Float32Array(360 * 3);
    for (let i = 0; i < 360; i++) {
      positions[i * 3] = ((i * 97) % 44) - 22;
      positions[i * 3 + 1] = ((i * 53) % 22) - 11;
      positions[i * 3 + 2] = -12 - ((i * 19) % 16);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);
  return (
    <points geometry={geometry}>
      <pointsMaterial color="#e2e8f0" size={0.07} sizeAttenuation />
    </points>
  );
};

const LightRays: React.FC<{
  fromX: number;
  toX: number;
  targetY: number;
  offsets: number[];
  progress: number;
}> = ({ fromX, toX, targetY, offsets, progress }) => (
  <>
    {offsets.map((offset, idx) => {
      const travel = interpolate((progress * 1.4 + idx * 0.12) % 1, [0, 1], [0.08, 0.96]);
      const endX = fromX + travel * (toX - fromX);
      const endY = interpolate(travel, [0, 1], [offset, targetY + offset * 0.3]);
      const geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(fromX, offset, 0.05),
        new THREE.Vector3(endX, endY, 0.05),
      ]);
      return (
        <primitive
          key={idx}
          object={new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.72 }))}
        />
      );
    })}
  </>
);

// Sahne 1: Uzayda Üç Gök Cismi (geniş uzay -> Dünya-Ay sistemine yaklaşma)
const IntroThreeBodiesModel: React.FC<{
  progress: number;
  sunTex: THREE.CanvasTexture | null;
  earthTex: THREE.CanvasTexture | null;
  moonTex: THREE.CanvasTexture | null;
}> = ({ progress, sunTex, earthTex, moonTex }) => {
  const earthPos = { x: 2.4, radius: 0.72 };
  const angle = interpolate(progress, [0, 1], [-0.8, Math.PI * 1.25]);
  const orbitR = 2.05;
  const moonX = earthPos.x + Math.cos(angle) * orbitR;
  const moonY = Math.sin(angle) * 0.55;
  const moonZ = Math.sin(angle) * orbitR * 0.55;

  const orbitRing = React.useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      pts.push(new THREE.Vector3(earthPos.x + Math.cos(a) * orbitR, Math.sin(a) * 0.55, Math.sin(a) * orbitR * 0.55));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [earthPos.x]);

  return (
    <>
      <Starfield3D />
      <ambientLight intensity={0.28} />
      <pointLight position={[SUN.x, 0, 0]} intensity={230} color="#fff3c4" distance={90} />

      {/* Güneş + korona */}
      <mesh position={[SUN.x, 0, 0]} rotation={[0, progress * 0.4, 0]}>
        <sphereGeometry args={[SUN.radius, 64, 48]} />
        <meshBasicMaterial map={sunTex ?? undefined} color={sunTex ? '#ffffff' : '#ffb52e'} />
      </mesh>
      <mesh position={[SUN.x, 0, 0]}>
        <sphereGeometry args={[SUN.radius * 1.12, 48, 32]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.14} side={THREE.BackSide} depthWrite={false} />
      </mesh>

      {/* Dünya + atmosfer */}
      <mesh position={[earthPos.x, 0, 0]} rotation={[0.18, progress * Math.PI * 2.4, 0]}>
        <sphereGeometry args={[earthPos.radius, 64, 48]} />
        <meshStandardMaterial map={earthTex ?? undefined} color={earthTex ? '#ffffff' : '#1d4ed8'} roughness={0.78} />
      </mesh>
      <mesh position={[earthPos.x, 0, 0]}>
        <sphereGeometry args={[earthPos.radius * 1.09, 48, 32]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.18} side={THREE.BackSide} depthWrite={false} />
      </mesh>

      {/* Ay yörüngesi */}
      <primitive
        object={new THREE.Line(orbitRing, new THREE.LineBasicMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.35 }))}
      />

      {/* Ay */}
      <mesh position={[moonX, moonY, moonZ]} rotation={[0, angle, 0]}>
        <sphereGeometry args={[0.26, 48, 32]} />
        <meshStandardMaterial map={moonTex ?? undefined} color={moonTex ? '#ffffff' : '#cbd5e1'} roughness={0.95} />
      </mesh>

      <LightRays fromX={SUN.x + SUN.radius} toX={earthPos.x - earthPos.radius} targetY={0} offsets={[-0.45, -0.18, 0.18, 0.45]} progress={progress} />
    </>
  );
};

// Sahne 2: Güneş Tutulmasının Oluşumu (Ay araya girer, daralan umbra Dünya'da küçük nokta oluşturur)
const SolarEclipseModel: React.FC<{
  progress: number;
  sunTex: THREE.CanvasTexture | null;
  earthTex: THREE.CanvasTexture | null;
  moonTex: THREE.CanvasTexture | null;
}> = ({ progress, sunTex, earthTex, moonTex }) => {
  const MOON = { x: 0.1, radius: 0.44 };
  const EARTH = { x: 2.75, radius: 0.68 };
  const SUN_MOON_DISTANCE = MOON.x - SUN.x;
  const EARTH_NEAR_SURFACE_X = EARTH.x - EARTH.radius;
  const SHADOW_DISTANCE = EARTH_NEAR_SURFACE_X - MOON.x;

  const moonY = interpolate(progress, [0, 0.32, 0.78, 1], [1.25, 0, 0, -0.65], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const alignedPhase = interpolate(Math.abs(moonY), [0, 0.35, 0.9], [1, 0.4, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const umbraTipRadius = Math.max(
    0.025,
    MOON.radius - (SHADOW_DISTANCE * (SUN.radius - MOON.radius)) / SUN_MOON_DISTANCE
  );

  const umbraGeom = React.useMemo(() => {
    const g = new THREE.CylinderGeometry(MOON.radius, umbraTipRadius, SHADOW_DISTANCE, 48, 1, true);
    g.translate(0, -SHADOW_DISTANCE / 2, 0);
    g.rotateZ(Math.PI / 2);
    return g;
  }, [SHADOW_DISTANCE, MOON.radius, umbraTipRadius]);

  const penumbraGeom = React.useMemo(() => {
    const farRadius = MOON.radius + (SHADOW_DISTANCE * (SUN.radius + MOON.radius)) / SUN_MOON_DISTANCE;
    const g = new THREE.CylinderGeometry(farRadius, MOON.radius, SHADOW_DISTANCE, 48, 1, true);
    g.translate(0, -SHADOW_DISTANCE / 2, 0);
    g.rotateZ(Math.PI / 2);
    return g;
  }, [SHADOW_DISTANCE, MOON.radius, SUN_MOON_DISTANCE]);

  const shadowX = EARTH.x - Math.sqrt(Math.max(0, EARTH.radius ** 2 - Math.min(Math.abs(moonY), EARTH.radius) ** 2));

  return (
    <>
      <Starfield3D />
      <ambientLight intensity={0.22} />
      <pointLight position={[SUN.x, 0, 0]} intensity={230} color="#fff1bd" distance={90} />

      <mesh position={[SUN.x, 0, 0]} rotation={[0, progress * 0.3, 0]}>
        <sphereGeometry args={[SUN.radius, 64, 48]} />
        <meshBasicMaterial map={sunTex ?? undefined} color={sunTex ? '#ffffff' : '#ffb52e'} />
      </mesh>

      <mesh position={[EARTH.x, 0, 0]} rotation={[0.15, progress * 1.4, 0]}>
        <sphereGeometry args={[EARTH.radius, 64, 48]} />
        <meshStandardMaterial map={earthTex ?? undefined} color={earthTex ? '#ffffff' : '#1261bd'} roughness={0.8} />
      </mesh>
      <mesh position={[EARTH.x, 0, 0]}>
        <sphereGeometry args={[EARTH.radius * 1.08, 48, 32]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.16} side={THREE.BackSide} depthWrite={false} />
      </mesh>

      <mesh geometry={penumbraGeom} position={[MOON.x, moonY, 0]}>
        <meshBasicMaterial color="#a855f7" transparent opacity={0.09 * alignedPhase} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh geometry={umbraGeom} position={[MOON.x, moonY, 0]}>
        <meshBasicMaterial color="#020617" transparent opacity={0.82 * alignedPhase} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      <mesh position={[MOON.x, moonY, 0]}>
        <sphereGeometry args={[MOON.radius, 48, 32]} />
        <meshStandardMaterial map={moonTex ?? undefined} color={moonTex ? '#ffffff' : '#94a3b8'} roughness={0.98} />
      </mesh>

      {/* Dünya yüzeyinde küçük, sınırlı umbra lekesi */}
      <mesh position={[shadowX - 0.01, moonY, 0.04]}>
        <sphereGeometry args={[0.065, 24, 16]} />
        <meshBasicMaterial color="#02040a" transparent opacity={0.95 * alignedPhase} depthWrite={false} />
      </mesh>

      <LightRays fromX={SUN.x + SUN.radius} toX={MOON.x - MOON.radius} targetY={moonY} offsets={[-0.36, -0.14, 0.14, 0.36]} progress={progress} />
    </>
  );
};

// Sahne 5: Ay Tutulmasının Oluşumu (Dünya Güneş ile Ay arasına girer, Ay gölgeye girer ve kızıl ton alır)
const LunarEclipseModel: React.FC<{
  progress: number;
  sunTex: THREE.CanvasTexture | null;
  earthTex: THREE.CanvasTexture | null;
  moonTex: THREE.CanvasTexture | null;
}> = ({ progress, sunTex, earthTex, moonTex }) => {
  const EARTH = { x: -1.1, radius: 0.78 };
  const MOON = { x: 3.1, radius: 0.32 };
  const SHADOW_LEN = 5.4;
  const umbraFarRadius = 0.34;

  const moonY = interpolate(progress, [0, 0.35, 0.78, 1], [1.35, 0.06, -0.06, -0.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const inUmbra = interpolate(Math.abs(moonY), [0, 0.45, 0.9], [1, 0.45, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const umbraGeom = React.useMemo(() => {
    const g = new THREE.CylinderGeometry(EARTH.radius, umbraFarRadius, SHADOW_LEN, 48, 1, true);
    g.translate(0, -SHADOW_LEN / 2, 0);
    g.rotateZ(Math.PI / 2);
    return g;
  }, [EARTH.radius]);

  const moonTint = inUmbra > 0.55 ? '#b91c1c' : inUmbra > 0.2 ? '#9ca3af' : '#e2e8f0';

  return (
    <>
      <Starfield3D />
      <ambientLight intensity={0.22} />
      <pointLight position={[SUN.x, 0, 0]} intensity={230} color="#fff1bd" distance={90} />

      <mesh position={[SUN.x, 0, 0]}>
        <sphereGeometry args={[SUN.radius, 64, 48]} />
        <meshBasicMaterial map={sunTex ?? undefined} color={sunTex ? '#ffffff' : '#ffb52e'} />
      </mesh>

      {/* Dünya'nın geniş gölge konisi */}
      <mesh geometry={umbraGeom} position={[EARTH.x, 0, 0]}>
        <meshBasicMaterial color="#020617" transparent opacity={0.82} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      <mesh position={[EARTH.x, 0, 0]} rotation={[0.15, progress * 1.4, 0]}>
        <sphereGeometry args={[EARTH.radius, 64, 48]} />
        <meshStandardMaterial map={earthTex ?? undefined} color={earthTex ? '#ffffff' : '#1d4ed8'} roughness={0.78} />
      </mesh>
      <mesh position={[EARTH.x, 0, 0]}>
        <sphereGeometry args={[EARTH.radius * 1.1, 48, 32]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.2} side={THREE.BackSide} depthWrite={false} />
      </mesh>

      {/* Ay gölgeye girdiğinde parlaklığını kaybeder ve kızıl/bakır ton alır */}
      <mesh position={[MOON.x, moonY, 0]}>
        <sphereGeometry args={[MOON.radius, 48, 32]} />
        <meshStandardMaterial
          map={moonTex ?? undefined}
          color={moonTint}
          emissive={inUmbra > 0.4 ? '#7f1d1d' : '#000000'}
          emissiveIntensity={inUmbra * 0.45}
          roughness={0.95}
        />
      </mesh>

      <LightRays fromX={SUN.x + SUN.radius} toX={EARTH.x - EARTH.radius} targetY={0} offsets={[-0.55, -0.22, 0.22, 0.55]} progress={progress} />
    </>
  );
};

const CameraRig: React.FC<{ camX: number; camZoom: number }> = ({ camX, camZoom }) => {
  const { camera } = useThree();
  React.useEffect(() => {
    camera.position.set(camX, 0, 15);
    if ('zoom' in camera) {
      (camera as THREE.OrthographicCamera).zoom = camZoom;
      (camera as THREE.OrthographicCamera).updateProjectionMatrix();
    }
  }, [camera, camX, camZoom]);
  return null;
};

export const SolarEclipseScene3D: React.FC<{ scene: SceneDefinition; chapterIndex?: number; totalChapters?: number }> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = Math.max(120, Math.round((scene.duration || 20) * (fps || 30)));
  const progress = interpolate(frame, [0, totalFrames], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const sunTex = React.useMemo(() => createSunTexture(), []);
  const earthTex = React.useMemo(() => createEarthTexture(), []);
  const moonTex = React.useMemo(() => createMoonTexture(), []);

  const isIntro = scene.id === 'sahne-01';
  const isLunar = scene.id === 'sahne-05';

  // Sinematik kamera hareketi: geniş açı -> hedef gölge/Dünya/Ay yaklaştırması
  const camZoom = isIntro
    ? interpolate(progress, [0, 0.45, 1], [102, 108, 134], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : isLunar
      ? interpolate(progress, [0, 0.4, 0.85, 1], [104, 104, 132, 132], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : interpolate(progress, [0, 0.42, 0.85, 1], [104, 108, 146, 146], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const camX = isIntro
    ? interpolate(progress, [0, 0.45, 1], [-3.6, -2.5, 0.6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : isLunar
      ? interpolate(progress, [0, 0.4, 0.85, 1], [-3.5, -3.5, 0.9, 0.9], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : interpolate(progress, [0, 0.42, 0.85, 1], [-3.7, -3.2, 1.35, 1.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const projectLabel = (worldX: number, worldY: number, label: string) => ({
    label,
    leftPct: ((960 + (worldX - camX) * camZoom) / 1920) * 100,
    topPct: ((540 - worldY * camZoom) / 1080) * 100,
  });

  const labels = isIntro
    ? [
        projectLabel(SUN.x, SUN.radius + 0.35, 'GÜNEŞ'),
        projectLabel(2.4, 0.72 + 0.35, 'DÜNYA'),
      ]
    : isLunar
      ? [
          projectLabel(SUN.x, SUN.radius + 0.35, 'GÜNEŞ'),
          projectLabel(-1.1, 0.78 + 0.35, 'DÜNYA (ORTADA)'),
          projectLabel(3.1, 0.55, 'AY (GÖLGEYE GİRER)'),
        ]
      : [
          projectLabel(SUN.x, SUN.radius + 0.35, 'GÜNEŞ'),
          projectLabel(0.1, 0.78, 'AY (ORTADA)'),
          projectLabel(2.75, 0.68 + 0.35, 'DÜNYA'),
        ];

  return (
    <Sequence from={0}>
      <LibrarySceneFrame
        scene={scene}
        chapterIndex={chapterIndex}
        totalChapters={totalChapters}
        chapterLabel={
          isIntro
            ? 'FEN BİLİMLERİ · UZAYDA ÜÇ GÖK CİSMİ'
            : isLunar
              ? 'FEN BİLİMLERİ · AY TUTULMASI (3B)'
              : 'FEN BİLİMLERİ · GÜNEŞ TUTULMASI (3B)'
        }
        accentColor={isLunar ? '#F87171' : '#FBBF24'}
        theme="dark"
        eyebrow={isIntro ? '3B UZAY MODELİ' : '3B GÖLGE GEOMETRİSİ'}
        title={scene.title}
        subtitle={
          isIntro
            ? 'Güneş ışık kaynağıdır; Dünya ve Ay hareket hâlindedir'
            : isLunar
              ? 'Güneş → Dünya → Ay · Dünya gölge konisi Ay’ı örter'
              : 'Güneş → Ay → Dünya · Ay’ın gölgesi Dünya yüzeyine ulaşır'
        }
        bottomBanner="Model şematik olup boyutlar ve uzaklıklar gerçek ölçekte değildir."
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 48%, #0f2042, #020617 78%)' }}>
          <ThreeCanvas width={1920} height={1080} orthographic camera={{ position: [camX, 0, 15], zoom: camZoom, near: 0.1, far: 100 }}>
            <CameraRig camX={camX} camZoom={camZoom} />
            {isIntro ? (
              <IntroThreeBodiesModel progress={progress} sunTex={sunTex} earthTex={earthTex} moonTex={moonTex} />
            ) : isLunar ? (
              <LunarEclipseModel progress={progress} sunTex={sunTex} earthTex={earthTex} moonTex={moonTex} />
            ) : (
              <SolarEclipseModel progress={progress} sunTex={sunTex} earthTex={earthTex} moonTex={moonTex} />
            )}
          </ThreeCanvas>
          {labels
            .filter((l) => l.leftPct > 6 && l.leftPct < 94)
            .map(({ label, leftPct, topPct }) => (
              <div
                key={label}
                style={{
                  position: 'absolute',
                  left: `${leftPct}%`,
                  top: `${Math.max(12, Math.min(82, topPct))}%`,
                  transform: 'translate(-50%, -100%)',
                  color: '#f8fafc',
                  font: '800 18px sans-serif',
                  letterSpacing: 1.5,
                  textShadow: '0 2px 10px #020617',
                  pointerEvents: 'none',
                }}
              >
                {label}
              </div>
            ))}
        </div>
      </LibrarySceneFrame>
    </Sequence>
  );
};
