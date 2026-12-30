import React from 'react';
import { SceneProps } from '../types';
import { easeInOutCubic, easeOutCubic, lerp, range } from '../math';

/**
 * SAHNE 6 – VERİMLİLİK VE DOĞRULUK (32s)
 * Split race simulation:
 * Tool A: Fast draft -> scientific errors -> costly revision loops -> finishes LATER.
 * Tool B: Measured pace -> accurate result -> minimal revision -> finishes CLEAN & FASTER.
 * Act 2 (17.5s+): Hallucination check against trusted sources.
 */
export const Scene06EfficiencyAccuracy: React.FC<SceneProps> = ({ elapsed }) => {
  const toVerify = easeInOutCubic(range(elapsed, 16.8, 17.8));

  // Tool A timeline: fast initial burst (0–3.2s), then stalls fixing 3 errors (3.2–14.5s)
  const aDraft = easeOutCubic(range(elapsed, 0.8, 3.2));
  const aFix = easeInOutCubic(range(elapsed, 4.0, 14.2));
  const aErrorsFound = elapsed < 3.2 ? 0 : Math.min(3, Math.floor(range(elapsed, 3.2, 6.2) * 3) + 1);
  const aRevisions = Math.floor(range(elapsed, 4.0, 14.0) * 5);

  // Tool B timeline: steady reliable progress (0.8–8.2s), 1 quick check (8.2–9.8s)
  const bDraft = easeInOutCubic(range(elapsed, 0.8, 8.2));
  const bCheck = easeOutCubic(range(elapsed, 8.2, 9.8));

  // Act 2 verification lens sweep
  const scanLens = easeInOutCubic(range(elapsed, 18.8, 25.0));

  return (
    <div style={{ position: 'relative', width: 1280, height: 720, overflow: 'hidden' }}>
      {/* ACT 1: Efficiency Race */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 1 - toVerify,
          transform: `scale(${lerp(1, 0.96, toVerify)})`,
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'absolute', top: 82, left: 0, right: 0, textAlign: 'center' }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', color: '#34d399' }}>
            GERÇEK VERİMLİLİK KARŞILAŞTIRMASI
          </div>
          <div style={{ fontSize: 31, fontWeight: 800, color: '#f8fafc', marginTop: 4 }}>
            En Hızlı Olan <span style={{ color: '#fb7185' }}>Her Zaman En Verimli</span> midir?
          </div>
        </div>

        {/* Tool A Lane (Fast but Faulty) */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            right: 88,
            top: 178,
            borderRadius: 20,
            padding: '22px 26px',
            background: 'rgba(30, 14, 24, 0.86)',
            border: '1.5px solid rgba(244, 63, 94, 0.48)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <span style={{ fontSize: 20, fontWeight: 800, color: '#fda4af' }}>ARAÇ A</span>
              <span style={{ fontSize: 14, color: '#cbd5e1', marginLeft: 12 }}>Çok hızlı ilk çıktı, hatalı bilgi</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ padding: '4px 12px', borderRadius: 999, background: 'rgba(244,63,94,0.22)', color: '#fda4af', fontSize: 13, fontWeight: 700 }}>
                Bilimsel Hata: {aErrorsFound}
              </span>
              <span style={{ padding: '4px 12px', borderRadius: 999, background: 'rgba(245,158,11,0.2)', color: '#fde68a', fontSize: 13, fontWeight: 700 }}>
                Düzeltme: {aRevisions} kez
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ flex: 1, height: 22, borderRadius: 999, background: 'rgba(15,23,42,0.85)', overflow: 'hidden', display: 'flex' }}>
              <div style={{ width: `${aDraft * 36}%`, height: '100%', background: '#f43f5e' }} />
              <div
                style={{
                  width: `${aFix * 64}%`,
                  height: '100%',
                  background: 'repeating-linear-gradient(45deg, #f59e0b, #f59e0b 10px, #b45309 10px, #b45309 20px)',
                }}
              />
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: '#fda4af', width: 96, textAlign: 'right' }}>
              {aFix < 0.99 ? 'Düzeltiliyor…' : '14.2 sn (Son)'}
            </span>
          </div>

          <div style={{ marginTop: 12, fontSize: 14, color: '#fecdd3', opacity: range(elapsed, 3.2, 4.0) }}>
            Örnek hata: “Su 80°C’de kaynar” ✕ — Yanlış bilgiyi ayıklayıp yeniden yazmak zaman kaybettirdi.
          </div>
        </div>

        {/* Tool B Lane (Balanced & Accurate) */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            right: 88,
            top: 348,
            borderRadius: 20,
            padding: '22px 26px',
            background: 'rgba(8, 28, 26, 0.88)',
            border: '1.5px solid rgba(16, 185, 129, 0.56)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <span style={{ fontSize: 20, fontWeight: 800, color: '#6ee7b7' }}>ARAÇ B</span>
              <span style={{ fontSize: 14, color: '#cbd5e1', marginLeft: 12 }}>Dengeli hız, doğru ve amaca uygun çıktı</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ padding: '4px 12px', borderRadius: 999, background: 'rgba(16,185,129,0.22)', color: '#6ee7b7', fontSize: 13, fontWeight: 700 }}>
                Bilimsel Hata: 0
              </span>
              <span style={{ padding: '4px 12px', borderRadius: 999, background: 'rgba(34,211,238,0.18)', color: '#67e8f9', fontSize: 13, fontWeight: 700 }}>
                Düzeltme: {bCheck > 0.3 ? '1 kez' : '0'}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ flex: 1, height: 22, borderRadius: 999, background: 'rgba(15,23,42,0.85)', overflow: 'hidden', display: 'flex' }}>
              <div style={{ width: `${bDraft * 62}%`, height: '100%', background: 'linear-gradient(90deg, #0ea5e9, #10b981)' }} />
              <div style={{ width: `${bCheck * 10}%`, height: '100%', background: '#34d399' }} />
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: '#6ee7b7', width: 96, textAlign: 'right' }}>
              {bCheck < 0.99 ? 'Üretiliyor…' : '9.8 sn ✓'}
            </span>
          </div>

          <div style={{ marginTop: 12, fontSize: 14, color: '#a7f3d0', opacity: range(elapsed, 8.2, 9.2) }}>
            Doğrulandı: “Su deniz seviyesinde 100°C’de kaynar.” ✓ — Daha az düzeltme ile daha hızlı bitti!
          </div>
        </div>

        {/* Takeaway badge */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 528,
            display: 'flex',
            justifyContent: 'center',
            opacity: easeOutCubic(range(elapsed, 11.2, 12.6)),
          }}
        >
          <div
            style={{
              padding: '12px 28px',
              borderRadius: 999,
              background: 'rgba(6, 18, 34, 0.94)',
              border: '1.5px solid rgba(52, 211, 153, 0.6)',
              fontSize: 19,
              fontWeight: 700,
              color: '#ecfdf5',
            }}
          >
            Verimlilik = <span style={{ color: '#34d399' }}>Doğru sonuca</span> daha az düzeltmeyle ulaşmak
          </div>
        </div>
      </div>

      {/* ACT 2: Hallucination & Trusted Source Verification */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: toVerify,
          transform: `translateY(${(1 - toVerify) * 20}px)`,
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'absolute', top: 82, left: 0, right: 0, textAlign: 'center' }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', color: '#f59e0b' }}>
            ELEŞTİREL DEĞERLENDİRME
          </div>
          <div style={{ fontSize: 31, fontWeight: 800, color: '#f8fafc', marginTop: 4 }}>
            Yapay Zekâ Bazen <span style={{ color: '#fbbf24' }}>Uydurma Bilgi</span> Sunabilir
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 96,
            right: 96,
            top: 186,
            display: 'grid',
            gridTemplateColumns: '1fr 96px 1fr',
            alignItems: 'center',
            gap: 18,
          }}
        >
          {/* AI Claim */}
          <div
            className="glass-panel"
            style={{
              borderRadius: 22,
              padding: 28,
              borderColor: 'rgba(245, 158, 11, 0.52)',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fbbf24', letterSpacing: '0.08em', marginBottom: 12 }}>
              YAPAY ZEKÂ ÇIKTISI (DOĞRULANMAMIŞ)
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#f8fafc', lineHeight: 1.45, marginBottom: 16 }}>
              “İlk elektronik bilgisayar 1995 yılında icat edildi.”
            </div>
            <div
              style={{
                display: 'inline-block',
                padding: '6px 12px',
                borderRadius: 999,
                background: 'rgba(244,63,94,0.2)',
                color: '#fda4af',
                fontSize: 13,
                fontWeight: 700,
                opacity: scanLens > 0.35 ? 1 : 0.2,
              }}
            >
              ⚠ Güvenilmez / Hatalı İddia
            </div>
          </div>

          {/* Animated Magnifying Verification Lens */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 78,
                height: 78,
                margin: '0 auto',
                borderRadius: '50%',
                background: 'rgba(34,211,238,0.16)',
                border: '2.5px solid #22d3ee',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 34,
                transform: `scale(${0.92 + Math.sin(elapsed * 3) * 0.06})`,
                boxShadow: '0 0 28px rgba(34,211,238,0.35)',
              }}
            >
              🔍
            </div>
          </div>

          {/* Trusted Sources */}
          <div
            className="glass-panel"
            style={{
              borderRadius: 22,
              padding: 28,
              borderColor: 'rgba(16, 185, 129, 0.56)',
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 800, color: '#34d399', letterSpacing: '0.08em', marginBottom: 12 }}>
              GÜVENİLİR KAYNAKLARLA KONTROL
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                '📘 MEB Ders Kitabı',
                '🏛️ Bilim Kurumları / Müze Kayıtları',
                '📚 Ansiklopedi ve Resmî Veri',
              ].map((src, i) => (
                <div
                  key={src}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: 'rgba(16,185,129,0.14)',
                    border: '1px solid rgba(52,211,153,0.35)',
                    color: '#ecfdf5',
                    fontSize: 15,
                    fontWeight: 600,
                    opacity: easeOutCubic(range(elapsed, 19.2 + i * 0.7, 20.6 + i * 0.7)),
                  }}
                >
                  {src} ✓
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 498,
            display: 'flex',
            justifyContent: 'center',
            opacity: easeOutCubic(range(elapsed, 22.8, 24.4)),
          }}
        >
          <div
            style={{
              padding: '12px 26px',
              borderRadius: 14,
              background: 'rgba(15,23,42,0.9)',
              border: '1px solid rgba(56,189,248,0.45)',
              fontSize: 18,
              color: '#e0f2fe',
              fontWeight: 600,
            }}
          >
            Yapay zekâ her zaman tarafsız ve hatasız değildir — <strong style={{ color: '#38bdf8' }}>mutlaka doğrula.</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
