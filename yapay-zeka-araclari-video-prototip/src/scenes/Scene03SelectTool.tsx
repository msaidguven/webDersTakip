import React from 'react';
import { SceneProps } from '../types';
import { easeInOutCubic, easeOutCubic, lerp, range } from '../math';

/**
 * SAHNE 3 – İHTİYACA UYGUN ARACI SEÇME (34s)
 * Act 1 (0–13.8s): School board on "Çevre Kirliliği" splitting into TWO distinct
 *                  creative pipelines (Text generation vs. Visual generation).
 * Act 2 (13.8–24.2s): 6 dynamic micro-processes acting out what each tool DOES
 *                     (no static icon grid).
 * Act 3 (24.2–34s): Animated evaluation meters for 6 selection criteria.
 */
export const Scene03SelectTool: React.FC<SceneProps> = ({ elapsed }) => {
  const act1Out = easeInOutCubic(range(elapsed, 13.0, 14.2));
  const act2In = easeOutCubic(range(elapsed, 13.8, 15.0));
  const act2Out = easeInOutCubic(range(elapsed, 23.0, 24.2));
  const act3In = easeOutCubic(range(elapsed, 23.8, 25.2));

  // Pipeline A: Text lines appearing
  const textLines = [
    '• Plastik atıklar doğada yüzlerce yıl kalır.',
    '• Geri dönüşüm doğal kaynakları korur.',
    '• Enerji tasarrufu karbon izini azaltır.',
  ];

  // Pipeline B: Poster progress (sketch -> color -> finished)
  const posterColor = easeInOutCubic(range(elapsed, 6.2, 11.2));

  // Act 3 criteria bars
  const criteria = [
    { label: 'Kullanım Kolaylığı', val: 0.9, color: '#38bdf8', desc: 'Arayüz sade ve anlaşılır mı?' },
    { label: 'Hız', val: 0.78, color: '#22d3ee', desc: 'Görevi makul sürede tamamlıyor mu?' },
    { label: 'Doğruluk', val: 0.94, color: '#10b981', desc: 'Bilgiler güvenilir ve tutarlı mı?' },
    { label: 'Desteklenen Dil', val: 0.85, color: '#a78bfa', desc: 'Türkçe desteği yeterli mi?' },
    { label: 'Yaş Sınırı', val: 0.88, color: '#f59e0b', desc: 'Öğrenci yaşına uygun mu?' },
    { label: 'Veri Gizliliği', val: 0.96, color: '#f43f5e', desc: 'Kişisel bilgileri koruyor mu?' },
  ];

  return (
    <div style={{ position: 'relative', width: 1280, height: 720, overflow: 'hidden' }}>
      {/* ACT 1: School Board Project — Dual Pipelines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 1 - act1Out,
          transform: `scale(${lerp(1, 0.95, act1Out)})`,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 84,
            left: 0,
            right: 0,
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', color: '#34d399' }}>
            GÖREV: OKUL PANOSU
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#f8fafc', marginTop: 4 }}>
            Çevre Kirliliği için <span style={{ color: '#38bdf8' }}>İki Farklı İhtiyaç</span>
          </div>
        </div>

        {/* Left Pipeline: Text Generation */}
        <div
          style={{
            position: 'absolute',
            left: 84,
            top: 192,
            width: 520,
            height: 365,
            borderRadius: 22,
            background: 'rgba(8, 17, 36, 0.88)',
            border: '1.5px solid rgba(56, 189, 248, 0.5)',
            padding: 28,
            boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: '#38bdf8', letterSpacing: '0.06em' }}>
              1 · METİN ÜRETİM SÜRECİ
            </span>
            <span style={{ fontSize: 12, padding: '4px 10px', borderRadius: 999, background: 'rgba(56,189,248,0.18)', color: '#7dd3fc' }}>
              Bilgilendirici Metin
            </span>
          </div>
          {/* Keyword chips feeding in */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            {['çevre', 'geri dönüşüm', 'kısa & anlaşılır'].map((k, i) => {
              const show = easeOutCubic(range(elapsed, 1.4 + i * 0.4, 2.2 + i * 0.4));
              return (
                <span
                  key={k}
                  style={{
                    opacity: show,
                    transform: `translateY(${(1 - show) * 10}px)`,
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: 'rgba(30,41,59,0.9)',
                    border: '1px solid rgba(56,189,248,0.4)',
                    color: '#e0f2fe',
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  + {k}
                </span>
              );
            })}
          </div>
          {/* Animated output lines */}
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.85)',
              borderRadius: 14,
              padding: 20,
              border: '1px solid rgba(148,163,184,0.2)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {textLines.map((line, i) => {
              const p = range(elapsed, 4.0 + i * 1.3, 5.2 + i * 1.3);
              const chars = Math.floor(p * line.length);
              return (
                <div key={i} style={{ fontSize: 17, color: '#f1f5f9', fontWeight: 500, minHeight: 24 }}>
                  {line.slice(0, chars)}
                  {p > 0 && p < 1 && <span style={{ color: '#38bdf8' }}>▌</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Pipeline: Visual Poster Generation */}
        <div
          style={{
            position: 'absolute',
            right: 84,
            top: 192,
            width: 520,
            height: 365,
            borderRadius: 22,
            background: 'rgba(8, 17, 36, 0.88)',
            border: '1.5px solid rgba(16, 185, 129, 0.52)',
            padding: 28,
            boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: '#34d399', letterSpacing: '0.06em' }}>
              2 · GÖRSEL ÜRETİM SÜRECİ
            </span>
            <span style={{ fontSize: 12, padding: '4px 10px', borderRadius: 999, background: 'rgba(16,185,129,0.18)', color: '#6ee7b7' }}>
              Dikkat Çekici Afiş
            </span>
          </div>

          <svg width="464" height="270" style={{ borderRadius: 16, overflow: 'hidden', background: '#0f172a' }}>
            <defs>
              <linearGradient id="s3Sky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#bbf7d0" />
              </linearGradient>
              <clipPath id="s3ColorReveal">
                <rect x="0" y={270 * (1 - posterColor)} width="464" height={270 * posterColor} />
              </clipPath>
            </defs>
            {/* Wireframe blueprint layer */}
            <g stroke="rgba(52,211,153,0.45)" strokeWidth="1.5" fill="none" strokeDasharray="5 5">
              <circle cx="232" cy="128" r="82" />
              <path d="M 100 225 Q 232 165 364 225" />
              <rect x="30" y="28" width="404" height="214" rx="12" />
            </g>
            {/* Full-color poster emerging from bottom */}
            <g clipPath="url(#s3ColorReveal)">
              <rect width="464" height="270" fill="url(#s3Sky)" />
              <circle cx="385" cy="54" r="24" fill="#fde047" />
              {/* Clean Earth globe */}
              <circle cx="232" cy="126" r="78" fill="#0284c7" />
              <path d="M 192 92 Q 222 72 252 98 Q 268 122 246 146 Q 214 162 190 132 Z" fill="#16a34a" />
              <path d="M 268 118 Q 290 112 296 138 Q 282 158 265 148 Z" fill="#22c55e" />
              {/* Orbiting leaf / recycle pulse */}
              <g transform={`rotate(${elapsed * 28} 232 126)`}>
                <circle cx="232" cy="36" r="10" fill="#4ade80" stroke="#ffffff" strokeWidth="2" />
              </g>
              {/* Hills */}
              <path d="M 0 230 Q 130 185 260 222 Q 360 245 464 205 L 464 270 L 0 270 Z" fill="#15803d" />
              <text x="232" y="252" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" letterSpacing="1.5">
                TEMİZ GELECEK, BİZİM ELİMİZDE
              </text>
            </g>
            {/* Scanner line rising */}
            {posterColor > 0.02 && posterColor < 0.98 && (
              <line
                x1="0"
                y1={270 * (1 - posterColor)}
                x2="464"
                y2={270 * (1 - posterColor)}
                stroke="#6ee7b7"
                strokeWidth="3"
              />
            )}
          </svg>
        </div>
      </div>

      {/* ACT 2: 6 Living Micro-Processes (NOT static icons) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: act2In * (1 - act2Out),
          transform: `translateY(${(1 - act2In) * 20 - act2Out * 16}px)`,
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'absolute', top: 80, left: 0, right: 0, textAlign: 'center' }}>
          <div style={{ fontSize: 30, fontWeight: 800, color: '#f8fafc' }}>
            Her Yapay Zekâ Aracı <span style={{ color: '#22d3ee' }}>Farklı Bir İş</span> Yapar
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 64,
            right: 64,
            top: 146,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 18,
          }}
        >
          {/* 1. Sesli Asistan */}
          <div className="glass-panel" style={{ borderRadius: 18, padding: 18, height: 200 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#38bdf8', marginBottom: 10 }}>SESLİ ASİSTAN</div>
            <svg width="100%" height="106" viewBox="0 0 320 106">
              {Array.from({ length: 16 }).map((_, i) => {
                const h = 10 + 36 * Math.abs(Math.sin(elapsed * 5 + i * 0.5));
                return <rect key={i} x={10 + i * 11} y={53 - h / 2} width="6" height={h} rx="3" fill="#38bdf8" />;
              })}
              <rect x="200" y="28" width="110" height="50" rx="14" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" />
              <text x="255" y="50" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="700">“Alarm 07:30”</text>
              <text x="255" y="67" textAnchor="middle" fill="#7dd3fc" fontSize="11">Kuruldu ✓</text>
            </svg>
            <div style={{ fontSize: 13, color: '#cbd5e1' }}>Konuşmayı anlar, komutu uygular.</div>
          </div>

          {/* 2. Öneri Sistemi */}
          <div className="glass-panel" style={{ borderRadius: 18, padding: 18, height: 200 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#a78bfa', marginBottom: 10 }}>ÖNERİ SİSTEMİ</div>
            <svg width="100%" height="106" viewBox="0 0 320 106">
              {[24, 54, 84].map((y, i) => (
                <g key={i}>
                  <circle cx="32" cy={y} r="9" fill="#64748b" />
                  <line x1="42" y1={y} x2="145" y2="54" stroke="#a78bfa" strokeOpacity="0.5" strokeWidth="2" />
                </g>
              ))}
              <polygon points="140,22 200,38 200,70 140,86" fill="rgba(167,139,250,0.26)" stroke="#a78bfa" strokeWidth="2" />
              <rect x="218" y="30" width="94" height="48" rx="12" fill="rgba(167,139,250,0.25)" stroke="#c4b5fd" strokeWidth="2" />
              <text x="265" y="59" textAnchor="middle" fill="#f5f3ff" fontSize="12" fontWeight="700">★ Önerilen</text>
            </svg>
            <div style={{ fontSize: 13, color: '#cbd5e1' }}>İlgi alanına göre seçenek süzer.</div>
          </div>

          {/* 3. Çeviri */}
          <div className="glass-panel" style={{ borderRadius: 18, padding: 18, height: 200 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#22d3ee', marginBottom: 10 }}>ÇEVİRİ</div>
            <svg width="100%" height="106" viewBox="0 0 320 106">
              <rect x="8" y="28" width="110" height="48" rx="12" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" />
              <text x="63" y="57" textAnchor="middle" fill="#e0f2fe" fontSize="14" fontWeight="700">Bilim</text>
              <path d="M 122 52 Q 160 22 196 52" fill="none" stroke="#67e8f9" strokeWidth="2.5" strokeDasharray="5 4" />
              <circle r="4" fill="#67e8f9">
                <animateMotion dur="1.4s" repeatCount="indefinite" path="M 122 52 Q 160 22 196 52" />
              </circle>
              <rect x="200" y="28" width="112" height="48" rx="12" fill="rgba(99,102,241,0.22)" stroke="#818cf8" />
              <text x="256" y="57" textAnchor="middle" fill="#e0e7ff" fontSize="14" fontWeight="700">Science</text>
            </svg>
            <div style={{ fontSize: 13, color: '#cbd5e1' }}>Metni diller arasında aktarır.</div>
          </div>

          {/* 4. Seslendirme */}
          <div className="glass-panel" style={{ borderRadius: 18, padding: 18, height: 200 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#f59e0b', marginBottom: 10 }}>SESLENDİRME</div>
            <svg width="100%" height="106" viewBox="0 0 320 106">
              <rect x="14" y="26" width="84" height="54" rx="8" fill="#1e293b" stroke="#f59e0b" />
              <line x1="26" y1="42" x2="84" y2="42" stroke="#fde68a" strokeWidth="3" />
              <line x1="26" y1="54" x2="76" y2="54" stroke="#94a3b8" strokeWidth="3" />
              <line x1="26" y1="66" x2="80" y2="66" stroke="#94a3b8" strokeWidth="3" />
              <path d="M 110 53 L 154 53" stroke="#f59e0b" strokeWidth="3" />
              {[0, 1, 2].map((r) => (
                <path
                  key={r}
                  d={`M ${175 + r * 28} ${30 - r * 6} Q ${195 + r * 28} 53 ${175 + r * 28} ${76 + r * 6}`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="3"
                  opacity={0.4 + 0.6 * Math.abs(Math.sin(elapsed * 4 - r * 0.8))}
                />
              ))}
            </svg>
            <div style={{ fontSize: 13, color: '#cbd5e1' }}>Yazıyı doğal sese dönüştürür.</div>
          </div>

          {/* 5. Müzik Üretimi */}
          <div className="glass-panel" style={{ borderRadius: 18, padding: 18, height: 200 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#f472b6', marginBottom: 10 }}>MÜZİK ÜRETİMİ</div>
            <svg width="100%" height="106" viewBox="0 0 320 106">
              {[0, 1, 2, 3].map((row) => (
                <line key={row} x1="12" y1={24 + row * 20} x2="308" y2={24 + row * 20} stroke="rgba(148,163,184,0.2)" />
              ))}
              {[
                { x: 20, y: 58, w: 42 },
                { x: 74, y: 38, w: 50 },
                { x: 138, y: 18, w: 36 },
                { x: 186, y: 38, w: 48 },
                { x: 248, y: 58, w: 52 },
              ].map((n, i) => (
                <rect key={i} x={n.x} y={n.y} width={n.w} height="14" rx="5" fill="#f472b6" opacity="0.85" />
              ))}
              <line
                x1={((elapsed * 95) % 296) + 12}
                y1="10"
                x2={((elapsed * 95) % 296) + 12}
                y2="98"
                stroke="#fde047"
                strokeWidth="2.5"
              />
            </svg>
            <div style={{ fontSize: 13, color: '#cbd5e1' }}>Melodi ve ritim desenleri kurar.</div>
          </div>

          {/* 6. Veri Analizi */}
          <div className="glass-panel" style={{ borderRadius: 18, padding: 18, height: 200 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#34d399', marginBottom: 10 }}>VERİ ANALİZİ</div>
            <svg width="100%" height="106" viewBox="0 0 320 106">
              {[
                { x: 44, y: 72 }, { x: 64, y: 56 }, { x: 96, y: 66 },
                { x: 134, y: 40 }, { x: 170, y: 48 }, { x: 215, y: 30 },
                { x: 268, y: 22 },
              ].map((pt, i) => (
                <circle key={i} cx={pt.x} cy={pt.y} r="5.5" fill="#34d399" />
              ))}
              <polyline
                fill="none"
                stroke="#6ee7b7"
                strokeWidth="3"
                points="44,72 96,60 170,45 268,22"
              />
              <circle cx="268" cy="22" r="10" fill="none" stroke="#fde047" strokeWidth="2" />
            </svg>
            <div style={{ fontSize: 13, color: '#cbd5e1' }}>Verilerden örüntü ve eğilim çıkarır.</div>
          </div>
        </div>
      </div>

      {/* ACT 3: Selection Criteria Comparison */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: act3In,
          transform: `translateY(${(1 - act3In) * 20}px)`,
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'absolute', top: 82, left: 0, right: 0, textAlign: 'center' }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', color: '#22d3ee' }}>
            BİLİNÇLİ SEÇİM
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#f8fafc', marginTop: 4 }}>
            Yapay Zekâ Aracı Seçerken <span style={{ color: '#34d399' }}>Nelere Bakarız?</span>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 110,
            right: 110,
            top: 174,
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px 36px',
          }}
        >
          {criteria.map((c, i) => {
            const grow = easeOutCubic(range(elapsed, 24.4 + i * 0.45, 26.2 + i * 0.45));
            return (
              <div
                key={c.label}
                className="glass-panel"
                style={{ borderRadius: 16, padding: '16px 22px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                  <span style={{ fontSize: 17, fontWeight: 700, color: '#f8fafc' }}>{c.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: c.color, fontFamily: 'var(--font-mono)' }}>
                    %{Math.round(c.val * grow * 100)}
                  </span>
                </div>
                <div style={{ height: 10, borderRadius: 999, background: 'rgba(148,163,184,0.18)', overflow: 'hidden', marginBottom: 8 }}>
                  <div
                    style={{
                      width: `${c.val * grow * 100}%`,
                      height: '100%',
                      borderRadius: 999,
                      background: c.color,
                    }}
                  />
                </div>
                <div style={{ fontSize: 13, color: '#cbd5e1' }}>{c.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
