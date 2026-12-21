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

/* Scene 13 — Güvenilir Yapay Zekâ Girdisi Hazırlama */
export function Scene13FullProcess({ progress, thumbnail }: PreviewSceneProps) {
  const steps = [
    { n: '1', label: 'Araçları\nBelirle', icon: '🧭', color: '#0284c7', bg: '#f0f9ff' },
    { n: '2', label: 'Bilgileri\nBul', icon: '🔍', color: '#2563eb', bg: '#eff6ff' },
    { n: '3', label: 'Bilgileri\nDoğrula', icon: '✓', color: '#059669', bg: '#ecfdf5' },
    { n: '4', label: 'Bilgileri\nSınıflandır', icon: '🗂', color: '#d97706', bg: '#fffbeb' },
    { n: '5', label: 'Bilgileri\nKaydet', icon: '💾', color: '#7c3aed', bg: '#f5f3ff' },
  ];
  const out = easeOutBack(segment(progress, 0.78, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Veri Hazırlama Süreci">
      <GridBg color="#0284c7" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Akıllı Sera: Veri Hazırlama Hattı</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Araştırmadan kaydetmeye 5 adım</text>
        </g>
      )}

      {steps.map((st, i) => {
        const p = easeOutBack(segment(progress, i * 0.14, i * 0.14 + 0.24));
        const x = 85 + i * 228;
        return (
          <g key={st.n} transform={`translate(${x}, 240) scale(${0.92 + p * 0.08})`} opacity={p > 0.02 ? 1 : 0}>
            <rect width="196" height="225" rx="22" fill={st.bg} fillOpacity="0.96" stroke={st.color} strokeWidth="3" />
            <circle cx="98" cy="46" r="22" fill={st.color} />
            <text x="98" y="54" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">{st.n}</text>
            <text x="98" y="118" textAnchor="middle" fontSize="42">{st.icon}</text>
            {st.label.split('\n').map((line, li) => (
              <text key={li} x="98" y={168 + li * 26} textAnchor="middle" fill="#0f172a" fontSize="21" fontWeight="700">{line}</text>
            ))}
            {i < 4 && <text x="212" y="122" textAnchor="middle" fill={st.color} fontSize="34" fontWeight="800">→</text>}
          </g>
        );
      })}

      <g transform={`translate(260, 535) scale(${0.94 + out * 0.06})`} opacity={out > 0.02 ? 1 : 0}>
        <rect width="760" height="84" rx="20" fill="#ecfeff" fillOpacity="0.96" stroke="#0891b2" strokeWidth="3" />
        <text x="380" y="50" textAnchor="middle" fill="#0e7490" fontSize="24" fontWeight="800">
          ✓ Güvenilir ve Düzenli Yapay Zekâ Girdisi Hazır
        </text>
      </g>
    </svg>
  );
}

