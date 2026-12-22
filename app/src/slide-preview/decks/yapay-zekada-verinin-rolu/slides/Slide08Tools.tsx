import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

const RELIABLE_SOURCES = [
  {
    name: 'Resmî Kurum Web Siteleri',
    desc: 'Doğrulanıp onaylanmış güvenilir veriler sunar.',
    color: '#059669',
    bg: '#ecfdf5',
  },
  {
    name: 'Akademik Yayınlar & Üniversite Tezleri',
    desc: 'Bilimsel ve kanıta dayalı bilgiler içerir.',
    color: '#2563eb',
    bg: '#eff6ff',
  },
  {
    name: 'Kütüphane Kitapları & İstatistik Ekranları',
    desc: 'Sorgulanabilir, düzenli ve kalıcı veri kaynaklarıdır.',
    color: '#7c3aed',
    bg: '#f5f3ff',
  },
  {
    name: 'Anket Formları & Tablolama Programları',
    desc: 'Kendi verilerimizi toplamak, kaydetmek ve kategorize etmek için kullanılır.',
    color: '#0d9488',
    bg: '#f0fdfa',
  },
];

export default function Slide08Tools(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="4. Bölüm · Bilgiye Ulaşma Araçları">
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="grid flex-1 min-h-0 grid-cols-1 sm:grid-cols-2 gap-3.5">
          {RELIABLE_SOURCES.map((src) => (
            <div
              key={src.name}
              className="flex flex-col justify-center rounded-2xl border-2 p-4"
              style={{ borderColor: src.color, backgroundColor: src.bg }}
            >
              <span
                className="inline-block w-fit rounded-md px-2.5 py-0.5 text-[11px] font-black text-white"
                style={{ backgroundColor: src.color }}
              >
                Güvenilir Araç / Kaynak
              </span>
              <h3 className="mt-2 text-base font-black text-slate-900">{src.name}</h3>
              <p className="mt-1 text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                {src.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Alt uyarı şeridi: Arama Motorları & Yapay Zekâ Araçları */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3">
            <p className="text-xs font-black text-amber-900">İnternet Arama Motorları</p>
            <p className="mt-0.5 text-xs font-semibold text-amber-950">
              Bilgiye hızlı ulaşım sağlar ancak bilginin doğruluğunu garanti etmez.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-orange-300 bg-orange-50 px-4 py-3">
            <p className="text-xs font-black text-orange-900">Yapay Zekâ Araçları (Ön Bilgi)</p>
            <p className="mt-0.5 text-xs font-semibold text-orange-950">
              Ön bilgi sağlasa da ürettikleri bilgilerin mutlaka doğrulanması gerekir.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
