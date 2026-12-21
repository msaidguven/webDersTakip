'use client';
import React from 'react';
import { easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';

function GridBg({ color = '#34d399' }: { color?: string }) {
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

/* Scene 05 — Veri Kalitesi Neden Önemlidir? */
export function Scene05DataQuality({ progress, thumbnail }: PreviewSceneProps) {
  const left = easeOutCubic(segment(progress, 0, 0.28));
  const right = easeOutCubic(segment(progress, 0.18, 0.46));
  const pillars = easeOutBack(segment(progress, 0.65, 0.96));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Veri Kalitesi">
      <GridBg color="#34d399" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Veri Kalitesi Neden Önemlidir?</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Kaliteli Veri = Daha Güvenilir Sonuç</text>
        </g>
      )}

      {/* Left: Quality */}
      <g transform="translate(80, 150)" opacity={1}>
        <rect width="530" height="330" rx="24" fill="#ecfdf5" fillOpacity="0.96" stroke="#10b981" strokeWidth="3" />
        <text x="265" y="44" textAnchor="middle" fill="#047857" fontSize="24" fontWeight="800">✓ Kaliteli Veri Seti</text>
        {['Farklı açılar', 'Farklı ışıklar', 'Doğru etiketler'].map((label, i) => (
          <g key={label} transform={`translate(${32 + i * 160}, 78)`}>
            <rect width="144" height="120" rx="14" fill="#ffffff" stroke="#34d399" strokeWidth="2" />
            <text x="72" y="68" textAnchor="middle" fontSize="42">🌿</text>
            <text x="72" y="102" textAnchor="middle" fill="#065f46" fontSize="14" fontWeight="700">{label}</text>
          </g>
        ))}
        <rect x="85" y="232" width="360" height="62" rx="16" fill="#059669" />
        <text x="265" y="271" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">Sonuç: Doğru Tanıma</text>
      </g>

      {/* Right: Poor */}
      <g transform="translate(670, 150)" opacity={1}>
        <rect width="530" height="330" rx="24" fill="#fef2f2" fillOpacity="0.96" stroke="#ef4444" strokeWidth="3" />
        <text x="265" y="44" textAnchor="middle" fill="#b91c1c" fontSize="24" fontWeight="800">✕ Kalitesiz Veri Seti</text>
        {['Bulanık', 'Tekrarlı', 'Yanlış etiket'].map((label, i) => (
          <g key={label} transform={`translate(${32 + i * 160}, 78)`}>
            <rect width="144" height="120" rx="14" fill="#ffffff" stroke="#f87171" strokeWidth="2" />
            <text x="72" y="68" textAnchor="middle" fontSize="42" opacity="0.6">🥀</text>
            <text x="72" y="102" textAnchor="middle" fill="#7f1d1d" fontSize="14" fontWeight="700">{label}</text>
          </g>
        ))}
        <rect x="85" y="232" width="360" height="62" rx="16" fill="#dc2626" />
        <text x="265" y="271" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">Sonuç: Hatalı Tanıma</text>
      </g>

      {/* Bottom 3 pillars */}
      <g transform="translate(115, 525)" opacity={pillars > 0.02 ? 1 : 0}>
        {[
          { title: '1. Doğruluk', desc: 'Gerçeği yansıtmalı', color: '#059669', bg: '#ecfdf5' },
          { title: '2. Çeşitlilik', desc: 'Farklı koşullar olmalı', color: '#0284c7', bg: '#f0f9ff' },
          { title: '3. Güncellik', desc: 'Bugünkü durumu yansıtmalı', color: '#d97706', bg: '#fffbeb' },
        ].map((p, i) => (
          <g key={p.title} transform={`translate(${i * 365}, 0)`}>
            <rect width="320" height="118" rx="18" fill={p.bg} fillOpacity="0.96" stroke={p.color} strokeWidth="2.5" />
            <text x="160" y="48" textAnchor="middle" fill={p.color} fontSize="24" fontWeight="800">{p.title}</text>
            <text x="160" y="84" textAnchor="middle" fill="#334155" fontSize="18" fontWeight="600">{p.desc}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/* Scene 06 — Veri Miktarı ve Etkili Komutlar */
export function Scene06QuantityAndPrompts({ progress, thumbnail }: PreviewSceneProps) {
  const dataBar = easeOutCubic(segment(progress, 0, 0.42));
  const vague = easeOutCubic(segment(progress, 0.5, 0.68));
  const clear = easeOutCubic(segment(progress, 0.64, 0.92));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Veri Miktarı ve Komutlar">
      <GridBg color="#fbbf24" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Eğitim Veri Seti ve Net Komutlar</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Doğru etiketlenmiş daha fazla veri + açık komutlar</text>
        </g>
      )}

      {/* Left: Dataset comparison */}
      <g transform="translate(80, 165)">
        <rect width="530" height="440" rx="24" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="2.5" />
        <text x="265" y="46" textAnchor="middle" fill="#b45309" fontSize="24" fontWeight="800">EĞİTİM VERİ SETİ</text>

        <text x="50" y="130" fill="#334155" fontSize="20" fontWeight="700">100 Örnek</text>
        <rect x="50" y="148" width={Math.max(12, 65 * dataBar)} height="48" rx="10" fill="#94a3b8" />

        <text x="50" y="258" fill="#78350f" fontSize="22" fontWeight="800">500.000 Doğru Etiketli Örnek</text>
        <rect x="50" y="276" width={430 * dataBar} height="56" rx="12" fill="#d97706" />

        <text x="265" y="388" textAnchor="middle" fill="#475569" fontSize="17" fontWeight="600">Yanlış etiketli çok veri başarı sağlamaz.</text>
      </g>

      {/* Right: Prompt comparison */}
      <g transform="translate(670, 165)">
        <rect width="530" height="440" rx="24" fill="#f8fafc" fillOpacity="0.96" stroke="#cbd5e1" strokeWidth="2.5" />
        <text x="265" y="46" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800">KOMUT KARŞILAŞTIRMASI</text>

        <g transform="translate(36, 86)" opacity={vague > 0.02 ? 1 : 0}>
          <rect width="458" height="126" rx="18" fill="#fef2f2" stroke="#ef4444" strokeWidth="2.5" />
          <text x="26" y="42" fill="#b91c1c" fontSize="18" fontWeight="700">✕ Eksik Komut</text>
          <text x="26" y="84" fill="#0f172a" fontSize="28" fontWeight="800">“Yarın gel”</text>
          <text x="26" y="112" fill="#7f1d1d" fontSize="15" fontWeight="600">Saat yok • Konum yok</text>
        </g>

        <g transform="translate(36, 246)" opacity={clear > 0.02 ? 1 : 0}>
          <rect width="458" height="150" rx="18" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
          <text x="26" y="42" fill="#047857" fontSize="18" fontWeight="700">✓ Açık ve Net Komut</text>
          <text x="26" y="82" fill="#0f172a" fontSize="22" fontWeight="800">“Yarın saat 14.00&apos;te</text>
          <text x="26" y="112" fill="#0f172a" fontSize="22" fontWeight="800">kütüphaneye gel”</text>
          <text x="26" y="138" fill="#065f46" fontSize="15" fontWeight="600">🕒 Zaman belli • 📍 Konum belli</text>
        </g>
      </g>
    </svg>
  );
}

/* Scene 07 — Bilgiye Ulaşma Araçları */
export function Scene07ResearchTools({ progress, thumbnail }: PreviewSceneProps) {
  const tools = [
    { label: 'Arama Motorları', icon: '🔍', color: '#0284c7', bg: '#f0f9ff' },
    { label: 'Resmî Kurumlar', icon: '🏛', color: '#059669', bg: '#ecfdf5' },
    { label: 'Akademik Yayınlar', icon: '📄', color: '#7c3aed', bg: '#f5f3ff' },
    { label: 'Üniversite Tezleri', icon: '🎓', color: '#2563eb', bg: '#eff6ff' },
    { label: 'Kütüphaneler', icon: '📚', color: '#d97706', bg: '#fffbeb' },
    { label: 'İstatistik Ekranları', icon: '📊', color: '#0891b2', bg: '#ecfeff' },
    { label: 'Anket Formları', icon: '📝', color: '#db2777', bg: '#fdf2f8' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bilgiye Ulaşma Araçları">
      <GridBg color="#0284c7" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Bilgiye Ulaşma Araçları</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Konuya uygun aracı seç, tek kaynakla yetinme</text>
        </g>
      )}

      {tools.map((t, idx) => {
        const p = easeOutBack(segment(progress, idx * 0.12, idx * 0.12 + 0.24));
        const row = idx < 4 ? 0 : 1;
        const col = row === 0 ? idx : idx - 4;
        const startX = row === 0 ? 110 : 250;
        const x = startX + col * 270;
        const y = 205 + row * 210;
        return (
          <g key={t.label} transform={`translate(${x}, ${y}) scale(${0.92 + p * 0.08})`} opacity={p > 0.02 ? 1 : 0}>
            <rect width="240" height="158" rx="22" fill={t.bg} fillOpacity="0.96" stroke={t.color} strokeWidth="2.5" />
            <text x="120" y="72" textAnchor="middle" fontSize="46">{t.icon}</text>
            <text x="120" y="122" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="700">{t.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* Scene 08 — Arama Yöntemleri ve Veri Düzenleme */
export function Scene08SearchAndTable({ progress, thumbnail }: PreviewSceneProps) {
  const s1 = easeOutCubic(segment(progress, 0, 0.22));
  const s2 = easeOutCubic(segment(progress, 0.2, 0.42));
  const tbl = easeOutCubic(segment(progress, 0.4, 0.7));
  const rows = easeOutCubic(segment(progress, 0.65, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Arama ve Veri Düzenleme">
      <GridBg color="#60a5fa" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Anahtar Kelime ve Tablolama</text>
          <text y="32" fill="#1e3a5f" fontSize="20">Doğru arama yap, satır ve sütunlarla düzenli kaydet</text>
        </g>
      )}

      {/* Left: Search */}
      <g transform="translate(75, 165)">
        <rect width="500" height="445" rx="24" fill="#eff6ff" fillOpacity="0.96" stroke="#2563eb" strokeWidth="2.5" />
        <text x="250" y="44" textAnchor="middle" fill="#1e40af" fontSize="22" fontWeight="800">ARAMA EKRANI</text>

        <g transform="translate(30, 80)" opacity={1}>
          <rect width="440" height="58" rx="14" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
          <text x="20" y="36" fill="#7f1d1d" fontSize="20" fontWeight="700">🔍 girdi</text>
          <text x="415" y="36" textAnchor="end" fill="#b91c1c" fontSize="16" fontWeight="700">Çok genel</text>
        </g>

        <g transform="translate(30, 178)" opacity={s2 > 0.02 ? 1 : 0}>
          <rect width="440" height="62" rx="14" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
          <text x="20" y="39" fill="#0f172a" fontSize="20" fontWeight="800">🔍 yapay zekâ girdi türleri</text>
          <text x="220" y="96" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="700">✓ Konuyla doğrudan ilgili sonuçlar</text>
        </g>
      </g>

      {/* Right: Spreadsheet */}
      <g transform="translate(615, 165)" opacity={1}>
        <rect width="590" height="445" rx="24" fill="#ecfdf5" fillOpacity="0.96" stroke="#059669" strokeWidth="2.5" />
        <text x="295" y="44" textAnchor="middle" fill="#047857" fontSize="22" fontWeight="800">TABLOLAMA PROGRAMI</text>

        <g transform="translate(28, 76)">
          <rect width="534" height="52" rx="8" fill="#059669" />
          <text x="88" y="33" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">Girdi Türü</text>
          <text x="267" y="33" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">Örnek</text>
          <text x="445" y="33" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800">Kaynak</text>

          {[
            ['Metin', 'Sohbet komutu', 'Ders Kitabı'],
            ['Görsel', 'Bitki fotoğrafı', 'Araştırma Notu'],
            ['Ses', 'Sesli asistan', 'Resmî Site'],
            ['Sensör', '24°C sıcaklık', 'Ölçüm Kaydı'],
          ].map((r, i) => (
            <g key={r[0]} transform={`translate(0, ${60 + i * 64})`} opacity={rows > 0.02 ? 1 : 0}>
              <rect width="534" height="54" rx="8" fill="#ffffff" stroke="#a7f3d0" strokeWidth="1.5" />
              <text x="88" y="34" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700">{r[0]}</text>
              <text x="267" y="34" textAnchor="middle" fill="#334155" fontSize="16">{r[1]}</text>
              <text x="445" y="34" textAnchor="middle" fill="#0369a1" fontSize="16" fontWeight="600">{r[2]}</text>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
