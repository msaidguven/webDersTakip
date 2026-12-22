import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide09DiversityAmount(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="3. Bölüm · Çeşitlilik ve Veri Miktarı">
      <div className="grid grid-cols-12 gap-5 items-stretch">
        {/* Sol: Çeşitlilik Örneği */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-between rounded-2xl border-2 border-blue-200 bg-white p-4">
          <div>
            <span className="inline-block rounded-md bg-blue-600 px-2.5 py-1 text-xs font-black text-white">
              Çeşitlilik Örneği
            </span>
            <h3 className="mt-2 text-base font-black text-slate-900">
              Sadece Güneşli Hava Yetmez!
            </h3>
            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-700">
              Yalnızca güneşli havada çekilen fotoğraflarla eğitilen sistem, bulutlu havadaki nesneleri tanımakta zorlanır.
            </p>
          </div>

          <svg viewBox="0 0 340 135" className="my-2 w-full h-auto" role="img" aria-label="Güneşli ve bulutlu hava karşılaştırması">
            <rect x="6" y="8" width="156" height="116" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
            <circle cx="84" cy="46" r="20" fill="#f59e0b" />
            <text x="84" y="90" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="900">Güneşli Hava ✓</text>
            <text x="84" y="108" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="700">Tek koşul</text>

            <rect x="178" y="8" width="156" height="116" rx="12" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
            <ellipse cx="256" cy="48" rx="30" ry="16" fill="#60a5fa" />
            <text x="256" y="90" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="900">Bulutlu Hava ✗</text>
            <text x="256" y="108" textAnchor="middle" fill="#e11d48" fontSize="10" fontWeight="800">Tanımakta zorlanır</text>
          </svg>
        </div>

        {/* Sağ: Eğitim Veri Seti ve 100 vs 500.000 */}
        <div className="col-span-12 lg:col-span-7 flex flex-col justify-between rounded-2xl border-2 border-emerald-300 bg-white p-4">
          <div>
            <span className="inline-block rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-black text-white">
              Eğitim Veri Seti ve Miktar
            </span>
            <p className="mt-1.5 text-sm font-medium text-slate-700">
              Eğitim veri seti, yapay zekânın öğrenmede kullandığı tüm verilerdir. Doğru etiketli veri sayısı arttıkça güvenilirlik yükselir.
            </p>
          </div>

          <svg viewBox="0 0 460 138" className="my-2 w-full h-auto" role="img" aria-label="100 resim ve 500.000 doğru etiketli resim güvenilirlik karşılaştırması">
            <text x="10" y="22" fill="#334155" fontSize="12.5" fontWeight="800">100 Bitki Resmi</text>
            <rect x="10" y="30" width="440" height="28" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="10" y="30" width="110" height="28" rx="8" fill="#f59e0b" />
            <text x="130" y="49" fill="#b45309" fontSize="12" fontWeight="900">Düşük Güvenilirlik</text>

            <text x="10" y="88" fill="#064e3b" fontSize="12.5" fontWeight="800">500.000 Doğru Etiketli Resim</text>
            <rect x="10" y="96" width="440" height="28" rx="8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="10" y="96" width="416" height="28" rx="8" fill="#10b981" />
            <text x="218" y="115" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="900">
              Yüksek Güvenilirlik ve Başarı ✓
            </text>
          </svg>

          <div className="flex items-center gap-2.5 rounded-xl border-2 border-rose-300 bg-rose-50 px-3.5 py-2">
            <span className="shrink-0 rounded-md bg-rose-600 px-2 py-0.5 text-[11px] font-black text-white">
              DİKKAT
            </span>
            <p className="text-xs sm:text-sm font-bold text-rose-950">
              Yanlış etiketlenmiş çok sayıda veri sistemin doğru sonuç vermesini sağlamaz.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
