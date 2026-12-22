import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

const TOOLS = [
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
    desc: 'Sorgulanabilir ve kalıcı referans kaynaklarıdır.',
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

export default function Slide11Tools(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="4. Bölüm · Bilgi Toplama Araçları">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {TOOLS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border-2 p-4"
              style={{ borderColor: t.color, backgroundColor: t.bg }}
            >
              <h3 className="text-base font-black text-slate-900">{t.name}</h3>
              <p className="mt-1.5 text-sm font-medium text-slate-700">{t.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3">
            <p className="text-xs font-black text-amber-900">İnternet Arama Motorları</p>
            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-amber-950">
              Hızlı bilgi sunar ancak doğruluğunu garanti etmez.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-orange-300 bg-orange-50 px-4 py-3">
            <p className="text-xs font-black text-orange-900">Yapay Zekâ Araçları</p>
            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-orange-950">
              Ön bilgi sağlasa da ürettikleri bilgilerin doğrulanması gerekir.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
