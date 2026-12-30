import React from 'react';
import { SceneProps } from '../types';
import { easeInOutCubic, easeOutCubic, lerp, range } from '../math';

/**
 * SAHNE 4 – KOMUT VE ÇIKTI (36s) — HERO SCENE
 * Shows real Input → Process → Output transformation:
 * 1. "Şehir çiz." -> vague gray silhouette
 * 2. Detailed prompt tokens light up -> city visibly transforms with neon towers,
 *    bright sky, parallax flying vehicles!
 * 3. "Metni yarıya indir." -> live text compression
 * 4. Privacy shield blocks personal data from entering prompt bar.
 */
export const Scene04PromptOutput: React.FC<SceneProps> = ({ elapsed }) => {
  const showCityPhase = elapsed < 18.4;
  const cityToText = easeInOutCubic(range(elapsed, 17.6, 18.6));
  const detailMorph = easeInOutCubic(range(elapsed, 7.6, 12.6));
  const weakTyped = 'Şehir çiz.'.slice(0, Math.floor(range(elapsed, 0.5, 2.2) * 10));

  // Text shortening phase
  const shorten = easeInOutCubic(range(elapsed, 20.5, 23.8));
  // Privacy alert phase
  const privacyIn = easeOutCubic(range(elapsed, 27.2, 28.4));
  const shieldBlock = easeOutCubic(range(elapsed, 29.2, 30.8));

  const towers = [
    { x: 42, w: 68, hA: 120, hB: 255 },
    { x: 120, w: 54, hA: 90, hB: 215 },
    { x: 186, w: 86, hA: 150, hB: 300 },
    { x: 282, w: 60, hA: 105, hB: 230 },
    { x: 356, w: 94, hA: 140, hB: 318 },
    { x: 462, w: 64, hA: 88, hB: 222 },
    { x: 540, w: 84, hA: 126, hB: 280 },
    { x: 636, w: 68, hA: 96, hB: 240 },
  ];

  return (
    <div style={{ position: 'relative', width: 1280, height: 720, overflow: 'hidden' }}>
      {/* PHASE 1 & 2: Visual Prompt Transformation */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 1 - cityToText,
          pointerEvents: 'none',
        }}
      >
        {/* Prompt Input Bar */}
        <div
          style={{
            position: 'absolute',
            top: 84,
            left: 88,
            right: 88,
            borderRadius: 18,
            padding: '16px 24px',
            background: 'rgba(8, 14, 30, 0.92)',
            border: `2px solid ${detailMorph < 0.2 ? 'rgba(148,163,184,0.35)' : '#22d3ee'}`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            boxShadow: detailMorph > 0.2 ? '0 0 32px rgba(34,211,238,0.2)' : 'none',
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 800, color: '#a78bfa', letterSpacing: '0.1em', flexShrink: 0 }}>
            GİRDİ (KOMUT)
          </span>
          <span style={{ color: 'rgba(148,163,184,0.4)' }}>|</span>

          {detailMorph < 0.08 ? (
            <span style={{ fontSize: 22, fontWeight: 700, color: '#e2e8f0' }}>
              “{weakTyped}”
              <span style={{ color: '#94a3b8' }}>▌</span>
            </span>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, fontSize: 19, fontWeight: 700 }}>
              <span style={{ padding: '4px 10px', borderRadius: 8, background: 'rgba(34,211,238,0.2)', color: '#67e8f9' }}>
                Gelecekteki şehri
              </span>
              <span style={{ padding: '4px 10px', borderRadius: 8, background: 'rgba(167,139,250,0.22)', color: '#ddd6fe', opacity: range(elapsed, 8.2, 9.2) }}>
                yüksek binalar ve uçan araçlarla
              </span>
              <span style={{ padding: '4px 10px', borderRadius: 8, background: 'rgba(244,114,182,0.22)', color: '#fbcfe8', opacity: range(elapsed, 9.5, 10.6) }}>
                parlak renklerde tasvir et.
              </span>
            </div>
          )}
        </div>

        {/* Chip legends indicating Konu / Ayrıntı / Biçim */}
        <div
          style={{
            position: 'absolute',
            top: 158,
            left: 112,
            display: 'flex',
            gap: 14,
            opacity: easeOutCubic(range(elapsed, 9.8, 11.4)),
          }}
        >
          <span style={{ fontSize: 12, color: '#67e8f9', fontWeight: 700 }}>● Konu</span>
          <span style={{ fontSize: 12, color: '#c4b5fd', fontWeight: 700 }}>● Ayrıntılar</span>
          <span style={{ fontSize: 12, color: '#f9a8d4', fontWeight: 700 }}>● Biçim & Renk</span>
        </div>

        {/* Output City Canvas */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            right: 88,
            top: 186,
            height: 392,
            borderRadius: 24,
            overflow: 'hidden',
            border: '1.5px solid rgba(148,163,184,0.28)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.55)',
          }}
        >
          <svg width="1104" height="392" viewBox="0 0 760 392" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="s4SkyGray" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
              <linearGradient id="s4SkyVivid" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="48%" stopColor="#7c3aed" />
                <stop offset="82%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
            </defs>

            {/* Sky morph */}
            <rect width="760" height="392" fill="url(#s4SkyGray)" />
            <rect width="760" height="392" fill="url(#s4SkyVivid)" opacity={detailMorph} />

            {/* Sun / moon glow */}
            <circle cx="585" cy="108" r={lerp(24, 58, detailMorph)} fill="#fde047" opacity={lerp(0.15, 0.85, detailMorph)} />

            {/* Horizon glow */}
            <ellipse cx="380" cy="392" rx="460" ry="110" fill="#22d3ee" opacity={detailMorph * 0.25} />

            {/* Buildings smoothly growing and lighting up */}
            {towers.map((t, idx) => {
              const h = lerp(t.hA, t.hB, detailMorph);
              const y = 392 - h;
              return (
                <g key={t.x}>
                  <rect
                    x={t.x}
                    y={y}
                    width={t.w}
                    height={h}
                    rx={detailMorph * 5}
                    fill={detailMorph < 0.3 ? '#1e293b' : idx % 2 === 0 ? '#0f172a' : '#172554'}
                    stroke={detailMorph > 0.25 ? (idx % 2 === 0 ? '#22d3ee' : '#a78bfa') : '#475569'}
                    strokeWidth={lerp(1, 1.8, detailMorph)}
                  />
                  {/* Lit windows appear as detail increases */}
                  {detailMorph > 0.22 &&
                    Array.from({ length: Math.floor(h / 26) }).map((_, r) => (
                      <g key={r} opacity={Math.min(1, (detailMorph - 0.22) * 1.4)}>
                        <rect
                          x={t.x + 10}
                          y={y + 14 + r * 24}
                          width={t.w - 20}
                          height="5"
                          rx="2"
                          fill={(r + idx) % 3 === 0 ? '#fde047' : '#38bdf8'}
                          opacity={(r + idx) % 4 === 0 ? 0.85 : 0.4}
                        />
                      </g>
                    ))}
                </g>
              );
            })}

            {/* Flying vehicles streaking across the sky */}
            {detailMorph > 0.35 &&
              [
                { y: 120, speed: 150, dir: 1, color: '#67e8f9', offset: 0 },
                { y: 168, speed: 190, dir: -1, color: '#f472b6', offset: 280 },
                { y: 92, speed: 125, dir: 1, color: '#fde047', offset: 510 },
                { y: 210, speed: 220, dir: -1, color: '#a78bfa', offset: 140 },
              ].map((car, i) => {
                const rawX = (elapsed * car.speed * car.dir + car.offset) % 900;
                const x = car.dir === 1 ? rawX - 70 : 830 - Math.abs(rawX);
                return (
                  <g key={i} opacity={(detailMorph - 0.35) / 0.65}>
                    <line
                      x1={x - car.dir * 52}
                      y1={car.y}
                      x2={x}
                      y2={car.y}
                      stroke={car.color}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                    <ellipse cx={x} cy={car.y} rx="12" ry="4.5" fill="#f8fafc" />
                  </g>
                );
              })}

            {/* Status badge inside canvas */}
            <g transform="translate(20, 20)">
              <rect
                width={detailMorph < 0.5 ? 210 : 244}
                height="34"
                rx="999"
                fill="rgba(5,8,20,0.78)"
                stroke={detailMorph < 0.5 ? '#94a3b8' : '#22d3ee'}
              />
              <text
                x={detailMorph < 0.5 ? 105 : 122}
                y="22"
                textAnchor="middle"
                fill={detailMorph < 0.5 ? '#cbd5e1' : '#67e8f9'}
                fontSize="12"
                fontWeight="700"
              >
                {detailMorph < 0.5 ? 'Çıktı: Belirsiz / Sade' : 'Çıktı: Ayrıntılı / Canlı'}
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* PHASE 3 & 4: Iterative Refinement ("Metni yarıya indir") + Privacy Shield */}
      {!showCityPhase && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: cityToText,
            pointerEvents: 'none',
          }}
        >
          {/* Text Refinement Card */}
          <div
            style={{
              position: 'absolute',
              left: 88,
              top: 102,
              width: 1104,
              borderRadius: 22,
              padding: 26,
              background: 'rgba(8, 15, 34, 0.9)',
              border: '1.5px solid rgba(167, 139, 250, 0.45)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: '#c4b5fd', letterSpacing: '0.06em' }}>
                İLK ÇIKTIYI YENİDEN DÜZENLEME
              </span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: 'rgba(139,92,246,0.22)',
                  border: '1px solid rgba(167,139,250,0.5)',
                  color: '#ede9fe',
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                Komut: “Metni yarıya indir.”
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 64px 1fr', alignItems: 'center', gap: 14 }}>
              {/* Before: 6 lines */}
              <div style={{ padding: 18, borderRadius: 14, background: 'rgba(15,23,42,0.85)', border: '1px solid rgba(148,163,184,0.2)' }}>
                <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700, marginBottom: 10 }}>
                  UZUN ÇIKTI (6 satır)
                </div>
                {['92%', '86%', '94%', '82%', '88%', '76%'].map((w, i) => (
                  <div
                    key={i}
                    style={{
                      height: 10,
                      width: w,
                      borderRadius: 5,
                      background: i >= 3 ? `rgba(148,163,184,${lerp(0.45, 0.14, shorten)})` : 'rgba(148,163,184,0.45)',
                      marginBottom: 10,
                    }}
                  />
                ))}
              </div>

              <div style={{ textAlign: 'center', fontSize: 28, color: '#22d3ee', fontWeight: 800 }}>→</div>

              {/* After: 3 clear lines */}
              <div
                style={{
                  padding: 18,
                  borderRadius: 14,
                  background: 'rgba(8,47,73,0.45)',
                  border: '1.5px solid rgba(34,211,238,0.5)',
                  opacity: 0.4 + 0.6 * shorten,
                }}
              >
                <div style={{ fontSize: 12, color: '#67e8f9', fontWeight: 700, marginBottom: 10 }}>
                  DÜZENLENMİŞ ÇIKTI (3 satır)
                </div>
                {[
                  'Yapay zekâ, verilerden örüntü bularak çalışır.',
                  'Açık komutlar daha doğru ve net sonuç verir.',
                  'Çıktıyı her zaman kontrol etmek gerekir.',
                ].map((line, i) => (
                  <div key={i} style={{ fontSize: 16, color: '#f8fafc', fontWeight: 500, marginBottom: 10 }}>
                    • {line}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Privacy Shield Warning */}
          <div
            style={{
              position: 'absolute',
              left: 88,
              right: 88,
              top: 392,
              borderRadius: 22,
              padding: '22px 28px',
              background: 'rgba(42, 12, 24, 0.88)',
              border: '2px solid rgba(244, 63, 94, 0.6)',
              opacity: privacyIn,
              transform: `translateY(${(1 - privacyIn) * 24}px)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fb7185', letterSpacing: '0.1em', marginBottom: 6 }}>
                GİZLİLİK KURALI
              </div>
              <div style={{ fontSize: 25, fontWeight: 800, color: '#f8fafc', marginBottom: 6 }}>
                Kişisel verilerini komutlara yazma!
              </div>
              <div style={{ fontSize: 15, color: '#fecdd3' }}>
                Ad-soyad, ev adresi, telefon numarası veya şifre paylaşılmamalıdır.
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
              {['Ev Adresi', 'Telefon', 'Şifre'].map((tag) => (
                <div
                  key={tag}
                  style={{
                    position: 'relative',
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: 'rgba(15,23,42,0.85)',
                    border: '1px solid rgba(251,113,133,0.55)',
                    color: '#fecdd3',
                    fontSize: 14,
                    fontWeight: 700,
                    opacity: lerp(1, 0.45, shieldBlock),
                  }}
                >
                  {tag}
                  {shieldBlock > 0.2 && (
                    <span
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fb7185',
                        fontSize: 28,
                        fontWeight: 900,
                      }}
                    >
                      ✕
                    </span>
                  )}
                </div>
              ))}
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  background: 'rgba(244,63,94,0.22)',
                  border: '2px solid #fb7185',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                }}
              >
                🛡️
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
