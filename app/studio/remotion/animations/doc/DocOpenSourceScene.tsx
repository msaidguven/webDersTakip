'use client';
import React from 'react';
import { Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const CODE_LINES = [
  { num: '01', text: '// Açık Kaynak Lisansı (GPL / MIT)', color: '#64748B' },
  { num: '02', text: 'export function yazilimCekirdegi() {', color: '#22D3EE' },
  { num: '03', text: '  const kodErisimi = "HERKESE_AÇIK";', color: '#10B981' },
  { num: '04', text: '  const hataDuzeltme = topluluk.gelistir();', color: '#E2E8F0' },
  { num: '05', text: '  const yeniOzellik = ozgurceDegistir();', color: '#38BDF8' },
  { num: '06', text: '  return ucretsizPaylas(kodErisimi);', color: '#34D399' },
  { num: '07', text: '}', color: '#22D3EE' },
];

const RIGHTS = [
  {
    num: '01',
    title: 'İnceleme Hakkı',
    desc: 'Kaynak kodları şeffaftır; herkes nasıl çalıştığını görebilir.',
    color: '#22D3EE',
    delay: 90,
  },
  {
    num: '02',
    title: 'Değiştirme Hakkı',
    desc: 'Hatalar düzeltilebilir ve yeni özellikler eklenebilir.',
    color: '#10B981',
    delay: 145,
  },
  {
    num: '03',
    title: 'Paylaşma Hakkı',
    desc: 'Geliştirilen sürümler toplulukla özgürce paylaşılır. (Örn: Linux)',
    color: '#38BDF8',
    delay: 200,
  },
];

export const DocOpenSourceScene: React.FC<{
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}> = ({ scene, chapterIndex = 3, totalChapters = 6 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const meshAsset =
    scene.assets?.find((a) => a.role === 'backdrop')?.src ||
    '/studio/assets/lisans-turleri/scene3-opensource-mesh.jpg';

  // Morphing curtain: frosted closed-source shutter lifts away in first 40 frames
  const shutterLift = interpolate(frame, [6, 48], [0, -100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const shutterOpacity = interpolate(frame, [26, 52], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Active highlighted line cycles smoothly through key lines
  const highlightIndex = Math.floor(
    interpolate(frame, [50, 260], [1, 5.9], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const editorEnter = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 18, stiffness: 90 } });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="AÇIK KAYNAK"
      accentColor="#10B981"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'cinema-wipe'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor="#10B981"
      >
        {/* Layer 1: Photorealistic 3D Open-Source Glass Mesh */}
        <Img
          src={meshAsset}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.75) contrast(1.06)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(4,10,24,0.92) 0%, rgba(4,10,24,0.72) 55%, rgba(4,10,24,0.45) 100%)',
          }}
        />

        {/* Header */}
        <div style={{ position: 'absolute', top: 120, left: 88 }}>
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: '0.24em',
              color: '#10B981',
              marginBottom: 8,
            }}
          >
            ŞEFFAF VE ÖZGÜR YAZILIM EKOSİSTEMİ
          </div>
          <h2 style={{ margin: 0, fontSize: 54, fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
            {scene.overlays.titleText}
          </h2>
        </div>

        {/* Left: Layered Transparent Code Editor */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 260,
            width: 1020,
            height: 640,
            borderRadius: 24,
            background: 'rgba(6, 13, 28, 0.86)',
            border: '1px solid rgba(16, 185, 129, 0.36)',
            boxShadow: '0 36px 90px rgba(0, 0, 0, 0.65), 0 0 40px rgba(16, 185, 129, 0.08)',
            backdropFilter: 'blur(16px)',
            overflow: 'hidden',
            opacity: editorEnter,
            transform: `perspective(1200px) rotateY(3deg)`,
          }}
        >
          {/* Editor tab header */}
          <div
            style={{
              height: 54,
              padding: '0 24px',
              background: 'rgba(10, 20, 40, 0.92)',
              borderBottom: '1px solid rgba(16, 185, 129, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981' }} />
              <span
                style={{
                  fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                  fontSize: 16,
                  color: '#E2E8F0',
                  fontWeight: 600,
                }}
              >
                open_source_core.ts
              </span>
            </div>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: '#10B981',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                padding: '4px 12px',
                borderRadius: 999,
              }}
            >
              PUBLIC REPOSITORY · OPEN
            </span>
          </div>

          {/* Code lines */}
          <div style={{ padding: '38px 34px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {CODE_LINES.map((line, idx) => {
              const lineReveal = interpolate(frame, [26 + idx * 14, 44 + idx * 14], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const isHighlighted = idx === highlightIndex;
              return (
                <div
                  key={line.num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 24,
                    padding: '10px 18px',
                    borderRadius: 12,
                    background: isHighlighted ? 'rgba(16, 185, 129, 0.16)' : 'transparent',
                    borderLeft: isHighlighted ? '4px solid #10B981' : '4px solid transparent',
                    opacity: lineReveal,
                    transform: `translateX(${interpolate(lineReveal, [0, 1], [-18, 0])}px)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                      fontSize: 20,
                      color: '#475569',
                      width: 34,
                    }}
                  >
                    {line.num}
                  </span>
                  <span
                    style={{
                      fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                      fontSize: 26,
                      fontWeight: isHighlighted ? 700 : 500,
                      color: line.color,
                    }}
                  >
                    {line.text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Frosted closed-source curtain lifting away to reveal open code */}
          {shutterOpacity > 0.01 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(15, 23, 42, 0.92)',
                backdropFilter: 'blur(16px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `translateY(${shutterLift}%)`,
                opacity: shutterOpacity,
              }}
            >
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  letterSpacing: '0.2em',
                  color: '#F59E0B',
                }}
              >
                KAYNAK KODU AÇILIYOR...
              </div>
            </div>
          )}
        </div>

        {/* Right: 3 Open Source Rights (Inspect / Modify / Share) */}
        <div
          style={{
            position: 'absolute',
            right: 88,
            top: 260,
            width: 660,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {RIGHTS.map((r) => {
            const p = spring({ frame: Math.max(0, frame - r.delay), fps, config: { damping: 16, stiffness: 100 } });
            return (
              <div
                key={r.num}
                style={{
                  padding: '28px 30px',
                  borderRadius: 20,
                  background: 'rgba(9, 18, 36, 0.84)',
                  border: `1px solid ${r.color}48`,
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
                  backdropFilter: 'blur(14px)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 22,
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [48, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    background: `${r.color}1C`,
                    border: `1.5px solid ${r.color}70`,
                    color: r.color,
                    fontSize: 22,
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {r.num}
                </div>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>
                    {r.title}
                  </div>
                  <div style={{ fontSize: 19, lineHeight: 1.45, color: '#CBD5E1' }}>{r.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
