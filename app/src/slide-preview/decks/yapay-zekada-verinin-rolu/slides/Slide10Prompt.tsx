import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide10Prompt(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="3. Bölüm · Etkili Komut Verme">
      <div className="space-y-5">
        <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 px-5 py-3.5">
          <span className="text-xs font-black uppercase tracking-wider text-indigo-700">
            Düşün ve Değerlendir
          </span>
          <p className="mt-1 text-base sm:text-lg font-black text-slate-900">
            Sanal asistana &quot;Yarın gel&quot; yerine &quot;Yarın saat 14.00&apos;te kütüphaneye gel&quot; demek sonucu nasıl etkiler?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-5">
            <span className="inline-block rounded-lg bg-rose-600 px-3 py-1 text-xs font-black text-white">
              ✗ Eksik Komut
            </span>
            <p className="mt-3 text-xl font-black text-rose-950">&quot;Yarın gel&quot;</p>
            <p className="mt-2 text-sm font-medium text-rose-900 leading-relaxed">
              Zaman ve konum detayları eksik olduğu için belirsizlik yaratır; yapay zekâ doğru
              planlama yapamaz.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-5">
            <span className="inline-block rounded-lg bg-emerald-600 px-3 py-1 text-xs font-black text-white">
              ✓ Net ve Eksiksiz Komut
            </span>
            <p className="mt-3 text-xl font-black text-emerald-950">
              &quot;Yarın saat 14.00&apos;te kütüphaneye gel&quot;
            </p>
            <p className="mt-2 text-sm font-medium text-emerald-900 leading-relaxed">
              Zaman ve konum içeren net ifade, yapay zekânın doğru işlem yapmasını ve yüksek
              başarı üretmesini sağlar.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
