import React from 'react';
import type { CustomSlideProps } from '../../../types';

const KEY_CONCEPTS = [
  { label: 'Yapay Zekâ', bg: '#eff6ff', border: '#93c5fd', text: '#1e3a8a', dot: '#2563eb' },
  { label: 'Girdi', bg: '#eef2ff', border: '#a5b4fc', text: '#312e81', dot: '#4f46e5' },
  { label: 'Etiketleme', bg: '#ecfdf5', border: '#6ee7b7', text: '#064e3b', dot: '#059669' },
  { label: 'Doğrulama', bg: '#fffbeb', border: '#fcd34d', text: '#78350f', dot: '#d97706' },
  { label: 'Pasta Grafiği', bg: '#fff1f2', border: '#fda4af', text: '#881337', dot: '#e11d48' },
];

export default function Slide01Cover({ slide, project, index, total }: CustomSlideProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-white via-slate-50 to-blue-50 p-6 sm:p-8 text-slate-900">
      {/* Üst vurgu çizgisi */}
      <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500" />

      {/* Üst kimlik satırı */}
      <div className="relative z-10 flex items-center justify-between gap-4 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-blue-200 bg-blue-100 px-3 py-1 text-xs font-extrabold text-blue-900">
            {project.gradeLabel}
          </span>
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-900">
            {project.subjectLabel}
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
            {project.unitLabel}
          </span>
        </div>
        <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-extrabold text-slate-700 shadow-sm">
          Kazanım: BTY.6.5.1
        </span>
      </div>

      {/* Orta ana içerik: Sol metin + Sağ Aydınlık SVG Akış */}
      <div className="relative z-10 grid flex-1 min-h-0 grid-cols-12 items-center gap-6 py-3">
        <div className="col-span-12 md:col-span-7 flex flex-col justify-center space-y-4">
          <span className="inline-flex w-fit items-center rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-800">
            Konu Anlatımı &amp; İnfografik Sunum
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-[1.1]">
            {slide.title}
          </h1>
          <p className="max-w-xl text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
            Yapay zekâ sistemlerinin öğrenme süreçlerinde ihtiyaç duyduğu girdi türlerini,
            veri kalitesini, bilgi doğrulama adımlarını ve veri görselleştirme yöntemlerini keşfedin.
          </p>

          <div className="pt-1">
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Öne Çıkan 5 Kavram
            </p>
            <div className="flex flex-wrap gap-2">
              {KEY_CONCEPTS.map((c) => (
                <span
                  key={c.label}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold"
                  style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.dot }} />
                  {c.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sağ Aydınlık SVG illüstrasyon */}
        <div className="col-span-12 md:col-span-5 flex h-full max-h-[340px] items-center justify-center">
          <svg
            viewBox="0 0 440 340"
            className="h-full w-full"
            role="img"
            aria-label="Ham veriden yapay zekâ kararına aydınlık veri akış diyagramı"
          >
            <rect
              x="6"
              y="6"
              width="428"
              height="328"
              rx="22"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="2"
            />

            {/* Bağlantı hatları */}
            <path d="M 116 74 L 184 146" stroke="#2563eb" strokeWidth="3" strokeDasharray="6 4" />
            <path d="M 116 170 L 184 170" stroke="#7c3aed" strokeWidth="3" strokeDasharray="6 4" />
            <path d="M 116 266 L 184 194" stroke="#059669" strokeWidth="3" strokeDasharray="6 4" />
            <path d="M 264 170 L 318 170" stroke="#d97706" strokeWidth="4" />
            <polygon points="316,162 332,170 316,178" fill="#d97706" />

            {/* Sol girdi kutuları */}
            <g>
              <rect x="22" y="46" width="94" height="56" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
              <text x="69" y="71" textAnchor="middle" fill="#1e3a8a" fontSize="13" fontWeight="900">METİN</text>
              <text x="69" y="88" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="700">Komut &amp; Soru</text>

              <rect x="22" y="142" width="94" height="56" rx="12" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2" />
              <text x="69" y="167" textAnchor="middle" fill="#4c1d95" fontSize="13" fontWeight="900">GÖRSEL</text>
              <text x="69" y="184" textAnchor="middle" fill="#7c3aed" fontSize="10" fontWeight="700">Fotoğraf &amp; Yüz</text>

              <rect x="22" y="238" width="94" height="56" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
              <text x="69" y="263" textAnchor="middle" fill="#064e3b" fontSize="13" fontWeight="900">SENSÖR</text>
              <text x="69" y="280" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">Sıcaklık &amp; Ses</text>
            </g>

            {/* Orta: Etiketleme & Doğrulama */}
            <g>
              <circle cx="222" cy="170" r="46" fill="#eef2ff" stroke="#4f46e5" strokeWidth="3" />
              <text x="222" y="164" textAnchor="middle" fill="#312e81" fontSize="12" fontWeight="900">ETİKETLE</text>
              <text x="222" y="182" textAnchor="middle" fill="#d97706" fontSize="11" fontWeight="900">&amp; DOĞRULA</text>
            </g>

            {/* Sağ: Yapay Zekâ */}
            <g>
              <rect x="332" y="114" width="88" height="112" rx="16" fill="#ecfdf5" stroke="#059669" strokeWidth="2.5" />
              <circle cx="376" cy="148" r="17" fill="#059669" />
              <path d="M 368 148 L 374 154 L 385 142" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <text x="376" y="185" textAnchor="middle" fill="#064e3b" fontSize="13" fontWeight="900">YAPAY</text>
              <text x="376" y="201" textAnchor="middle" fill="#064e3b" fontSize="13" fontWeight="900">ZEKÂ</text>
              <text x="376" y="216" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">Akıllı Karar</text>
            </g>

            <text x="220" y="318" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="800">
              Ham Veri → Girdi → Doğrulama → Güvenilir Öğrenme
            </text>
          </svg>
        </div>
      </div>

      {/* Alt bilgi */}
      <div className="relative z-10 flex items-center justify-between border-t border-slate-200 pt-2.5 text-xs font-semibold text-slate-500">
        <span>DersTakip.net · Aydınlık Tahta Sunumu</span>
        <span className="tabular-nums font-bold text-slate-700">{index + 1} / {total}</span>
      </div>
    </div>
  );
}
