import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide15StorageTable(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="6. Bölüm · Kaydetme ve Tablolama">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border-2 border-teal-300 bg-teal-50 p-4">
            <span className="inline-block rounded-lg bg-teal-700 px-3 py-1 text-xs font-black text-white">
              1. Kaynak ve Erişim Tarihi
            </span>
            <p className="mt-2 text-sm font-medium text-slate-800 leading-relaxed">
              Doğrulanan bilgiler kaybolmaması ve izlenebilmesi için mutlaka <strong>kaynak adı</strong> ve{' '}
              <strong>erişim tarihi</strong> ile kaydedilir.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-indigo-300 bg-indigo-50 p-4">
            <span className="inline-block rounded-lg bg-indigo-700 px-3 py-1 text-xs font-black text-white">
              2. Sütun ve Satır Düzeni
            </span>
            <p className="mt-2 text-sm font-medium text-slate-800 leading-relaxed">
              Tablolarda <strong>her sütun</strong> bir bilgi türünü temsil eden başlık alır;{' '}
              <strong>her satıra</strong> tek bir veri kaydı yazılır.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border-2 border-slate-300 bg-white">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100 text-slate-900 border-b border-slate-300">
              <tr>
                <th className="px-4 py-2.5 font-black">Veri Kaydı (Satır)</th>
                <th className="px-4 py-2.5 font-black">Etiket (Kategori)</th>
                <th className="px-4 py-2.5 font-black">Kaynak Adı</th>
                <th className="px-4 py-2.5 font-black">Erişim Tarihi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-medium text-slate-800">
              <tr>
                <td className="px-4 py-2.5">kedi_001.jpg</td>
                <td className="px-4 py-2.5 font-bold text-blue-700">Kedi</td>
                <td className="px-4 py-2.5">Üniversite Açık Veri Arşivi</td>
                <td className="px-4 py-2.5">14.12.2026</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-4 py-2.5">kopek_001.jpg</td>
                <td className="px-4 py-2.5 font-bold text-emerald-700">Köpek</td>
                <td className="px-4 py-2.5">Bilimsel Görsel Veri Seti</td>
                <td className="px-4 py-2.5">14.12.2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </SlideFrame>
  );
}
