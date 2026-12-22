import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide04DataVsInput(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="1. Bölüm · Veri ve Girdi">
      <div className="grid grid-cols-12 gap-5 items-center">
        <div className="col-span-12 lg:col-span-7 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border-2 border-slate-300 bg-white p-4">
              <span className="inline-block rounded-lg bg-slate-700 px-3 py-1 text-xs font-black text-white">
                Veri (Ham Bilgi)
              </span>
              <p className="mt-3 text-sm font-medium text-slate-700 leading-relaxed">
                Yapay zekâ sistemlerini besleyen, henüz sisteme yüklenmemiş ham bilgi veya ölçüm değerleridir.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-blue-400 bg-blue-50 p-4">
              <span className="inline-block rounded-lg bg-blue-600 px-3 py-1 text-xs font-black text-white">
                Girdi (Sisteme Aktarılan)
              </span>
              <p className="mt-3 text-sm font-medium text-slate-800 leading-relaxed">
                Ham veri öğrenme ve sonuç üretme amacıyla sisteme aktarıldığında{' '}
                <strong>girdi</strong> adını alır.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-indigo-300 bg-indigo-50 p-4">
            <p className="text-xs font-black uppercase tracking-wider text-indigo-800">
              Karşılaştır · Soru ve Cevap
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              Girdi ve veri terimlerinin işlevsel farkı nedir?
            </p>
            <p className="mt-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 border border-indigo-200">
              Ham hâlde duran ölçüm değerleri <strong>veridir</strong>. Bu değerler işlenmek üzere
              yapay zekâ sistemine yüklendiğinde <strong>girdi</strong> adını alır.
            </p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 rounded-2xl border-2 border-slate-200 bg-white p-4">
          <svg
            viewBox="0 0 360 280"
            className="w-full h-auto max-h-[340px]"
            role="img"
            aria-label="Ham veriden girdiye ve yapay zekâya dönüşüm şeması"
          >
            <rect x="30" y="14" width="300" height="66" rx="14" fill="#f1f5f9" stroke="#64748b" strokeWidth="2.5" />
            <text x="180" y="40" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="900">1. HAM VERİ</text>
            <text x="180" y="62" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">24°C ölçüm · kedi.jpg</text>

            <path d="M 180 80 L 180 106" stroke="#2563eb" strokeWidth="4" />
            <polygon points="172,102 180,114 188,102" fill="#2563eb" />

            <rect x="30" y="114" width="300" height="66" rx="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.5" />
            <text x="180" y="140" textAnchor="middle" fill="#1e3a8a" fontSize="15" fontWeight="900">2. GİRDİ</text>
            <text x="180" y="162" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="700">Sisteme yüklendi ✓</text>

            <path d="M 180 180 L 180 206" stroke="#4f46e5" strokeWidth="4" />
            <polygon points="172,202 180,214 188,202" fill="#4f46e5" />

            <rect x="30" y="214" width="300" height="56" rx="14" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.5" />
            <text x="180" y="238" textAnchor="middle" fill="#312e81" fontSize="15" fontWeight="900">3. YAPAY ZEKÂ</text>
            <text x="180" y="256" textAnchor="middle" fill="#4338ca" fontSize="12" fontWeight="700">Öğrenir ve karar verir</text>
          </svg>
        </div>
      </div>
    </SlideFrame>
  );
}
