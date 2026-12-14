'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const SOCIAL_PILLARS = [
  {
    title: 'Oguş (Aile) ve Boy Yapısı',
    desc: 'Sosyal hayatın temeli olan aileye oguş, sülalelerin birleşmesiyle oluşan yapıya boy denir.',
    color: '#0369A1',
  },
  {
    title: 'Bozkır Ekonomisi ve Hayvancılık',
    desc: 'Coğrafi koşullar nedeniyle temel geçim kaynağı at ve koyun yetiştiriciliğine dayalı hayvancılıktır.',
    color: '#B45309',
  },
  {
    title: 'Demircilik ve Madencilik',
    desc: 'Maden işlemeciliğinde gelişen Türkler kılıç, mızrak ve ok ucu demek olan temren imal etmiştir.',
    color: '#047857',
  },
];

export const DocHistoryArtifactsScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const topEnter = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 100 } });
  const card1 = spring({ frame: Math.max(0, frame - 36), fps, config: { damping: 16, stiffness: 95 } });
  const card2 = spring({ frame: Math.max(0, frame - 56), fps, config: { damping: 16, stiffness: 95 } });
  const card3 = spring({ frame: Math.max(0, frame - 76), fps, config: { damping: 16, stiffness: 95 } });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={4}
      totalChapters={6}
      chapterLabel="SOSYAL HAYAT, KÜLTÜR VE TARİHÎ ESERLER"
      accentColor="#047857"
      theme="light"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor="#047857"
        theme="light"
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(160deg, #FAF9F6 0%, #F2EFE8 100%)',
          }}
        />

        {/* Balanced Zero-Dead-Space 2-Row Grid */}
        <div
          style={{
            position: 'absolute',
            inset: '88px 72px 42px 72px',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.18em', color: '#047857' }}>
                SB.6.3.1 · TOPLUMSAL YAPI, EKONOMİ VE SANAT MİRASI
              </div>
              <h2 style={{ margin: '4px 0 0', fontSize: 44, fontWeight: 900, color: '#0F172A' }}>
                {scene.overlays.titleText}
              </h2>
            </div>
            <span
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                background: '#FFFFFF',
                border: '1px solid #CBD5E1',
                fontSize: 13,
                fontWeight: 600,
                color: '#475569',
              }}
            >
              Temsilî Eğitim İllüstrasyonu · MEB 6. Sınıf Sosyal Bilgiler
            </span>
          </div>

          {/* Row 1: Social Life & Economy Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20,
              opacity: topEnter,
              transform: `translateY(${interpolate(topEnter, [0, 1], [18, 0])}px)`,
            }}
          >
            {SOCIAL_PILLARS.map((p) => (
              <div
                key={p.title}
                style={{
                  background: '#FFFFFF',
                  borderRadius: 16,
                  border: '1px solid #E2E8F0',
                  borderLeft: `6px solid ${p.color}`,
                  padding: '20px 24px',
                  boxShadow: '0 8px 20px rgba(15, 23, 42, 0.04)',
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 800, color: '#0F172A', marginBottom: 6 }}>{p.title}</div>
                <div style={{ fontSize: 17, lineHeight: 1.45, color: '#475569' }}>{p.desc}</div>
              </div>
            ))}
          </div>

          {/* Row 2: 3 Full-Height Museum Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, flex: '1 1 0' }}>
            {/* Card 1: Orhun Kitabeleri */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 22,
                border: '1px solid #CBD5E1',
                borderTop: '6px solid #0369A1',
                padding: 26,
                boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: card1,
                transform: `translateY(${interpolate(card1, [0, 1], [24, 0])}px)`,
              }}
            >
              <div
                style={{
                  height: 290,
                  borderRadius: 16,
                  background: '#F0F9FF',
                  border: '1px solid #BAE6FD',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="200" height="260" viewBox="0 0 240 310">
                  <rect x="44" y="268" width="152" height="24" rx="6" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
                  <path d="M 74 268 L 80 42 Q 120 14 160 42 L 166 268 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
                  {[98, 114, 130, 146].map((x, col) => (
                    <g key={x} stroke="#0369A1" strokeWidth="2.4">
                      {[0, 1, 2, 3, 4, 5, 6].map((row) => (
                        <path key={row} d={`M ${x} ${64 + row * 26} l ${(col + row) % 2 === 0 ? 6 : -6} 10 l 0 8`} fill="none" />
                      ))}
                    </g>
                  ))}
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#0369A1' }}>II. GÖKTÜRK DEVLETİ</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#0F172A', marginTop: 4 }}>Orhun Kitabeleri</div>
                <p style={{ margin: '8px 0 0', fontSize: 18, lineHeight: 1.48, color: '#334155' }}>
                  Türk tarihinin bilinen <strong style={{ color: '#0F172A' }}>ilk yazılı belgeleridir</strong>. Devlet yönetimi ve toplumsal birlik öğütlerini içerir.
                </p>
              </div>
            </div>

            {/* Card 2: Balbal Taşları */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 22,
                border: '1px solid #CBD5E1',
                borderTop: '6px solid #B45309',
                padding: 26,
                boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: card2,
                transform: `translateY(${interpolate(card2, [0, 1], [24, 0])}px)`,
              }}
            >
              <div
                style={{
                  height: 290,
                  borderRadius: 16,
                  background: '#FFFBEB',
                  border: '1px solid #FDE68A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="230" height="250" viewBox="0 0 260 300">
                  {[
                    { x: 52, s: 0.78, o: 0.75 },
                    { x: 130, s: 1.0, o: 1 },
                    { x: 208, s: 0.82, o: 0.8 },
                  ].map((b, i) => (
                    <g key={i} transform={`translate(${b.x}, 270) scale(${b.s})`} opacity={b.o}>
                      <path d="M -28 0 L -24 -138 Q 0 -170 24 -138 L 28 0 Z" fill="#E7E5E4" stroke="#B45309" strokeWidth="2.4" />
                      <circle cx="0" cy="-126" r="18" fill="none" stroke="#92400E" strokeWidth="2" />
                      <path d="M -16 -86 Q 0 -74 16 -86" fill="none" stroke="#92400E" strokeWidth="2" />
                      <line x1="-18" y1="-54" x2="18" y2="-54" stroke="#78716C" strokeWidth="1.8" />
                    </g>
                  ))}
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#B45309' }}>HEYKEL SANATI MİRASI</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#0F172A', marginTop: 4 }}>Balbal Taşları</div>
                <p style={{ margin: '8px 0 0', fontSize: 18, lineHeight: 1.48, color: '#334155' }}>
                  Ölen savaşçının mezar başına dikilen taşlardır. Türk <strong style={{ color: '#0F172A' }}>heykel sanatının en eski örneklerini</strong> oluşturur.
                </p>
              </div>
            </div>

            {/* Card 3: Bezeklik Mağarası */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 22,
                border: '1px solid #CBD5E1',
                borderTop: '6px solid #047857',
                padding: 26,
                boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: card3,
                transform: `translateY(${interpolate(card3, [0, 1], [24, 0])}px)`,
              }}
            >
              <div
                style={{
                  height: 290,
                  borderRadius: 16,
                  background: '#ECFDF5',
                  border: '1px solid #A7F3D0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="230" height="250" viewBox="0 0 260 300">
                  <path d="M 34 272 L 34 112 Q 130 20 226 112 L 226 272 Z" fill="#F1F5F9" stroke="#047857" strokeWidth="2.8" />
                  <path d="M 56 254 L 56 122 Q 130 48 204 122 L 204 254 Z" fill="#D1FAE5" stroke="#B45309" strokeWidth="2" />
                  <circle cx="130" cy="130" r="34" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.2" />
                  <polygon points="130,104 148,130 130,156 112,130" fill="none" stroke="#047857" strokeWidth="2.2" />
                  <path d="M 80 225 Q 130 190 180 225" fill="none" stroke="#0369A1" strokeWidth="2.4" />
                  <line x1="76" y1="240" x2="184" y2="240" stroke="#B45309" strokeWidth="2.2" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#047857' }}>UYGURLAR · YERLEŞİK MİMARİ</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: '#0F172A', marginTop: 4 }}>Bezeklik Mağarası</div>
                <p style={{ margin: '8px 0 0', fontSize: 18, lineHeight: 1.48, color: '#334155' }}>
                  Yerleşik hayata geçen Uygurlarda tapınak mimarisi gelişmiş; <strong style={{ color: '#0F172A' }}>minyatür sanatının ilk örnekleri</strong> burada ortaya çıkmıştır.
                </p>
              </div>
            </div>
          </div>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
