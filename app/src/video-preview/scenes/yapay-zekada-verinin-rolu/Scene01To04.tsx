'use client';
import React from 'react';
import { easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';

function GridBg({ color = '#38bdf8' }: { color?: string }) {
  return (
    <g opacity="0.12">
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="720" stroke={color} strokeWidth="1" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`h-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke={color} strokeWidth="1" />
      ))}
    </g>
  );
}

/* Scene 01 — Yapay Zekâ Nasıl Öğrenir? */
export function Scene01LearnWithData({ progress, thumbnail }: PreviewSceneProps) {
  const core = easeOutBack(segment(progress, 0, 0.28));
  const voice = easeOutCubic(segment(progress, 0.12, 0.42));
  const image = easeOutCubic(segment(progress, 0.2, 0.48));
  const text = easeOutCubic(segment(progress, 0.3, 0.55));
  const out = easeOutCubic(segment(progress, 0.58, 0.9));
  const spin = progress * 140;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Nasıl Öğrenir?">
      <defs>
        <radialGradient id="vr1Glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#1e3a8a" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0" />
        </radialGradient>
      </defs>
      <GridBg />
      <circle cx="640" cy="360" r="300" fill="url(#vr1Glow)" opacity={0.7 + core * 0.3} />

      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Yapay Zekâ Nasıl Öğrenir?</text>
          <text y="34" fill="#0369a1" fontSize="20" fontWeight="600">Veri olmadan öğrenme olmaz • Girdi → İşlem → Sonuç</text>
        </g>
      )}

      {/* Left inputs */}
      {[
        { y: 220, label: 'Sesli Asistan', sub: 'Ses dalgası', color: '#0284c7', bg: '#f0f9ff', p: voice, icon: '🎤' },
        { y: 365, label: 'Görsel Kamera', sub: 'Fotoğraf karesi', color: '#7c3aed', bg: '#f5f3ff', p: image, icon: '📷' },
        { y: 510, label: 'Metin Komutu', sub: 'Yazılı soru', color: '#0891b2', bg: '#ecfeff', p: text, icon: '⌨' },
      ].map((item) => (
        <g key={item.label}>
          <path d={`M 330 ${item.y} C 430 ${item.y}, 470 365, 530 365`} fill="none" stroke={item.color} strokeWidth="3" strokeDasharray="8 8" opacity={0.55 + item.p * 0.45} />
          <circle cx={330 + item.p * 200} cy={item.y + (365 - item.y) * Math.pow(item.p, 1.5)} r="8" fill={item.color} opacity={item.p > 0.02 && item.p < 0.99 ? 1 : 0} />
          <g transform={`translate(${90 - (1 - item.p) * 30}, ${item.y - 46})`} opacity={1}>
            <rect width="240" height="92" rx="18" fill={item.bg} fillOpacity="0.96" stroke={item.color} strokeWidth="2.5" />
            <text x="26" y="54" fontSize="30">{item.icon}</text>
            <text x="72" y="42" fill="#0f172a" fontSize="20" fontWeight="700">{item.label}</text>
            <text x="72" y="68" fill="#475569" fontSize="14" fontWeight="600">{item.sub}</text>
          </g>
        </g>
      ))}

      {/* Central AI core */}
      <g transform={`translate(640, 365) scale(${0.85 + core * 0.15})`} opacity={1}>
        <g transform={`rotate(${spin})`}>
          <circle r="112" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="18 14" opacity="0.65" />
        </g>
        <g transform={`rotate(${-spin * 1.4})`}>
          <circle r="86" fill="none" stroke="#2563eb" strokeWidth="3" strokeDasharray="40 20" opacity="0.8" />
        </g>
        <circle r="66" fill="#f0f9ff" stroke="#0284c7" strokeWidth="4" />
        <text y="-6" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800">YAPAY</text>
        <text y="20" textAnchor="middle" fill="#0284c7" fontSize="22" fontWeight="800">ZEKÂ</text>
      </g>

      {/* Right outputs */}
      {[
        { y: 280, label: 'Yüz Tanıma', sub: 'Görsel eşleşme', color: '#059669', bg: '#ecfdf5', icon: '◈' },
        { y: 445, label: 'Öneri Sistemi', sub: 'Video / içerik', color: '#db2777', bg: '#fdf2f8', icon: '★' },
      ].map((item, idx) => {
        const p = easeOutCubic(segment(progress, 0.58 + idx * 0.1, 0.9));
        return (
          <g key={item.label}>
            <path d={`M 750 365 C 830 365, 860 ${item.y}, 940 ${item.y}`} fill="none" stroke={item.color} strokeWidth="3" opacity={0.45 + p * 0.55} />
            <g transform={`translate(${940 + (1 - p) * 28}, ${item.y - 48})`} opacity={p > 0.02 ? 1 : 0}>
              <rect width="250" height="96" rx="18" fill={item.bg} fillOpacity="0.96" stroke={item.color} strokeWidth="2.5" />
              <text x="24" y="57" fill={item.color} fontSize="28" fontWeight="800">{item.icon}</text>
              <text x="64" y="42" fill="#0f172a" fontSize="20" fontWeight="700">{item.label}</text>
              <text x="64" y="68" fill="#475569" fontSize="14" fontWeight="600">{item.sub}</text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/* Scene 02 — Yapay Zekâ, Veri ve Girdi */
export function Scene02DataVsInput({ progress, thumbnail }: PreviewSceneProps) {
  const raw = easeOutCubic(segment(progress, 0, 0.25));
  const move = easeOutCubic(segment(progress, 0.32, 0.62));
  const sys = easeOutCubic(segment(progress, 0.55, 0.8));
  const flow = easeOutCubic(segment(progress, 0.78, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ, Veri ve Girdi">
      <GridBg color="#60a5fa" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Veri mi, Girdi mi?</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Veri ham bilgidir • Sisteme aktarıldığında girdi olur</text>
        </g>
      )}

      {/* Left: Raw data */}
      <g transform={`translate(90, ${145 + (1 - raw) * 14})`} opacity={1}>
        <rect width="300" height="248" rx="22" fill="#f8fafc" fillOpacity="0.96" stroke="#94a3b8" strokeWidth="2.5" />
        <text x="150" y="38" textAnchor="middle" fill="#0369a1" fontSize="20" fontWeight="800">HAM VERİLER</text>
        {['Ölçüm Kaydı', 'Fotoğraf Kartı', 'Anket Notu'].map((t, i) => (
          <g key={t} transform={`translate(26, ${56 + i * 58})`}>
            <rect width="248" height="48" rx="12" fill="#e2e8f0" fillOpacity="0.7" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="18" y="31" fill="#1e293b" fontSize="17" fontWeight="700">{t}</text>
          </g>
        ))}
      </g>

      {/* Center AI System */}
      <g transform="translate(500, 175)" opacity={1}>
        <rect width="310" height="320" rx="24" fill="#eff6ff" fillOpacity="0.96" stroke="#2563eb" strokeWidth="3" />
        <text x="155" y="42" textAnchor="middle" fill="#1e3a8a" fontSize="22" fontWeight="800">YAPAY ZEKÂ</text>
        <circle cx="155" cy="144" r="64" fill="#ffffff" stroke="#3b82f6" strokeWidth="4" />
        <text x="155" y="139" textAnchor="middle" fill="#2563eb" fontSize="18" fontWeight="700">Girdi</text>
        <text x="155" y="165" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800">İşleniyor</text>
      </g>

      {/* Moving 24°C card — rendered on top, moving cleanly below HAM VERİLER into YAPAY ZEKÂ */}
      <g transform={`translate(${120 + move * 415}, ${414 - move * 6 + Math.sin(move * Math.PI) * 18})`}>
        <rect width="240" height="72" rx="16" fill="#0284c7" stroke="#38bdf8" strokeWidth="3" />
        <text x="120" y="31" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">24°C Sıcaklık</text>
        <text x="120" y="55" textAnchor="middle" fill="#e0f2fe" fontSize="15" fontWeight="600">
          {move < 0.5 ? 'Ham Veri' : 'Sistem Girdisi'}
        </text>
      </g>

      {/* Right Result */}
      <g transform={`translate(${900 + (1 - sys) * 20}, 235)`} opacity={sys > 0.02 ? 1 : 0}>
        <rect width="290" height="210" rx="22" fill="#ecfdf5" fillOpacity="0.96" stroke="#10b981" strokeWidth="3" />
        <text x="145" y="46" textAnchor="middle" fill="#047857" fontSize="20" fontWeight="800">SONUÇ</text>
        <text x="145" y="106" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="800">“Ortam Ilık”</text>
        <text x="145" y="144" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="600">Değerlendirme üretildi</text>
      </g>

      {/* Bottom flow */}
      <g transform="translate(170, 560)" opacity={flow}>
        {['VERİ', 'GİRDİ', 'İŞLEM', 'SONUÇ'].map((label, i) => (
          <g key={label} transform={`translate(${i * 250}, 0)`}>
            <rect width="190" height="62" rx="16" fill={i === 1 ? '#1d4ed8' : '#f8fafc'} stroke={i === 1 ? '#1d4ed8' : '#94a3b8'} strokeWidth="2.5" />
            <text x="95" y="39" textAnchor="middle" fill={i === 1 ? '#ffffff' : '#1e293b'} fontSize="20" fontWeight="800">{label}</text>
            {i < 3 && <text x="220" y="41" textAnchor="middle" fill="#2563eb" fontSize="28" fontWeight="800">→</text>}
          </g>
        ))}
      </g>
    </svg>
  );
}

/* Scene 03 — Etiketleme ve Doğrulama */
export function Scene03LabelingVerification({ progress, thumbnail }: PreviewSceneProps) {
  const photos = easeOutCubic(segment(progress, 0, 0.25));
  const labelIn = easeOutBack(segment(progress, 0.36, 0.6));
  const check = easeOutCubic(segment(progress, 0.62, 0.92));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Etiketleme ve Doğrulama">
      <GridBg color="#a78bfa" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Etiketleme ve Doğrulama</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Doğru isim + güvenilir kaynak = doğru öğrenme</text>
        </g>
      )}

      {/* Left: Unlabeled -> Labeled */}
      <g transform={`translate(90, ${175 + (1 - photos) * 14})`} opacity={1}>
        <rect width="340" height="390" rx="24" fill="#f8f7ff" fillOpacity="0.96" stroke="#8b5cf6" strokeWidth="2.5" />
        <text x="170" y="42" textAnchor="middle" fill="#5b21b6" fontSize="20" fontWeight="700">1. ETİKETLEME</text>
        <rect x="65" y="75" width="210" height="175" rx="18" fill="#ede9fe" stroke="#a78bfa" strokeWidth="2" />
        <text x="170" y="182" textAnchor="middle" fontSize="82">🌵</text>
        {labelIn < 0.2 ? (
          <text x="170" y="310" textAnchor="middle" fill="#b45309" fontSize="34" fontWeight="800">? ? ?</text>
        ) : (
          <g transform={`translate(55, 282) scale(${0.8 + labelIn * 0.2})`} opacity={labelIn}>
            <rect width="230" height="58" rx="14" fill="#6d28d9" stroke="#7c3aed" strokeWidth="2" />
            <text x="115" y="37" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">Etiket: Kaktüs</text>
          </g>
        )}
      </g>

      <text x="480" y="380" textAnchor="middle" fill="#7c3aed" fontSize="42" fontWeight="800" opacity={labelIn}>→</text>

      {/* Center: Recognition */}
      <g transform="translate(525, 230)" opacity={1}>
        <rect width="230" height="280" rx="24" fill="#f5f3ff" fillOpacity="0.96" stroke="#7c3aed" strokeWidth="2.5" />
        <text x="115" y="54" textAnchor="middle" fill="#4c1d95" fontSize="20" fontWeight="800">GÖRSEL TANIMA</text>
        <circle cx="115" cy="148" r="56" fill="#ffffff" stroke="#7c3aed" strokeWidth="4" />
        <text x="115" y="156" textAnchor="middle" fill="#5b21b6" fontSize="18" fontWeight="700">Eşleşti</text>
        <text x="115" y="242" textAnchor="middle" fill="#5b21b6" fontSize="16" fontWeight="600">Doğru örnek öğrenildi</text>
      </g>

      <text x="802" y="380" textAnchor="middle" fill="#7c3aed" fontSize="42" fontWeight="800" opacity={check}>→</text>

      {/* Right: Verification desk */}
      <g transform="translate(845, 175)" opacity={1}>
        <rect width="345" height="390" rx="24" fill="#f8f7ff" fillOpacity="0.96" stroke="#c4b5fd" strokeWidth="2.5" />
        <text x="172" y="42" textAnchor="middle" fill="#334155" fontSize="20" fontWeight="700">2. DOĞRULAMA</text>

        <g transform="translate(28, 76)">
          <rect width="289" height="122" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          <text x="20" y="42" fill="#047857" fontSize="22" fontWeight="800">✓ Doğrulanmış Bilgi</text>
          <text x="20" y="76" fill="#065f46" fontSize="17">Güvenilir kaynakla</text>
          <text x="20" y="100" fill="#065f46" fontSize="17">karşılaştırıldı ve onaylandı.</text>
        </g>

        <g transform="translate(28, 224)">
          <rect width="289" height="122" rx="16" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
          <text x="20" y="42" fill="#b91c1c" fontSize="22" fontWeight="800">✕ Yanlış Bilgi</text>
          <text x="20" y="76" fill="#7f1d1d" fontSize="17">Hatalı etiketlenmiş veri</text>
          <text x="20" y="100" fill="#7f1d1d" fontSize="17">elenerek sistem dışı bırakıldı.</text>
        </g>
      </g>
    </svg>
  );
}

/* Scene 04 — Yapay Zekâ Girdi Türleri */
export function Scene04InputTypes({ progress, thumbnail }: PreviewSceneProps) {
  const stations = [
    { label: 'Metin', sub: 'Sohbet komutu', icon: '✍', color: '#0284c7', bg: '#f0f9ff', x: 185, y: 235 },
    { label: 'Görsel', sub: 'Fotoğraf / kamera', icon: '🖼', color: '#7c3aed', bg: '#f5f3ff', x: 185, y: 395 },
    { label: 'Ses', sub: 'Konuşma kaydı', icon: '🔊', color: '#db2777', bg: '#fdf2f8', x: 185, y: 555 },
    { label: 'Sayısal Veri', sub: 'Ölçüm / anket', icon: '🔢', color: '#d97706', bg: '#fffbeb', x: 1095, y: 290 },
    { label: 'Sensör', sub: 'Sıcaklık / nem', icon: '🌡', color: '#059669', bg: '#ecfdf5', x: 1095, y: 495 },
  ];
  const merge = easeOutCubic(segment(progress, 0.72, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Girdi Türleri">
      <GridBg color="#0891b2" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">5 Yapay Zekâ Girdi Türü</text>
          <text y="32" fill="#0e7490" fontSize="20" fontWeight="600">Birden fazla girdi türü aynı anda kullanılabilir</text>
        </g>
      )}

      {stations.map((st, idx) => {
        const p = easeOutBack(segment(progress, idx * 0.14, idx * 0.14 + 0.22));
        const tx = st.x < 640 ? st.x + 125 : st.x - 125;
        return (
          <g key={st.label}>
            <line x1={tx} y1={st.y} x2="640" y2="395" stroke={st.color} strokeWidth="3.5" strokeDasharray="10 8" opacity={0.2 + p * 0.65} />
            <circle cx={tx + (640 - tx) * merge} cy={st.y + (395 - st.y) * merge} r="9" fill={st.color} opacity={merge > 0.05 && merge < 0.98 ? 1 : 0} />
            <g transform={`translate(${st.x - 125}, ${st.y - 52}) scale(${0.92 + p * 0.08})`} opacity={1}>
              <rect width="250" height="104" rx="18" fill={st.bg} fillOpacity="0.96" stroke={st.color} strokeWidth="2.5" />
              <text x="26" y="61" fontSize="34">{st.icon}</text>
              <text x="78" y="47" fill="#0f172a" fontSize="22" fontWeight="800">{st.label}</text>
              <text x="78" y="74" fill="#475569" fontSize="15" fontWeight="600">{st.sub}</text>
            </g>
          </g>
        );
      })}

      {/* Center hub */}
      <g transform={`translate(640, 395) scale(${1 + merge * 0.08})`}>
        <circle r="110" fill="#ecfeff" stroke="#0891b2" strokeWidth="4" />
        <circle r="86" fill="none" stroke="#06b6d4" strokeWidth="2" strokeDasharray="12 10" />
        <text y="-8" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800">YAPAY ZEKÂ</text>
        <text y="22" textAnchor="middle" fill="#0e7490" fontSize="18" fontWeight="700">MERKEZİ</text>
      </g>
    </svg>
  );
}
