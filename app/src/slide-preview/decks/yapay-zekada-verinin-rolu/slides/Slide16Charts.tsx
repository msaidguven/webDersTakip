import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide16Charts(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="6. Bölüm · Grafiklerle Kontrol">
      <div className="grid grid-cols-12 gap-5 items-center">
        <div className="col-span-12 lg:col-span-6 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border-2 border-blue-300 bg-blue-50 p-3.5">
              <span className="inline-block rounded-md bg-blue-600 px-2.5 py-0.5 text-xs font-black text-white">
                Sütun / Çubuk
              </span>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-800">
                Kategorilerdeki veri sayılarını karşılaştırıp eksik verileri gösterir.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-3.5">
              <span className="inline-block rounded-md bg-rose-600 px-2.5 py-0.5 text-xs font-black text-white">
                Pasta Grafiği
              </span>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-800">
                Kategorilerin bütün içindeki payını ve veri seti dengesini gösterir.
              </p>
            </div>
          </div>

          <div className="rounded-xl border-2 border-amber-300 bg-amber-50 px-4 py-2.5 text-xs sm:text-sm font-bold text-amber-950">
            <strong>Not:</strong> Grafik oluşturma işlemi verileri doğrulama adımının yerini tutmaz!
          </div>

          <div className="rounded-2xl border-2 border-teal-300 bg-teal-50 p-3.5">
            <p className="text-xs font-black text-teal-950">
              Düşün ve Yorumla (%90 Kedi – %10 Köpek):
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-800">
              Veri seti dengesiz olduğu için sistem köpekleri tanımakta zorlanır; daha fazla köpek fotoğrafı eklenmelidir.
            </p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 rounded-2xl border-2 border-slate-200 bg-white p-3.5">
          <svg
            viewBox="0 0 460 230"
            className="w-full h-auto"
            role="img"
            aria-label="Sütun grafiği ve yüzde 90 kedi yüzde 10 köpek pasta grafiği"
          >
            <rect x="8" y="8" width="214" height="214" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="115" y="32" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">SÜTUN GRAFİĞİ</text>
            <line x1="36" y1="180" x2="196" y2="180" stroke="#64748b" strokeWidth="2" />
            <rect x="56" y="60" width="46" height="120" rx="6" fill="#2563eb" />
            <text x="79" y="52" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="900">450</text>
            <text x="79" y="200" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="800">Kedi</text>

            <rect x="128" y="158" width="46" height="22" rx="4" fill="#e11d48" />
            <text x="151" y="150" textAnchor="middle" fill="#be123c" fontSize="12" fontWeight="900">50 (Eksik)</text>
            <text x="151" y="200" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="800">Köpek</text>

            <rect x="236" y="8" width="216" height="214" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="344" y="32" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">PASTA GRAFİĞİ</text>
            <circle cx="344" cy="114" r="56" fill="#2563eb" />
            <path d="M 344 114 L 344 58 A 56 56 0 0 1 376.9 68.7 Z" fill="#e11d48" stroke="#ffffff" strokeWidth="2.5" />
            <circle cx="344" cy="114" r="22" fill="#ffffff" />
            <text x="344" y="118" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="900">DENGESİZ</text>

            <rect x="254" y="190" width="12" height="12" rx="3" fill="#2563eb" />
            <text x="270" y="200" fill="#1e3a8a" fontSize="11.5" fontWeight="800">%90 Kedi</text>
            <rect x="352" y="190" width="12" height="12" rx="3" fill="#e11d48" />
            <text x="368" y="200" fill="#9f1239" fontSize="11.5" fontWeight="800">%10 Köpek</text>
          </svg>
        </div>
      </div>
    </SlideFrame>
  );
}
