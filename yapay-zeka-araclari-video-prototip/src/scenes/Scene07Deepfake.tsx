import React from 'react';
import { SceneProps } from '../types';
import { easeInOutCubic, easeOutCubic, lerp, range } from '../math';

/**
 * SAHNE 7 – DEEPFAKE VE MANİPÜLASYON (30s)
 * Distinct investigative forensic tone (dark slate + crimson/cyan scanner).
 * Uses a purely synthetic geometric avatar (zero real persons targeted).
 * Demonstrates lip-sync mismatch, lighting/edge artifacts, and calm safety steps.
 */
export const Scene07Deepfake: React.FC<SceneProps> = ({ elapsed }) => {
  const scanY = (elapsed * 78) % 270;
  const meshMorph = easeInOutCubic(range(elapsed, 3.0, 7.0));
  const cuesReveal = easeOutCubic(range(elapsed, 8.2, 10.2));
  const actionReveal = easeOutCubic(range(elapsed, 22.4, 24.4));

  // Voice wave offset shows lip/sound desync on the manipulated side
  const realMouthOpen = 4 + Math.abs(Math.sin(elapsed * 6.2)) * 9;
  const fakeMouthOpen = 4 + Math.abs(Math.sin(elapsed * 6.2 + 2.1)) * 9;

  return (
    <div style={{ position: 'relative', width: 1280, height: 720, overflow: 'hidden' }}>
      {/* Investigative Header */}
      <div style={{ position: 'absolute', top: 76, left: 0, right: 0, textAlign: 'center' }}>
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.16em', color: '#fb7185' }}>
          DİKKAT · DİJİTAL MANİPÜLASYON
        </div>
        <div style={{ fontSize: 32, fontWeight: 800, color: '#f8fafc', marginTop: 4 }}>
          <span style={{ color: '#fb7185' }}>Deepfake</span> Nedir? Nasıl Fark Edilir?
        </div>
      </div>

      {/* Split Comparison: Gerçek (Real) vs Yapay Değiştirilmiş (Synthetic) */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          right: 88,
          top: 158,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
        }}
      >
        {/* LEFT: Original Reference Avatar */}
        <div
          style={{
            borderRadius: 22,
            padding: 20,
            background: 'rgba(10, 20, 32, 0.9)',
            border: '1.5px solid rgba(56, 189, 248, 0.45)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: '#38bdf8', letterSpacing: '0.08em' }}>
              REFERANS GÖRÜNTÜ (TEMSİLÎ)
            </span>
            <span style={{ fontSize: 12, padding: '3px 10px', borderRadius: 999, background: 'rgba(56,189,248,0.16)', color: '#7dd3fc' }}>
              Doğal Akış
            </span>
          </div>

          <svg width="100%" height="232" viewBox="0 0 480 232" style={{ borderRadius: 14, background: '#07101f' }}>
            {/* Head */}
            <circle cx="170" cy="112" r="68" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="146" cy="98" r="7" fill="#e2e8f0" />
            <circle cx="194" cy="98" r="7" fill="#e2e8f0" />
            {/* Natural mouth synced with wave */}
            <ellipse cx="170" cy="138" rx="18" ry={realMouthOpen * 0.8} fill="#0f172a" stroke="#7dd3fc" strokeWidth="2" />
            {/* Audio waveform on right */}
            <text x="275" y="68" fill="#7dd3fc" fontSize="11" fontWeight="700">SES &amp; DUDAK SENKRON</text>
            {Array.from({ length: 16 }).map((_, i) => {
              const h = 8 + 26 * Math.abs(Math.sin(elapsed * 6.2 + i * 0.45));
              return <rect key={i} x={275 + i * 11} y={115 - h / 2} width="6" height={h} rx="3" fill="#38bdf8" />;
            })}
            <text x="275" y="168" fill="#6ee7b7" fontSize="13" fontWeight="700">● Hareket ve ses uyumlu</text>
          </svg>
        </div>

        {/* RIGHT: Deepfake Manipulated Avatar with Mesh Scanner */}
        <div
          style={{
            borderRadius: 22,
            padding: 20,
            background: 'rgba(28, 10, 18, 0.9)',
            border: '1.5px solid rgba(244, 63, 94, 0.6)',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: '#fb7185', letterSpacing: '0.08em' }}>
              YAPAY DEĞİŞTİRİLMİŞ (DEEPFAKE)
            </span>
            <span style={{ fontSize: 12, padding: '3px 10px', borderRadius: 999, background: 'rgba(244,63,94,0.22)', color: '#fda4af' }}>
              Sentetik Klon
            </span>
          </div>

          <svg width="100%" height="232" viewBox="0 0 480 232" style={{ borderRadius: 14, background: '#14080e' }}>
            {/* Blurred edge halo warning */}
            <circle cx="170" cy="112" r="73" fill="none" stroke="#f43f5e" strokeWidth="3" strokeDasharray="6 6" opacity={0.45 + meshMorph * 0.4} />
            {/* Head */}
            <circle cx="170" cy="112" r="68" fill="#2a1622" stroke="#fb7185" strokeWidth="2" />
            {/* Face mapping triangulation mesh */}
            <g stroke="#fb7185" strokeWidth="0.8" opacity={lerp(0.15, 0.72, meshMorph)}>
              <line x1="170" y1="50" x2="128" y2="96" />
              <line x1="170" y1="50" x2="212" y2="96" />
              <line x1="128" y1="96" x2="170" y2="118" />
              <line x1="212" y1="96" x2="170" y2="118" />
              <line x1="170" y1="118" x2="146" y2="150" />
              <line x1="170" y1="118" x2="194" y2="150" />
              <line x1="128" y1="96" x2="212" y2="96" />
            </g>
            {/* Unmatched eye highlight */}
            <circle cx="146" cy="98" r="7" fill="#fda4af" />
            <circle cx="194" cy="98" r="7" fill="#fde047" />
            {/* Out-of-sync mouth */}
            <ellipse cx="170" cy="138" rx="18" ry={fakeMouthOpen * 0.8} fill="#0f172a" stroke="#fb7185" strokeWidth="2" />
            {/* Horizontal scan laser */}
            <line x1="0" y1={scanY % 232} x2="480" y2={scanY % 232} stroke="#fb7185" strokeWidth="2" opacity="0.65" />

            {/* Desynced audio wave */}
            <text x="275" y="68" fill="#fda4af" fontSize="11" fontWeight="700">SES TAKLİDİ &amp; KAYMA</text>
            {Array.from({ length: 16 }).map((_, i) => {
              const h = 8 + 26 * Math.abs(Math.sin(elapsed * 6.2 + i * 0.45 + 1.8));
              return <rect key={i} x={275 + i * 11} y={115 - h / 2} width="6" height={h} rx="3" fill="#f43f5e" />;
            })}
            <text x="275" y="168" fill="#fda4af" fontSize="13" fontWeight="700">⚠ Dudak-ses gecikmesi!</text>
          </svg>
        </div>
      </div>

      {/* Clue pills */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          right: 88,
          top: 472,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          opacity: cuesReveal,
          transform: `translateY(${(1 - cuesReveal) * 14}px)`,
        }}
      >
        {[
          { title: 'Dudak – Ses Uyumsuzluğu', desc: 'Konuşma ve ağız hareketi senkron olmayabilir.' },
          { title: 'Işık & Göz Kırpma', desc: 'Yüzde yapay parlama veya donuk bakış görülebilir.' },
          { title: 'Kenar Bulanıklığı', desc: 'Yüz ve saç sınırlarında titreme fark edilebilir.' },
        ].map((c) => (
          <div key={c.title} className="glass-panel" style={{ borderRadius: 14, padding: '12px 16px', borderColor: 'rgba(244,63,94,0.34)' }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fda4af', marginBottom: 4 }}>🔎 {c.title}</div>
            <div style={{ fontSize: 12, color: '#cbd5e1', lineHeight: 1.35 }}>{c.desc}</div>
          </div>
        ))}
      </div>

      {/* Calm Action Rule */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          right: 88,
          top: 560,
          opacity: actionReveal,
          transform: `translateY(${(1 - actionReveal) * 14}px)`,
        }}
      >
        <div
          style={{
            borderRadius: 999,
            padding: '10px 26px',
            background: 'rgba(6, 20, 32, 0.92)',
            border: '1.5px solid rgba(56, 189, 248, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            fontSize: 16,
            fontWeight: 700,
            color: '#f8fafc',
          }}
        >
          <span>Şüpheli içerikte:</span>
          <span style={{ color: '#fb7185' }}>1. Paylaşma</span>
          <span style={{ color: '#fbbf24' }}>2. Doğrula</span>
          <span style={{ color: '#34d399' }}>3. Bir Yetişkine Bildir</span>
        </div>
      </div>
    </div>
  );
};
