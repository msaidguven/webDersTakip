'use client';
import React from 'react';
import { easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AnatoliaOutline } from './Scene01To04';

/* Scene 13 — Kuvâ-yı Millîye */
export function Scene13KuvayiMilliye({ progress, thumbnail }: PreviewSceneProps) {
  const mapP = easeOutCubic(segment(progress, 0, 0.35));
  const unitP = easeOutBack(segment(progress, 0.32, 0.72));
  const badgeP = easeOutCubic(segment(progress, 0.68, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kuvâ-yı Millîye: Halkın Silahlı Direnişi">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Kuvâ-yı Millîye: Halkın Silahlı Direnişi</text>
          <text y="32" fill="#92400e" fontSize="20" fontWeight="600">Düzenli ordu değil • Bölgesel ve düzensiz silahlı birlikler</text>
        </g>
      )}

      <g transform="translate(90, 175)" opacity={1}>
        <rect width="460" height="390" rx="22" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="2.5" />
        <text x="230" y="64" textAnchor="middle" fill="#b45309" fontSize="26" fontWeight="900">KUVÂ-YI MİLLÎYE</text>
        {[
          'Ordunun terhis edilmesinden sonra doğdu',
          'Bölgesel ve düzensiz silahlı birliklerdir',
          'Halkın yardımı ve desteğiyle mücadele etti',
          'İşgallere karşı ilk silahlı direniş gücüdür',
        ].map((line, i) => (
          <g key={line} transform={`translate(34, ${120 + i * 62})`} opacity={badgeP}>
            <circle cx="8" cy="-5" r="5" fill="#d97706" />
            <text x="26" y="0" fill="#0f172a" fontSize="18" fontWeight="600">{line}</text>
          </g>
        ))}
      </g>

      <g transform="translate(570, 165)" opacity={1}>
        <AnatoliaOutline fill="#253328" fillOpacity={0.75} stroke="#fbbf24" strokeWidth={2.5} />
        {[
          { x: 165, y: 270, l: 'Batı Cephesi' },
          { x: 350, y: 340, l: 'Güney Cephesi' },
          { x: 560, y: 225, l: 'Doğu Bölgesi' },
        ].map((u) => (
          <g key={u.l}>
            <circle cx={u.x} cy={u.y} r="18" fill="#fbbf24" fillOpacity="0.28" stroke="#fbbf24" strokeWidth="2.5" />
            <circle cx={u.x} cy={u.y} r="6" fill="#fef3c7" />
            <text x={u.x} y={u.y - 24} textAnchor="middle" fill="#fef3c7" fontSize="15" fontWeight="800">{u.l}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/* Scene 14 — Üç Farklı Tutum, Tek Bir Vatan */
export function Scene14Comparison({ progress, thumbnail }: PreviewSceneProps) {
  const c1 = easeOutBack(segment(progress, 0, 0.35));
  const c2 = easeOutBack(segment(progress, 0.25, 0.6));
  const c3 = easeOutBack(segment(progress, 0.5, 0.85));

  const cards = [
    {
      x: 80,
      title: 'İSTANBUL HÜKÛMETİ',
      badge: 'Damat Ferit Paşa',
      color: '#d97706',
      bg: '#fffbeb',
      items: ['Teslimiyetçi', 'Uzlaşmacı', 'Pasif politika'],
      p: c1,
    },
    {
      x: 460,
      title: 'MUSTAFA KEMAL',
      badge: 'Liderlik',
      color: '#0284c7',
      bg: '#f0f9ff',
      items: ['Bağımsızlık yanlısı', 'Kararlı duruş', 'Millî Mücadele'],
      p: c2,
    },
    {
      x: 840,
      title: 'TÜRK HALKI',
      badge: 'Toplumsal Tepki',
      color: '#059669',
      bg: '#ecfdf5',
      items: ['Mitingler', 'Cemiyetler', 'Kuvâ-yı Millîye'],
      p: c3,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Üç Farklı Tutum, Tek Bir Vatan">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Üç Farklı Tutum, Tek Bir Vatan</text>
          <text y="32" fill="#1e3a5f" fontSize="20" fontWeight="600">Mondros&apos;un uygulanmasına verilen tepkilerin karşılaştırması</text>
        </g>
      )}

      {cards.map((c) => (
        <g key={c.title} transform={`translate(${c.x}, ${175 + (1 - c.p) * 30})`} opacity={1}>
          <rect width="360" height="410" rx="22" fill={c.bg} fillOpacity="0.96" stroke={c.color} strokeWidth="3" />
          <rect x="28" y="28" width="304" height="40" rx="12" fill={c.color} />
          <text x="180" y="54" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">{c.badge}</text>
          <text x="180" y="114" textAnchor="middle" fill="#0f172a" fontSize="23" fontWeight="900">{c.title}</text>
          <line x1="44" y1="138" x2="316" y2="138" stroke={c.color} strokeWidth="1.5" opacity="0.4" />
          {c.items.map((item, idx) => (
            <g key={item} transform={`translate(180, ${205 + idx * 64})`}>
              <rect x="-126" y="-22" width="252" height="44" rx="12" fill="#ffffff" stroke={c.color} strokeWidth="1.5" />
              <text y="6" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="700">{item}</text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

/* Scene 15 — Sen Olsan Ne Yapardın? */
export function Scene15Reflection({ progress, thumbnail }: PreviewSceneProps) {
  const qP = easeOutBack(segment(progress, 0, 0.4));
  const oP = easeOutCubic(segment(progress, 0.38, 0.8));
  const hiP = easeOutCubic(segment(progress, 0.72, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sen Olsan Ne Yapardın?">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Sen Olsan Ne Yapardın?</text>
          <text y="32" fill="#5b21b6" fontSize="20" fontWeight="600">Tarihî olayları yorumlayalım</text>
        </g>
      )}

      <g transform="translate(180, 155)" opacity={1}>
        <rect width="920" height="150" rx="22" fill="#f5f3ff" fillOpacity="0.96" stroke="#7c3aed" strokeWidth="3" />
        <text x="460" y="64" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="800">
          Ülken işgal ediliyor, yönetim sessiz kalmanı istiyor.
        </text>
        <text x="460" y="108" textAnchor="middle" fill="#5b21b6" fontSize="24" fontWeight="700">
          Sen olsan hangi yolu seçerdin?
        </text>
      </g>

      {[
        { x: 120, label: 'Sessiz Kalmak', color: '#64748b', bg: '#f8fafc', active: false },
        { x: 470, label: 'Uzlaşma Beklemek', color: '#d97706', bg: '#fffbeb', active: false },
        { x: 820, label: 'Direnişe Katılmak', color: '#059669', bg: '#ecfdf5', active: true },
      ].map((opt) => (
        <g key={opt.label} transform={`translate(${opt.x}, 365)`} opacity={1}>
          <rect
            width="340"
            height="170"
            rx="22"
            fill={opt.active && hiP > 0.2 ? '#d1fae5' : opt.bg}
            stroke={opt.color}
            strokeWidth={opt.active && hiP > 0.2 ? 4 : 2.5}
          />
          <text x="170" y="96" textAnchor="middle" fill="#0f172a" fontSize="25" fontWeight="800">
            {opt.label}
          </text>
          {opt.active && (
            <text x="170" y="136" textAnchor="middle" fill="#047857" fontSize="17" fontWeight="700" opacity={hiP}>
              Bağımsızlık mücadelesi
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

/* Scene 16 — Konu Özeti ve Kapanış */
export function Scene16Summary({ progress, thumbnail }: PreviewSceneProps) {
  const b1 = easeOutCubic(segment(progress, 0, 0.35));
  const b2 = easeOutCubic(segment(progress, 0.3, 0.65));
  const b3 = easeOutCubic(segment(progress, 0.6, 0.92));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Mondros'tan Millî Direnişe">
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Mondros&apos;tan Millî Direnişe</text>
          <text y="30" fill="#0f4c5c" fontSize="20" fontWeight="600">Önemli bilgiler ve tarihî bağlantılar</text>
        </g>
      )}

      {/* Row 1: Key Articles */}
      <g transform="translate(80, 130)" opacity={1}>
        <text x="0" y="24" fill="#0f4c5c" fontSize="18" fontWeight="800">ÖNEMLİ MADDELER</text>
        {[
          { x: 0, m: '5. Madde', d: 'Ordunun terhisi' },
          { x: 285, m: '7. Madde', d: 'Genel işgal tehlikesi' },
          { x: 570, m: '12. Madde', d: 'Ulaşım / haberleşme' },
          { x: 855, m: '24. Madde', d: 'Vilayet-i Sitte (6 il)' },
        ].map((a) => (
          <g key={a.m} transform={`translate(${a.x}, 42)`}>
            <rect width="265" height="96" rx="16" fill="#f0f9ff" fillOpacity="0.96" stroke="#0284c7" strokeWidth="2.5" />
            <text x="20" y="38" fill="#0369a1" fontSize="20" fontWeight="900">{a.m}</text>
            <text x="20" y="70" fill="#334155" fontSize="17" fontWeight="600">{a.d}</text>
          </g>
        ))}
      </g>

      {/* Row 2: Chronology */}
      <g transform="translate(80, 300)" opacity={b2 > 0.02 ? 1 : 0}>
        <text x="0" y="24" fill="#9a3412" fontSize="18" fontWeight="800">İŞGAL KRONOLOJİSİ</text>
        <line x1="20" y1="86" x2="1100" y2="86" stroke="#fb923c" strokeWidth="4" />
        {[
          { x: 90, t: '3 Kas 1918', l: 'Musul' },
          { x: 390, t: '13 Kas 1918', l: 'İstanbul' },
          { x: 690, t: '18 Oca 1919', l: 'Paris' },
          { x: 990, t: '15 May 1919', l: 'İzmir (Hasan Tahsin)' },
        ].map((ev) => (
          <g key={ev.l} transform={`translate(${ev.x}, 86)`}>
            <circle r="10" fill="#fb923c" stroke="#fff" strokeWidth="2" />
            <text y="34" textAnchor="middle" fill="#9a3412" fontSize="16" fontWeight="800">{ev.t}</text>
            <text y="58" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="800">{ev.l}</text>
          </g>
        ))}
      </g>

      {/* Row 3: Attitudes */}
      <g transform="translate(80, 480)" opacity={b3 > 0.02 ? 1 : 0}>
        <text x="0" y="24" fill="#065f46" fontSize="18" fontWeight="800">ÜÇ FARKLI TUTUM</text>
        {[
          { x: 0, title: 'İstanbul Hükûmeti', desc: 'Teslimiyetçi • Uzlaşmacı • Pasif', color: '#d97706', bg: '#fffbeb' },
          { x: 385, title: 'Mustafa Kemal', desc: 'Bağımsızlık • Millî Mücadele', color: '#0284c7', bg: '#f0f9ff' },
          { x: 770, title: 'Türk Halkı', desc: 'Miting • Cemiyet • Kuvâ-yı Millîye', color: '#059669', bg: '#ecfdf5' },
        ].map((t) => (
          <g key={t.title} transform={`translate(${t.x}, 40)`}>
            <rect width="350" height="106" rx="16" fill={t.bg} fillOpacity="0.96" stroke={t.color} strokeWidth="2.5" />
            <text x="24" y="42" fill={t.color} fontSize="20" fontWeight="900">{t.title}</text>
            <text x="24" y="76" fill="#334155" fontSize="17" fontWeight="600">{t.desc}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}
