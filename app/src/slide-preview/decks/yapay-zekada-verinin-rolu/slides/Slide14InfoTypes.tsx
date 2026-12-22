import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide14InfoTypes(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="5. Bölüm · Bilgi Türlerini Ayrıştırma">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-4">
            <span className="inline-block rounded-lg bg-emerald-600 px-3 py-1 text-xs font-black text-white">
              ✓ NESNEL BİLGİ
            </span>
            <p className="mt-2.5 text-sm font-medium text-slate-800 leading-relaxed">
              Kişisel düşüncelerden bağımsız, kanıtlanabilir gerçeklerdir.
            </p>
            <p className="mt-3 rounded-xl bg-white p-3 text-xs sm:text-sm font-bold text-emerald-900 border border-emerald-200">
              &quot;Kaktüs çöl iklimine uyum sağlar.&quot;
            </p>
          </div>

          <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-4">
            <span className="inline-block rounded-lg bg-amber-600 px-3 py-1 text-xs font-black text-white">
              ✗ ÖZNEL BİLGİ
            </span>
            <p className="mt-2.5 text-sm font-medium text-slate-800 leading-relaxed">
              Kişisel görüş, yorum ve beğenileri yansıtır.
            </p>
            <p className="mt-3 rounded-xl bg-white p-3 text-xs sm:text-sm font-bold text-amber-900 border border-amber-200">
              &quot;Lale en güzel çiçektir.&quot;
            </p>
          </div>

          <div className="rounded-2xl border-2 border-rose-400 bg-rose-50 p-4">
            <span className="inline-block rounded-lg bg-rose-600 px-3 py-1 text-xs font-black text-white">
              ✗ YANLIŞ BİLGİ
            </span>
            <p className="mt-2.5 text-sm font-medium text-slate-800 leading-relaxed">
              Bilimsel gerçeklere aykırı hatalı ifadelerdir.
            </p>
            <p className="mt-3 rounded-xl bg-white p-3 text-xs sm:text-sm font-bold text-rose-900 border border-rose-200">
              &quot;Mantarlar bitkidir.&quot;
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border-2 border-rose-300 bg-rose-50 px-5 py-3">
          <span className="shrink-0 rounded-lg bg-rose-600 px-3 py-1 text-xs font-black text-white">
            DİKKAT
          </span>
          <p className="text-sm font-bold text-rose-950">
            Yapay zekâya yalnızca <strong>nesnel ve doğrulanmış</strong> bilgiler aktarılmalıdır; öznel yorumlar girdi olamaz!
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}
