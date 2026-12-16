'use client';
import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

export const DocFreewareSharewareScene: React.FC<{
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}> = ({ scene, chapterIndex = 4, totalChapters = 6 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 95 } });
  const rightEnter = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 18, stiffness: 95 } });
  const dividerHeight = interpolate(frame, [10, 46], [0, 720], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Animated 15-day countdown gauge for Shareware (frames 90 -> 260)
  const trialProgress = interpolate(frame, [90, 260], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const daysLeft = Math.ceil(trialProgress * 15);
  const expired = daysLeft === 0;
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - trialProgress);

  const footerOpacity = interpolate(frame, [220, 260], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="FREEWARE VE SHAREWARE"
      accentColor="#22D3EE"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'cinema-wipe'}
        accentColor="#22D3EE"
      >
        {/* Split atmospheric background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(6, 40, 58, 0.85) 0%, #050C1C 49.8%, #0C1222 50.2%, rgba(45, 29, 10, 0.45) 100%)',
          }}
        />

        {/* Center illuminated vertical divider */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 155,
            width: 2,
            height: dividerHeight,
            transform: 'translateX(-50%)',
            background: 'linear-gradient(180deg, transparent, #22D3EE 25%, #F59E0B 75%, transparent)',
            boxShadow: '0 0 24px rgba(34, 211, 238, 0.45)',
          }}
        />

        {/* LEFT PANEL: FREEWARE */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 155,
            width: 810,
            height: 720,
            borderRadius: 28,
            background: 'rgba(8, 18, 36, 0.82)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            boxShadow: '0 34px 80px rgba(0, 0, 0, 0.55)',
            padding: '44px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: leftEnter,
            transform: `translateX(${interpolate(leftEnter, [0, 1], [-48, 0])}px)`,
          }}
        >
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.22em', color: '#10B981' }}>
              SÜRESİZ ÜCRETSİZ MODEL
            </div>
            <h2 style={{ margin: '10px 0 0', fontSize: 52, fontWeight: 900, color: '#FFFFFF' }}>
              FREEWARE
            </h2>
            <div style={{ fontSize: 20, color: '#94A3B8', marginTop: 6 }}>Ücretsiz Yazılım</div>
          </div>

          {/* Visual focal metric */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              padding: '28px 32px',
              borderRadius: 22,
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
            }}
          >
            <div
              style={{
                width: 148,
                height: 148,
                borderRadius: '50%',
                border: '6px solid #10B981',
                background: 'rgba(6, 20, 32, 0.85)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 32px rgba(16, 185, 129, 0.25)',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: 44, fontWeight: 900, color: '#10B981', lineHeight: 1 }}>0 ₺</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#A7F3D0', marginTop: 4 }}>SINIRSIZ</span>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#FFFFFF' }}>Tamamen Ücretsiz</div>
              <div style={{ fontSize: 19, color: '#CBD5E1', marginTop: 8, lineHeight: 1.45 }}>
                Kullanım süresi kısıtlaması yoktur. Ancak kaynak kodları genellikle kapalıdır.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ fontSize: 21, color: '#E2E8F0', display: 'flex', gap: 12 }}>
              <span style={{ color: '#10B981', fontWeight: 900 }}>✓</span> Ücret ödemeden yasal kullanım
            </div>
            <div style={{ fontSize: 21, color: '#E2E8F0', display: 'flex', gap: 12 }}>
              <span style={{ color: '#10B981', fontWeight: 900 }}>✓</span> Süre sınırı bulunmaz
            </div>
            <div style={{ fontSize: 21, color: '#FDE68A', display: 'flex', gap: 12 }}>
              <span style={{ color: '#F59E0B', fontWeight: 900 }}>•</span> Kaynak kodları kapalı (değiştirilemez)
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: SHAREWARE */}
        <div
          style={{
            position: 'absolute',
            right: 88,
            top: 155,
            width: 810,
            height: 720,
            borderRadius: 28,
            background: 'rgba(14, 18, 34, 0.84)',
            border: expired
              ? '1.5px solid rgba(244, 63, 94, 0.65)'
              : '1px solid rgba(245, 158, 11, 0.4)',
            boxShadow: '0 34px 80px rgba(0, 0, 0, 0.55)',
            padding: '44px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: rightEnter,
            transform: `translateX(${interpolate(rightEnter, [0, 1], [48, 0])}px)`,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: '0.22em',
                color: expired ? '#FB7185' : '#F59E0B',
              }}
            >
              SÜRELİ DENEME MODELİ
            </div>
            <h2 style={{ margin: '10px 0 0', fontSize: 52, fontWeight: 900, color: '#FFFFFF' }}>
              SHAREWARE
            </h2>
            <div style={{ fontSize: 20, color: '#94A3B8', marginTop: 6 }}>Deneme Sürümü Yazılım</div>
          </div>

          {/* Animated Circular Countdown Gauge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              padding: '22px 32px',
              borderRadius: 22,
              background: expired ? 'rgba(244, 63, 94, 0.12)' : 'rgba(245, 158, 11, 0.1)',
              border: expired
                ? '1px solid rgba(244, 63, 94, 0.45)'
                : '1px solid rgba(245, 158, 11, 0.35)',
            }}
          >
            <svg width="188" height="188" viewBox="0 0 200 200" style={{ flexShrink: 0 }}>
              <circle cx="100" cy="100" r={radius} fill="none" stroke="rgba(148,163,184,0.2)" strokeWidth="12" />
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke={expired ? '#F43F5E' : '#F59E0B'}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 100 100)"
              />
              <text
                x="100"
                y="98"
                textAnchor="middle"
                fill={expired ? '#FB7185' : '#FFFFFF'}
                fontSize="48"
                fontWeight="900"
              >
                {daysLeft}
              </text>
              <text x="100" y="128" textAnchor="middle" fill="#94A3B8" fontSize="16" fontWeight="700">
                {expired ? 'SÜRE DOLDU' : 'GÜN KALDI'}
              </text>
            </svg>

            <div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: expired ? '#FB7185' : '#FFFFFF',
                }}
              >
                {expired ? 'Lisans Satın Alınmalı' : '15 Günlük Deneme'}
              </div>
              <div style={{ fontSize: 19, color: '#CBD5E1', marginTop: 8, lineHeight: 1.45 }}>
                {expired
                  ? 'Deneme süresi sona erdi. Devam etmek için ücretli lisans gerekir.'
                  : 'Satın almadan önce belirli süre veya kısıtlı özelliklerle test edilir.'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ fontSize: 21, color: '#E2E8F0', display: 'flex', gap: 12 }}>
              <span style={{ color: '#F59E0B', fontWeight: 900 }}>•</span> Belirli süre ücretsiz test imkânı
            </div>
            <div style={{ fontSize: 21, color: '#E2E8F0', display: 'flex', gap: 12 }}>
              <span style={{ color: '#F59E0B', fontWeight: 900 }}>•</span> Bazı gelişmiş özellikler kısıtlı olabilir
            </div>
            <div style={{ fontSize: 21, color: '#22D3EE', display: 'flex', gap: 12, fontWeight: 700 }}>
              <span>→</span> Süre bitiminde ücretli lisans gerekir
            </div>
          </div>
        </div>

        {/* Bottom Comparison Strip */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            right: 88,
            bottom: 58,
            height: 76,
            borderRadius: 16,
            background: 'rgba(10, 22, 46, 0.88)',
            border: '1px solid rgba(34, 211, 238, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
            opacity: footerOpacity,
          }}
        >
          <span style={{ fontSize: 20, fontWeight: 700, color: '#10B981' }}>FREEWARE = Süresiz Ücretsiz</span>
          <span style={{ width: 2, height: 26, background: 'rgba(148,163,184,0.35)' }} />
          <span style={{ fontSize: 20, fontWeight: 700, color: '#F59E0B' }}>SHAREWARE = Deneme Süreli</span>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
