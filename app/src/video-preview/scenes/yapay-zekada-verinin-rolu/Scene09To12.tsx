'use client';
import React from 'react';
import { easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';

function GridBg({ color = '#f97316' }: { color?: string }) {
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

/* Scene 09 — Bilgiyi Doğrulama */
export function Scene09OfficialVerification({ progress, thumbnail }: PreviewSceneProps) {
  const claim = easeOutCubic(segment(progress, 0, 0.25));
  const lens = easeOutCubic(segment(progress, 0.18, 0.42));
  const sources = easeOutBack(segment(progress, 0.35, 0.78));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bilgiyi Doğrulama">
      <GridBg color="#f97316" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Bilgiyi Doğrulama</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Çok paylaşılması, doğru olduğu anlamına gelmez</text>
        </g>
      )}

      {/* Left social claim */}
      <g transform="translate(90, 205)" opacity={1}>
        <rect width="340" height="330" rx="24" fill="#fff7ed" fillOpacity="0.96" stroke="#ea580c" strokeWidth="3" />
        <text x="170" y="50" textAnchor="middle" fill="#c2410c" fontSize="20" fontWeight="800">SOSYAL MEDYA İDDİASI</text>
        <text x="170" y="135" textAnchor="middle" fontSize="64">📢</text>
        <text x="170" y="202" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="700">“10.000+ Paylaşım!”</text>
        <text x="170" y="242" textAnchor="middle" fill="#b91c1c" fontSize="18" fontWeight="700">Kaynak kontrol edilmedi</text>
      </g>

      {/* Center lens */}
      <g transform={`translate(565, 365) scale(${0.9 + lens * 0.1})`} opacity={1}>
        <circle r="68" fill="#ffffff" stroke="#ea580c" strokeWidth="5" />
        <text y="12" textAnchor="middle" fontSize="48">🔎</text>
        <text y="102" textAnchor="middle" fill="#9a3412" fontSize="18" fontWeight="700">Kaynağı Kontrol Et</text>
      </g>

      {/* Right official sources */}
      <g transform="translate(765, 175)" opacity={sources > 0.02 ? 1 : 0}>
        {[
          { name: 'AFAD', sub: 'Afet Bilgileri', color: '#ea580c', bg: '#fff7ed', y: 0 },
          { name: 'Sağlık Bakanlığı', sub: 'Sağlık Açıklamaları', color: '#059669', bg: '#ecfdf5', y: 145 },
          { name: 'BTK', sub: 'Dijital Güvenlik', color: '#0284c7', bg: '#f0f9ff', y: 290 },
        ].map((s) => (
          <g key={s.name} transform={`translate(0, ${s.y})`}>
            <rect width="420" height="118" rx="20" fill={s.bg} fillOpacity="0.96" stroke={s.color} strokeWidth="3" />
            <text x="28" y="52" fill={s.color} fontSize="26" fontWeight="800">🏛 {s.name}</text>
            <text x="28" y="88" fill="#334155" fontSize="19" fontWeight="600">{s.sub} • Resmî Kaynak</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/* Scene 10 — Nesnel, Öznel ve Yanlış Bilgiler */
export function Scene10InfoTypes({ progress, thumbnail }: PreviewSceneProps) {
  const c1 = easeOutBack(segment(progress, 0, 0.28));
  const c2 = easeOutBack(segment(progress, 0.22, 0.5));
  const c3 = easeOutBack(segment(progress, 0.44, 0.72));
  const focus = easeOutCubic(segment(progress, 0.75, 1));

  const cards = [
    { title: 'Nesnel Bilgi', icon: '🌵', text: '“Kaktüs çöl iklimine uyum sağlar.”', note: 'Kanıtla doğrulanır ✓', color: '#059669', bg: '#ecfdf5', p: c1, x: 75 },
    { title: 'Öznel Bilgi', icon: '🌷', text: '“Lale en güzel çiçektir.”', note: 'Kişisel görüş / beğeni', color: '#d97706', bg: '#fffbeb', p: c2, x: 465 },
    { title: 'Yanlış Bilgi', icon: '🍄', text: '“Mantarlar bitkidir.”', note: 'Gerçeğe aykırı ✕', color: '#dc2626', bg: '#fef2f2', p: c3, x: 855 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Nesnel, Öznel ve Yanlış Bilgiler">
      <GridBg color="#f59e0b" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Nesnel, Öznel ve Yanlış Bilgiler</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Yapay zekâya öncelikle doğrulanmış nesnel bilgiler verilir</text>
        </g>
      )}

      {cards.map((c, i) => (
        <g key={c.title} transform={`translate(${c.x}, 185) scale(${0.92 + c.p * 0.08})`} opacity={c.p > 0.02 ? 1 : 0}>
          <rect width="350" height="400" rx="26" fill={c.bg} fillOpacity="0.96" stroke={c.color} strokeWidth={i === 0 ? 3 + focus * 2.5 : 2.5} />
          <text x="175" y="54" textAnchor="middle" fill={c.color} fontSize="26" fontWeight="800">{c.title}</text>
          <text x="175" y="162" textAnchor="middle" fontSize="82">{c.icon}</text>
          <text x="175" y="255" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="700">{c.text}</text>
          <rect x="40" y="300" width="270" height="58" rx="14" fill="#ffffff" stroke={c.color} strokeWidth="2" />
          <text x="175" y="336" textAnchor="middle" fill={c.color} fontSize="18" fontWeight="800">{c.note}</text>
        </g>
      ))}
    </svg>
  );
}

/* Scene 11 — Bilgileri Kaydetme ve Düzenleme */
export function Scene11RecordingData({ progress, thumbnail }: PreviewSceneProps) {
  const tbl = easeOutCubic(segment(progress, 0.12, 0.45));
  const rows = easeOutCubic(segment(progress, 0.42, 0.8));
  const save = easeOutBack(segment(progress, 0.78, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bilgileri Kaydetme">
      <GridBg color="#2dd4bf" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Bilgileri Kaydetme ve Arşivleme</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Her satır bir veri kaydıdır: Bilgi • Kaynak • Erişim Tarihi</text>
        </g>
      )}

      {/* Table */}
      <g transform="translate(95, 175)" opacity={1}>
        <rect width="840" height="420" rx="24" fill="#f0fdfa" fillOpacity="0.96" stroke="#0d9488" strokeWidth="3" />
        <rect x="28" y="36" width="784" height="58" rx="12" fill="#0f766e" />
        <text x="170" y="73" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">Bilgi</text>
        <text x="455" y="73" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">Kaynak</text>
        <text x="700" y="73" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">Erişim Tarihi</text>

        {[
          ['Kaktüs çöle uyum sağlar', 'Bilimsel Kaynak', '21.12.2026'],
          ['Sera sıcaklığı: 24°C', 'Sensör Kaydı', '21.12.2026'],
          ['AFAD afet rehberi', 'Resmî Site', '20.12.2026'],
          ['BTK güvenlik duyurusu', 'Resmî Site', '19.12.2026'],
        ].map((r, i) => (
          <g key={r[0]} transform={`translate(28, ${114 + i * 70})`} opacity={rows > 0.02 ? 1 : 0}>
            <rect width="784" height="56" rx="10" fill="#ffffff" stroke="#99f6e4" strokeWidth="1.5" />
            <text x="20" y="35" fill="#0f172a" fontSize="18" fontWeight="700">{r[0]}</text>
            <text x="427" y="35" textAnchor="middle" fill="#0f766e" fontSize="18" fontWeight="700">{r[1]}</text>
            <text x="672" y="35" textAnchor="middle" fill="#475569" fontSize="18">{r[2]}</text>
          </g>
        ))}
      </g>

      {/* Archive folder */}
      <g transform={`translate(990, 270) scale(${0.9 + save * 0.1})`} opacity={save > 0.02 ? 1 : 0}>
        <rect width="205" height="225" rx="24" fill="#ccfbf1" fillOpacity="0.96" stroke="#0d9488" strokeWidth="3" />
        <text x="102" y="102" textAnchor="middle" fontSize="72">🗂</text>
        <text x="102" y="160" textAnchor="middle" fill="#134e4a" fontSize="22" fontWeight="800">Dijital Arşiv</text>
        <text x="102" y="190" textAnchor="middle" fill="#0f766e" fontSize="16" fontWeight="700">Düzenli Kayıt ✓</text>
      </g>
    </svg>
  );
}

/* Scene 12 — Verileri Grafiklerle Görselleştirme */
export function Scene12ChartsVisualization({ progress, thumbnail }: PreviewSceneProps) {
  const col = easeOutCubic(segment(progress, 0.12, 0.42));
  const bar = easeOutCubic(segment(progress, 0.35, 0.62));
  const pie = easeOutCubic(segment(progress, 0.56, 0.85));
  const warn = easeOutCubic(segment(progress, 0.8, 1));

  const data = [
    { label: 'Metin', val: 12, color: '#0284c7' },
    { label: 'Görsel', val: 18, color: '#9333ea' },
    { label: 'Ses', val: 8, color: '#db2777' },
    { label: 'Sayısal', val: 6, color: '#d97706' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Grafiklerle Görselleştirme">
      <GridBg color="#9333ea" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Grafiklerle Görselleştirme</text>
          <text y="32" fill="#6b21a8" fontSize="20" fontWeight="600">Sütun • Çubuk • Pasta Grafiği</text>
        </g>
      )}

      {/* Column chart */}
      <g transform="translate(80, 175)" opacity={1}>
        <rect width="340" height="330" rx="22" fill="#faf5ff" fillOpacity="0.96" stroke="#9333ea" strokeWidth="2.5" />
        <text x="170" y="42" textAnchor="middle" fill="#6b21a8" fontSize="22" fontWeight="800">Sütun Grafiği</text>
        {data.map((d, i) => {
          const h = (d.val / 18) * 180 * col;
          return (
            <g key={d.label} transform={`translate(${42 + i * 70}, 270)`}>
              <rect x="0" y={-h} width="44" height={h} rx="8" fill={d.color} />
              <text x="22" y={-h - 8} textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="700">{d.val}</text>
              <text x="22" y="24" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="600">{d.label}</text>
            </g>
          );
        })}
      </g>

      {/* Bar chart */}
      <g transform="translate(470, 175)" opacity={1}>
        <rect width="340" height="330" rx="22" fill="#f0f9ff" fillOpacity="0.96" stroke="#0284c7" strokeWidth="2.5" />
        <text x="170" y="42" textAnchor="middle" fill="#0369a1" fontSize="22" fontWeight="800">Çubuk Grafiği</text>
        {data.map((d, i) => {
          const w = (d.val / 18) * 200 * bar;
          return (
            <g key={d.label} transform={`translate(30, ${88 + i * 54})`}>
              <text x="0" y="22" fill="#334155" fontSize="15" fontWeight="700">{d.label}</text>
              <rect x="70" y="4" width={w} height="28" rx="7" fill={d.color} />
              <text x={78 + w} y="23" fill="#0f172a" fontSize="14" fontWeight="700">{d.val}</text>
            </g>
          );
        })}
      </g>

      {/* Pie chart */}
      <g transform="translate(860, 175)" opacity={1}>
        <rect width="340" height="330" rx="22" fill="#fdf2f8" fillOpacity="0.96" stroke="#db2777" strokeWidth="2.5" />
        <text x="170" y="42" textAnchor="middle" fill="#9d174d" fontSize="22" fontWeight="800">Pasta Grafiği</text>
        <g transform="translate(170, 190)">
          <circle r="84" fill="#f1f5f9" />
          <path d="M 0 0 L 0 -84 A 84 84 0 0 1 82 18 Z" fill="#9333ea" opacity={pie} />
          <path d="M 0 0 L 82 18 A 84 84 0 0 1 -50 67 Z" fill="#0284c7" opacity={pie} />
          <path d="M 0 0 L -50 67 A 84 84 0 0 1 -82 -18 Z" fill="#db2777" opacity={pie} />
          <path d="M 0 0 L -82 -18 A 84 84 0 0 1 0 -84 Z" fill="#d97706" opacity={pie} />
          <circle r="34" fill="#ffffff" />
          <text y="6" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="700">Toplam 44</text>
        </g>
      </g>

      {/* Warning banner */}
      <g transform="translate(210, 550)" opacity={warn > 0.02 ? 1 : 0}>
        <rect width="860" height="76" rx="18" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="2.5" />
        <text x="430" y="46" textAnchor="middle" fill="#92400e" fontSize="22" fontWeight="800">
          ⚠ Grafik oluşturmak veriyi doğrulamaz; önce veriyi doğrula!
        </text>
      </g>
    </svg>
  );
}
