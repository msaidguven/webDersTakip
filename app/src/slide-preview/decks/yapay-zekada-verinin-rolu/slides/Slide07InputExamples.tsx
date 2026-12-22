import React from 'react';
import type { CustomSlideProps } from '../../../types';
import SlideFrame from '../SlideFrame';

export default function Slide07InputExamples(props: CustomSlideProps) {
  return (
    <SlideFrame {...props} badge="2. Bölüm · Günlük Hayattan Örnekler">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <div className="flex flex-col justify-between rounded-2xl border-2 border-violet-300 bg-violet-50 p-5">
          <div>
            <span className="inline-block rounded-lg bg-violet-700 px-3 py-1 text-xs font-black text-white">
              Günlük Hayattan Bul
            </span>
            <h3 className="mt-3 text-lg font-black text-slate-900">
              Sesli Asistan Hangi Girdi Türüyle Çalışır?
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-700 leading-relaxed">
              Çevrende kullanılan akıllı cihazlardan birini seçerek hangi girdi türüyle çalıştığını belirle.
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-violet-200 bg-white p-3.5 text-sm font-semibold text-slate-800">
            <strong className="text-violet-800">Cevap:</strong> Sesli asistanlar kullanıcının söylediği
            konuşma kayıtlarını <strong>ses girdisi</strong> olarak alıp işler.
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border-2 border-amber-300 bg-amber-50 p-5">
          <div>
            <span className="inline-block rounded-lg bg-amber-600 px-3 py-1 text-xs font-black text-white">
              Akıllı Sera Örneği
            </span>
            <h3 className="mt-3 text-lg font-black text-slate-900">
              Sayısal Veri ve Sensör Bilgisi Birlikte
            </h3>
            <p className="mt-2 text-sm font-medium text-slate-700 leading-relaxed">
              Akıllı seralardaki sensörler ortamdaki sıcaklık, ışık, nem ve hareket değerlerini ölçer
              ve sayısal veri olarak yapay zekâ sistemine aktarır.
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-amber-200 bg-white p-3.5 text-sm font-semibold text-slate-800">
            <strong className="text-amber-800">Sonuç:</strong> Sistem ölçüme göre sulamayı veya
            havalandırmayı otomatik başlatır.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
