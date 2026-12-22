import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide13OfficialVerification(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="5. Bölüm · Bilgiyi Doğrulama">
      <div className="space-y-4">
        <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 px-5 py-3">
          <p className="text-sm sm:text-base font-black text-rose-950">
            Dikkat: Arama sonuçlarında üst sırada çıkmak veya yaygın paylaşılmak doğru olduğu anlamına gelmez!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border-2 border-orange-300 bg-orange-50 p-4 text-center">
            <span className="inline-block rounded-lg bg-orange-600 px-3 py-1 text-xs font-black text-white">
              AFET VERİLERİ
            </span>
            <h3 className="mt-2.5 text-2xl font-black text-orange-950">AFAD</h3>
            <p className="mt-1 text-sm font-medium text-slate-700">Afet ve acil durum teyit kaynağı</p>
          </div>

          <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4 text-center">
            <span className="inline-block rounded-lg bg-emerald-600 px-3 py-1 text-xs font-black text-white">
              SAĞLIK VERİLERİ
            </span>
            <h3 className="mt-2.5 text-xl font-black text-emerald-950">Sağlık Bakanlığı</h3>
            <p className="mt-1 text-sm font-medium text-slate-700">Sağlık ve tıbbi bilgi teyit kaynağı</p>
          </div>

          <div className="rounded-2xl border-2 border-sky-300 bg-sky-50 p-4 text-center">
            <span className="inline-block rounded-lg bg-sky-600 px-3 py-1 text-xs font-black text-white">
              DİJİTAL GÜVENLİK
            </span>
            <h3 className="mt-2.5 text-2xl font-black text-sky-950">BTK</h3>
            <p className="mt-1 text-sm font-medium text-slate-700">Bilişim ve dijital güvenlik kaynağı</p>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-indigo-300 bg-indigo-50 px-5 py-3">
          <p className="text-xs font-black text-indigo-950">
            Sen Olsan: Sosyal medyada karşılaştığın bilimsel bir iddiayı yapay zekâya girdi yapmadan önce nasıl doğrularsın?
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-800">
            <strong>Cevap:</strong> Doğrudan kullanmak yerine Sağlık Bakanlığı veya üniversite yayınları gibi resmî ve akademik kaynaklardan kontrol ederim.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}