/* Scene 14 — Bilgini Test Et */
export function Scene14QuickCheck({ progress, thumbnail }: PreviewSceneProps) {
  const items = [
    { q: 'Sesli asistana konuşmak', a: 'Ses Girdisi', color: '#0284c7', bg: '#f0f9ff', icon: '🎤' },
    { q: 'Farklı ışıkta bitki fotoğrafı', a: 'Veri Çeşitliliği', color: '#059669', bg: '#ecfdf5', icon: '🌿' },
    { q: 'Sosyal medya iddiası', a: 'Kaynak Kontrolü', color: '#ea580c', bg: '#fff7ed', icon: '🔎' },
    { q: 'Doğrulanan bilgiyi saklama', a: 'Kaynak + Tarih Kaydı', color: '#db2777', bg: '#fdf2f8', icon: '📊' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bilgini Test Et">
      <GridBg color="#db2777" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Bilgini Test Et</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Doğru kararı sen ver</text>
        </g>
      )}

      {items.map((it, i) => {
        const p = easeOutBack(segment(progress, i * 0.18, i * 0.18 + 0.25));
        const ans = easeOutCubic(segment(progress, i * 0.18 + 0.14, i * 0.18 + 0.34));
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 100 + col * 560;
        const y = 175 + row * 235;
        return (
          <g key={it.q} transform={`translate(${x}, ${y}) scale(${0.92 + p * 0.08})`} opacity={p > 0.02 ? 1 : 0}>
            <rect width="520" height="190" rx="24" fill={it.bg} fillOpacity="0.96" stroke={it.color} strokeWidth="3" />
            <text x="36" y="72" fontSize="44">{it.icon}</text>
            <text x="98" y="66" fill="#0f172a" fontSize="22" fontWeight="700">{it.q}</text>
            <g transform="translate(98, 100)" opacity={ans > 0.02 ? 1 : 0}>
              <rect width="380" height="58" rx="14" fill="#059669" />
              <text x="190" y="38" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">✓ {it.a}</text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/* Scene 15 — Konu Özeti */
export function Scene15SummaryMap({ progress, thumbnail }: PreviewSceneProps) {
  const islands = [
    { label: 'Veri ve Girdi', color: '#0284c7', bg: '#f0f9ff', x: 250, y: 215 },
    { label: '5 Girdi Türü', color: '#0891b2', bg: '#ecfeff', x: 1030, y: 215 },
    { label: 'Etiketleme', color: '#7c3aed', bg: '#f5f3ff', x: 185, y: 390 },
    { label: 'Veri Kalitesi', color: '#059669', bg: '#ecfdf5', x: 1095, y: 390 },
    { label: 'Doğrulama', color: '#ea580c', bg: '#fff7ed', x: 250, y: 565 },
    { label: 'Kayıt ve Grafik', color: '#9333ea', bg: '#faf5ff', x: 1030, y: 565 },
  ];
  const core = easeOutBack(segment(progress, 0, 0.25));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Konu Özeti">
      <GridBg color="#0284c7" />
      {!thumbnail && (
        <g transform="translate(640, 74)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Konu Özeti</text>
          <text y="30" fill="#1e3a5f" fontSize="20">Güvenilir Veri, Güvenilir Sonuç</text>
        </g>
      )}

      {islands.map((isl, i) => {
        const p = easeOutBack(segment(progress, 0.1 + i * 0.12, 0.3 + i * 0.12));
        return (
          <g key={isl.label}>
            <line x1={isl.x} y1={isl.y} x2="640" y2="390" stroke={isl.color} strokeWidth="3" strokeDasharray="8 8" opacity={p * 0.85} />
            <g transform={`translate(${isl.x - 140}, ${isl.y - 44}) scale(${0.92 + p * 0.08})`} opacity={p > 0.02 ? 1 : 0}>
              <rect width="280" height="88" rx="20" fill={isl.bg} fillOpacity="0.96" stroke={isl.color} strokeWidth="3" />
              <text x="140" y="53" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800">{isl.label}</text>
            </g>
          </g>
        );
      })}

      <g transform={`translate(640, 390) scale(${0.9 + core * 0.1})`} opacity={1}>
        <circle r="115" fill="#f0f9ff" stroke="#0284c7" strokeWidth="5" />
        <text y="-10" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800">YAPAY ZEKÂDA</text>
        <text y="22" textAnchor="middle" fill="#0284c7" fontSize="24" fontWeight="800">VERİNİN ROLÜ</text>
      </g>
    </svg>
  );
}

/* Scene 16 — Kapanış */
export function Scene16Closing({ progress, thumbnail }: PreviewSceneProps) {
  const flow = easeOutCubic(segment(progress, 0, 0.45));
  const core = easeOutBack(segment(progress, 0.35, 0.72));
  const msg = easeOutCubic(segment(progress, 0.65, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kapanış">
      <GridBg color="#22d3ee" />
      <circle cx="640" cy="340" r="280" fill="#0e7490" opacity={0.18 + core * 0.18} />

      {/* Incoming particles -> filter */}
      <g opacity={flow}>
        {[-60, -20, 20, 60].map((dy, i) => (
          <circle key={i} cx={160 + flow * 240} cy={340 + dy} r="10" fill={i === 1 ? '#dc2626' : '#0284c7'} />
        ))}
        <rect x="425" y="235" width="38" height="210" rx="12" fill="#ecfeff" stroke="#0891b2" strokeWidth="3" />
        <text x="444" y="482" textAnchor="middle" fill="#0e7490" fontSize="16" fontWeight="700">Doğrulama Filtresi</text>
      </g>

      {/* Core */}
      <g transform={`translate(640, 340) scale(${0.9 + core * 0.1})`} opacity={1}>
        <circle r="108" fill="#ecfeff" stroke="#0891b2" strokeWidth="5" />
        <text y="-8" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800">Doğru Veri</text>
        <text y="24" textAnchor="middle" fill="#0e7490" fontSize="22" fontWeight="800">Başarılı YZ</text>
      </g>

      {/* Output badge */}
      <g transform="translate(830, 278)" opacity={1}>
        <rect width="320" height="124" rx="22" fill="#ecfdf5" fillOpacity="0.96" stroke="#10b981" strokeWidth="3" />
        <text x="160" y="54" textAnchor="middle" fill="#047857" fontSize="24" fontWeight="800">✓ Güvenilir Kaynak</text>
        <text x="160" y="92" textAnchor="middle" fill="#065f46" fontSize="20" fontWeight="600">Düzenli • Doğru • Güncel</text>
      </g>

      {!thumbnail && (
        <g transform="translate(640, 610)" textAnchor="middle" opacity={msg > 0.02 ? 1 : 0}>
          <text y="0" fill="#0f172a" fontSize="34" fontWeight="800">Verinin Gücü Senin Elinde</text>
          <text y="34" fill="#0e7490" fontSize="20" fontWeight="600">Bir sonraki derste görüşmek üzere!</text>
        </g>
      )}
    </svg>
  );
}
