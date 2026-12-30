import React, { useEffect, useRef } from 'react';
import { SceneMeta } from '../types';
import { seededRandom } from '../math';

interface Props {
  mood: SceneMeta['mood'];
  elapsedGlobal: number;
}

const MOOD_PALETTES: Record<
  SceneMeta['mood'],
  { bgA: string; bgB: string; glowA: string; glowB: string; particle: string }
> = {
  lab: {
    bgA: '#040814',
    bgB: '#09152b',
    glowA: 'rgba(34, 211, 238, 0.16)',
    glowB: 'rgba(99, 102, 241, 0.15)',
    particle: 'rgba(103, 232, 249, 0.55)',
  },
  energy: {
    bgA: '#0a0912',
    bgB: '#161124',
    glowA: 'rgba(245, 158, 11, 0.18)',
    glowB: 'rgba(34, 211, 238, 0.16)',
    particle: 'rgba(251, 191, 36, 0.52)',
  },
  studio: {
    bgA: '#081222',
    bgB: '#0d2238',
    glowA: 'rgba(56, 189, 248, 0.18)',
    glowB: 'rgba(16, 185, 129, 0.15)',
    particle: 'rgba(125, 211, 252, 0.45)',
  },
  prompt: {
    bgA: '#050816',
    bgB: '#111633',
    glowA: 'rgba(139, 92, 246, 0.18)',
    glowB: 'rgba(34, 211, 238, 0.18)',
    particle: 'rgba(167, 139, 250, 0.52)',
  },
  cosmos: {
    bgA: '#07061a',
    bgB: '#16103b',
    glowA: 'rgba(192, 132, 252, 0.22)',
    glowB: 'rgba(244, 114, 182, 0.15)',
    particle: 'rgba(248, 250, 252, 0.65)',
  },
  compare: {
    bgA: '#060c18',
    bgB: '#0f172a',
    glowA: 'rgba(244, 63, 94, 0.11)',
    glowB: 'rgba(16, 185, 129, 0.16)',
    particle: 'rgba(148, 163, 184, 0.42)',
  },
  alert: {
    bgA: '#0c070b',
    bgB: '#1b0f18',
    glowA: 'rgba(244, 63, 94, 0.18)',
    glowB: 'rgba(56, 189, 248, 0.1)',
    particle: 'rgba(251, 113, 133, 0.45)',
  },
  ethics: {
    bgA: '#061116',
    bgB: '#0c1f28',
    glowA: 'rgba(16, 185, 129, 0.18)',
    glowB: 'rgba(245, 158, 11, 0.12)',
    particle: 'rgba(110, 231, 183, 0.46)',
  },
  finale: {
    bgA: '#040a17',
    bgB: '#0d1d3a',
    glowA: 'rgba(34, 211, 238, 0.2)',
    glowB: 'rgba(251, 191, 36, 0.14)',
    particle: 'rgba(165, 243, 252, 0.56)',
  },
};

const PARTICLES = Array.from({ length: 56 }, (_, i) => ({
  x: seededRandom(i * 3 + 1),
  y: seededRandom(i * 3 + 2),
  r: 1.0 + seededRandom(i * 3 + 3) * 2.1,
  speedX: (seededRandom(i * 7 + 4) - 0.5) * 0.012,
  speedY: (seededRandom(i * 7 + 5) - 0.5) * 0.01,
  phase: seededRandom(i * 7 + 6) * Math.PI * 2,
}));

export const CanvasBackdrop: React.FC<Props> = ({ mood, elapsedGlobal }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 1280;
    const h = 720;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const pal = MOOD_PALETTES[mood];

    // Deep atmospheric base gradient
    const base = ctx.createLinearGradient(0, 0, w, h);
    base.addColorStop(0, pal.bgA);
    base.addColorStop(1, pal.bgB);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Subtle moving radial light pools
    const gx1 = w * (0.24 + Math.sin(elapsedGlobal * 0.16) * 0.06);
    const gy1 = h * (0.26 + Math.cos(elapsedGlobal * 0.13) * 0.06);
    const rad1 = ctx.createRadialGradient(gx1, gy1, 0, gx1, gy1, 560);
    rad1.addColorStop(0, pal.glowA);
    rad1.addColorStop(1, 'transparent');
    ctx.fillStyle = rad1;
    ctx.fillRect(0, 0, w, h);

    const gx2 = w * (0.78 + Math.cos(elapsedGlobal * 0.14) * 0.06);
    const gy2 = h * (0.72 + Math.sin(elapsedGlobal * 0.11) * 0.05);
    const rad2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, 540);
    rad2.addColorStop(0, pal.glowB);
    rad2.addColorStop(1, 'transparent');
    ctx.fillStyle = rad2;
    ctx.fillRect(0, 0, w, h);

    // Subtle perspective grid lines at bottom for depth
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.05)';
    ctx.lineWidth = 1;
    const horizon = 460;
    const shift = (elapsedGlobal * 18) % 60;
    for (let i = 0; i < 8; i++) {
      const y = horizon + Math.pow((i + shift / 60) / 8, 1.8) * (h - horizon + 40);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(w / 2 + i * 26, horizon);
      ctx.lineTo(w / 2 + i * 190, h);
      ctx.stroke();
    }
    ctx.restore();

    // Floating dust / neural nodes + faint constellation links
    const pts = PARTICLES.map((p) => {
      const px = ((p.x + p.speedX * elapsedGlobal) % 1 + 1) % 1;
      const py = ((p.y + p.speedY * elapsedGlobal) % 1 + 1) % 1;
      const alpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(elapsedGlobal * 1.1 + p.phase));
      return { x: px * w, y: py * h, r: p.r, alpha };
    });

    ctx.lineWidth = 0.8;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 120 * 120) {
          const a = (1 - Math.sqrt(d2) / 120) * 0.1;
          ctx.strokeStyle = `rgba(148, 163, 184, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }

    ctx.fillStyle = pal.particle;
    for (const pt of pts) {
      ctx.globalAlpha = pt.alpha;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }, [mood, elapsedGlobal]);

  return <canvas ref={canvasRef} className="stage-canvas-layer" />;
};
