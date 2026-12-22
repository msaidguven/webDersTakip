import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide18Discussion(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="Kapanış Etkinliği">
      <div className="space-y-3.5">
        <div className="rounded-2xl border-2 border-blue-300 bg-blue-50 px-5 py-3">
          <span className="inline-block rounded-md bg-blue-600 px-2.5 py-0.5 text-[10px] font-black uppercase text-white">
            Düşün ve Yorumla · Sınıf Tartışması
          </span>
          <h3 className="mt-1 text-base sm:text-lg font-black text-slate-900">
            &quot;Sence bir yapay zekâ sisteminin hatalı kararlar vermesinde en büyük pay{' '}
            <span className="text-rose-700">yanlış verilere</span> mi yoksa{' '}
            <span className="text-amber-700">eksik veri miktarına</span> mı aittir?&quot;
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch">
          <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-3.5">
            <span className="inline-block rounded-md bg-rose-600 px-2 py-0.5 text-[10px] font-black text-white">
              1. BAKIŞ AÇISI
            </span>
            <h4 className="mt-1.5 text-sm font-black text-rose-950">Yanlış / Kirli Veriler</h4>
            <p className="mt-1 text-xs font-medium text-slate-800 leading-relaxed">
              Doğrulanmamış, öznel veya yanlış etiketli veriler sisteme hatalı kurallar öğretir.
            </p>
          </div>

          <div className="flex items-center justify-center rounded-2xl border-2 border-slate-200 bg-white p-2">
            <svg viewBox="0 0 300 140" className="w-full max-w-[260px] h-auto" role="img" aria-label="Yanlış veri ve eksik veri terazisi">
              <rect x="145" y="16" width="10" height="96" rx="5" fill="#334155" />
              <rect x="100" y="108" width="100" height="10" rx="5" fill="#0f172a" />
              <line x1="46" y1="32" x2="254" y2="32" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
              <circle cx="150" cy="32" r="8" fill="#2563eb" />
              <rect x="16" y="56" width="76" height="36" rx="8" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2" />
              <text x="54" y="78" textAnchor="middle" fill="#9f1239" fontSize="11" fontWeight="900">YANLIŞ VERİ</text>
              <rect x="208" y="56" width="76" height="36" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
              <text x="246" y="78" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="900">EKSİK VERİ</text>
              <text x="150" y="133" textAnchor="middle" fill="#065f46" fontSize="10.5" fontWeight="900">
                Çözüm: Doğru + Yeterli + Çeşitli Veri
              </text>
            </svg>
          </div>

          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-3.5">
            <span className="inline-block rounded-md bg-amber-600 px-2 py-0.5 text-[10px] font-black text-white">
              2. BAKIŞ AÇISI
            </span>
            <h4 className="mt-1.5 text-sm font-black text-amber-950">Eksik / Dengesiz Miktar</h4>
            <p className="mt-1 text-xs font-medium text-slate-800 leading-relaxed">
              Veriler doğru olsa bile sayı azsa veya tek taraflıysa sistem farklı durumları tanıyamaz.
            </p>
          </div>
        </div>

        <div className="rounded-xl border-2 border-emerald-400 bg-emerald-50 px-4 py-2.5">
          <p className="text-xs sm:text-sm font-bold text-emerald-950">
            <strong>Ortak Çıkarım:</strong> Güvenilir yapay zekâ için veriler hem{' '}
            <span className="underline">nesnel/resmî olarak doğrulanmış</span> hem de{' '}
            <span className="underline">yeterli, dengeli ve çeşitli</span> olmalıdır.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}
