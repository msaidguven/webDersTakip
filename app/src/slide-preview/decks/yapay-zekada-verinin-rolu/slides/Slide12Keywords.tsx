import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide12Keywords(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="4. Bölüm · Etkili Arama Yöntemi">
      <div className="grid grid-cols-12 gap-5 items-center">
        <div className="col-span-12 lg:col-span-7 rounded-2xl border-2 border-slate-200 bg-white p-4">
          <span className="inline-block rounded-md bg-orange-600 px-2.5 py-0.5 text-xs font-black text-white">
            Düşün · Anahtar Sözcük Farkı
          </span>
          <svg
            viewBox="0 0 460 210"
            className="mt-2 w-full h-auto"
            role="img"
            aria-label="Genel girdi araması ile yapay zekâ girdi türleri aramasının karşılaştırması"
          >
            <rect x="8" y="8" width="444" height="88" rx="14" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <rect x="22" y="20" width="160" height="28" rx="8" fill="#ffffff" stroke="#fda4af" strokeWidth="1.5" />
            <text x="34" y="39" fill="#be123c" fontSize="13" fontWeight="800">🔍 girdi</text>
            <text x="198" y="39" fill="#9f1239" fontSize="12" fontWeight="800">Çok Genel Arama</text>
            <text x="22" y="72" fill="#881337" fontSize="12" fontWeight="700">
              ✗ Konu dışı sonuçlar getirir (muhasebe, donanım vb.)
            </text>

            <rect x="8" y="112" width="444" height="90" rx="14" fill="#ecfdf5" stroke="#059669" strokeWidth="2.5" />
            <rect x="22" y="124" width="236" height="28" rx="8" fill="#ffffff" stroke="#6ee7b7" strokeWidth="1.5" />
            <text x="34" y="143" fill="#047857" fontSize="13" fontWeight="800">🔍 yapay zekâ girdi türleri</text>
            <text x="272" y="143" fill="#065f46" fontSize="12" fontWeight="800">Net Anahtar Kelime</text>
            <text x="22" y="176" fill="#064e3b" fontSize="12" fontWeight="700">
              ✓ Doğrudan aranan veriye ve doğru kaynaklara ulaştırır.
            </text>
          </svg>
        </div>

        <div className="col-span-12 lg:col-span-5 space-y-4">
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4">
            <h3 className="text-base font-black text-amber-950">Anahtar Sözcük Seçimi</h3>
            <p className="mt-1.5 text-sm font-medium text-slate-800 leading-relaxed">
              Arama motorlarında konuyla doğrudan ilgili anahtar sözcük seçimi doğru bilgiye ulaşmayı kolaylaştırır.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4">
            <h3 className="text-base font-black text-emerald-950">Çoklu Kaynak Kontrolü</h3>
            <p className="mt-1.5 text-sm font-medium text-slate-800 leading-relaxed">
              Tek bir kaynakla yetinmeyip farklı kaynaklardan arama yapmak veri güvenilirliğini destekler.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
