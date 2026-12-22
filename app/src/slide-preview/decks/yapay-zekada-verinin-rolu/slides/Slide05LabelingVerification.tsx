import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide05LabelingVerification(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="1. Bölüm · Etiketleme ve Doğrulama">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col justify-between rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-6">
          <div>
            <span className="inline-block rounded-lg bg-emerald-600 px-3 py-1 text-xs font-black text-white">
              ETİKETLEME
            </span>
            <h3 className="mt-3 text-xl font-black text-slate-900">
              Verileri İsimlerle Sınıflandırma
            </h3>
            <p className="mt-2.5 text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
              Yapay zekâ verilerinin sistem tarafından doğru tanınabilmesi ve sınıflandırılabilmesi
              için tanımlanması işlemidir. Görsellerin altına doğru isim yazılması öğrenmeyi doğrudan etkiler.
            </p>
          </div>
          <div className="mt-5 rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-bold text-emerald-900">
            Örnek: Bitki fotoğrafına doğru biçimde &quot;Papatya&quot; etiketi vermek.
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border-2 border-amber-400 bg-amber-50 p-6">
          <div>
            <span className="inline-block rounded-lg bg-amber-600 px-3 py-1 text-xs font-black text-white">
              DOĞRULAMA
            </span>
            <h3 className="mt-3 text-xl font-black text-slate-900">
              Resmî ve Bilimsel Kaynakla Teyit
            </h3>
            <p className="mt-2.5 text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
              Elde edilen verilerin bilimsel ve resmî kaynaklarla karşılaştırılarak doğruluğunun
              teyit edilmesi sürecidir. Doğrulanmamış veriler hatalı kararlara yol açar.
            </p>
          </div>
          <div className="mt-5 rounded-xl border border-amber-200 bg-white px-4 py-3 text-sm font-bold text-amber-900">
            Örnek: Sağlık veya afet bilgisini bakanlık/AFAD kaynağından kontrol etmek.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
